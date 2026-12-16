import mongoose from 'mongoose';
import { MIN_FORM_FILL_MS } from '@lawfirm/shared';
import { AuditLog } from '../models/AuditLog.js';
import { Enquiry } from '../models/Enquiry.js';
import { EnquiryNote } from '../models/EnquiryNote.js';
import { notFound } from '../utils/AppError.js';
import { enquiryReference, escapeRegex, sha256 } from '../utils/crypto.js';
import { audit } from './audit.service.js';
import { notifyEnquiryUpdated, notifyNewEnquiry } from './notifier.js';

const DEDUPE_WINDOW_MS = 15 * 60_000;
const LIST_FIELDS = 'reference name phone email category location preferredContact status createdAt';
const DETAIL_FIELDS = `${LIST_FIELDS} message consentAt statusChangedAt updatedAt flaggedReason`;
const isDuplicateKey = (err) => err?.code === 11000;

/** @param {any} doc */
const toSummary = (doc) => ({
  id: doc._id.toString(),
  reference: doc.reference,
  name: doc.name,
  category: doc.category,
  createdAt: doc.createdAt,
});

/**
 * Persist a public enquiry. Returns how it was handled so the controller can always
 * reply with the same generic message (bots learn nothing from the response).
 * @param {import('zod').infer<typeof import('../validation/schemas.js').createEnquirySchema>} input
 * @returns {Promise<'created'|'flagged'|'duplicate'|'discarded'>}
 */
export async function createEnquiry(input) {
  if (input.website) return 'discarded';

  if (input.submissionId && (await Enquiry.exists({ clientSubmissionId: input.submissionId }))) return 'duplicate';

  const normalisedMessage = input.message.toLowerCase().replace(/\s+/g, ' ');
  const dedupeHash = sha256(`${input.phone.replace(/\D/g, '')}|${normalisedMessage}`);
  const recentDuplicate = await Enquiry.exists({
    dedupeHash,
    createdAt: mongoose.trusted({ $gte: new Date(Date.now() - DEDUPE_WINDOW_MS) }),
  });
  if (recentDuplicate) return 'duplicate';

  const elapsed = input.startedAt ? Date.now() - input.startedAt : null;
  const tooFast = elapsed !== null && elapsed >= 0 && elapsed < MIN_FORM_FILL_MS;

  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      const doc = await Enquiry.create({
        reference: enquiryReference(),
        name: input.name,
        phone: input.phone,
        email: input.email || undefined,
        category: input.category,
        location: input.location || undefined,
        message: input.message,
        preferredContact: input.preferredContact,
        consentAt: new Date(),
        status: tooFast ? 'spam' : 'new',
        flaggedReason: tooFast ? 'too_fast' : null,
        clientSubmissionId: input.submissionId,
        dedupeHash,
      });
      if (tooFast) return 'flagged';
      notifyNewEnquiry(toSummary(doc));
      return 'created';
    } catch (err) {
      if (!isDuplicateKey(err)) throw err;
      if (err.keyPattern?.clientSubmissionId) return 'duplicate';
      // Otherwise the random reference collided; try again with a new one.
    }
  }
  throw new Error('Could not allocate a unique enquiry reference');
}

/** @param {{ status?: string, category?: string, q?: string, page: number, pageSize: number }} query */
export async function listEnquiries({ status, category, q, page, pageSize }) {
  /** @type {Record<string, any>} */
  const filter = {};
  if (status) filter.status = status;
  if (category) filter.category = category;
  if (q) {
    if (/^ENQ-[A-Z0-9-]{1,9}$/i.test(q)) {
      filter.reference = mongoose.trusted({ $regex: `^${escapeRegex(q.toUpperCase())}` });
    } else {
      filter.name = mongoose.trusted({ $regex: escapeRegex(q), $options: 'i' });
    }
  }

  const [items, total] = await Promise.all([
    Enquiry.find(filter)
      .select(LIST_FIELDS)
      .sort({ createdAt: -1, _id: -1 })
      .skip((page - 1) * pageSize)
      .limit(pageSize)
      .lean(),
    Enquiry.countDocuments(filter),
  ]);

  return {
    items: items.map(({ _id, ...rest }) => ({ id: _id.toString(), ...rest })),
    page,
    pageSize,
    total,
    totalPages: Math.max(1, Math.ceil(total / pageSize)),
  };
}

export async function enquiryStats() {
  const since = new Date(Date.now() - 7 * 24 * 3_600_000);
  const [result] = await Enquiry.aggregate([
    {
      $facet: {
        byStatus: [{ $group: { _id: '$status', count: { $sum: 1 } } }],
        byCategory: [{ $match: { status: { $ne: 'spam' } } }, { $group: { _id: '$category', count: { $sum: 1 } } }],
        lastSevenDays: [{ $match: { createdAt: { $gte: since }, status: { $ne: 'spam' } } }, { $count: 'count' }],
        total: [{ $count: 'count' }],
      },
    },
  ]);
  const toMap = (rows) => Object.fromEntries(rows.map((r) => [r._id, r.count]));
  return {
    total: result.total[0]?.count ?? 0,
    lastSevenDays: result.lastSevenDays[0]?.count ?? 0,
    byStatus: toMap(result.byStatus),
    byCategory: toMap(result.byCategory),
  };
}

/** @param {string} id @param {any} actor @param {import('express').Request} req */
export async function getEnquiry(id, actor, req) {
  const doc = await Enquiry.findById(id).select(DETAIL_FIELDS).lean();
  if (!doc) throw notFound('Enquiry');

  const [notes, activity] = await Promise.all([
    EnquiryNote.find({ enquiryId: doc._id }).sort({ createdAt: 1 }).lean(),
    AuditLog.find({ targetId: doc._id, action: mongoose.trusted({ $in: ['enquiry.status_changed', 'enquiry.note_added'] }) })
      .sort({ createdAt: -1 })
      .limit(50)
      .lean(),
  ]);

  await audit(req, { action: 'enquiry.viewed', actor, targetType: 'enquiry', targetId: doc._id });

  const { _id, ...rest } = doc;
  return {
    enquiry: { id: _id.toString(), ...rest },
    notes: notes.map((n) => ({ id: n._id.toString(), body: n.body, authorName: n.authorName, createdAt: n.createdAt })),
    activity: activity.map((a) => ({ id: a._id.toString(), action: a.action, actorEmail: a.actorEmail, meta: a.meta, createdAt: a.createdAt })),
  };
}

/** @param {string} id @param {string} status @param {any} actor @param {import('express').Request} req */
export async function updateEnquiryStatus(id, status, actor, req) {
  const doc = await Enquiry.findById(id).select('status');
  if (!doc) throw notFound('Enquiry');
  const from = doc.status;
  if (from !== status) {
    // Allowlisted single-field update; request bodies are never passed to Mongoose.
    await Enquiry.updateOne({ _id: doc._id }, { $set: { status, statusChangedAt: new Date() } });
    await audit(req, { action: 'enquiry.status_changed', actor, targetType: 'enquiry', targetId: doc._id, meta: { from, to: status } });
    notifyEnquiryUpdated({ id, status, by: actor.name });
  }
  return { id, status };
}

/** @param {string} id @param {string} body @param {any} actor @param {import('express').Request} req */
export async function addNote(id, body, actor, req) {
  const exists = await Enquiry.exists({ _id: id });
  if (!exists) throw notFound('Enquiry');
  const note = await EnquiryNote.create({ enquiryId: id, body, authorId: actor._id, authorName: actor.name });
  await audit(req, { action: 'enquiry.note_added', actor, targetType: 'enquiry', targetId: note.enquiryId, meta: { noteId: note._id.toString() } });
  return { id: note._id.toString(), body: note.body, authorName: note.authorName, createdAt: note.createdAt };
}
