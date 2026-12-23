import mongoose from 'mongoose';
import { config } from '../config/env.js';
import { Enquiry } from '../models/Enquiry.js';
import { EnquiryNote } from '../models/EnquiryNote.js';
import { logger } from '../utils/logger.js';
import { audit } from './audit.service.js';

const DAY_MS = 86_400_000;

/**
 * IDs of enquiries closed (or marked spam) more than RETENTION_DAYS before `now`. Open enquiries (new,
 * contacted, in review) never qualify.
 * @param {Date} [now]
 */
export async function findExpiredEnquiryIds(now = new Date()) {
  const cutoff = new Date(now.getTime() - config.retentionDays * DAY_MS);
  // Each server-built operator is marked trusted (sanitizeFilter rejects $-operators otherwise). No user input here.
  const t = mongoose.trusted;
  const closedStatus = { status: t({ $in: ['closed', 'spam'] }) };
  // statusChangedAt is set whenever staff change the status; fall back to updatedAt for older records.
  const [changed, legacy] = await Promise.all([
    Enquiry.find({ ...closedStatus, statusChangedAt: t({ $lt: cutoff }) }, { _id: 1 }).lean(),
    Enquiry.find({ ...closedStatus, statusChangedAt: t({ $exists: false }), updatedAt: t({ $lt: cutoff }) }, { _id: 1 }).lean(),
  ]);
  return { cutoff, ids: [...changed, ...legacy].map((e) => e._id) };
}

/**
 * Delete expired enquiries with their internal notes, enforcing the retention period in the privacy notice.
 * Returns the number of enquiries deleted.
 * @param {Date} [now]
 */
export async function purgeExpiredEnquiries(now = new Date()) {
  const t = mongoose.trusted;
  const { ids } = await findExpiredEnquiryIds(now);
  if (!ids.length) return 0;
  await EnquiryNote.deleteMany({ enquiryId: t({ $in: ids }) });
  const { deletedCount } = await Enquiry.deleteMany({ _id: t({ $in: ids }) });
  // Counts only: no enquiry details are kept once deleted.
  await audit(null, { action: 'retention.purged', actorEmail: 'system', meta: { deleted: deletedCount, retentionDays: config.retentionDays } });
  logger.info({ deleted: deletedCount, retentionDays: config.retentionDays }, 'Expired enquiries deleted');
  return deletedCount;
}

/** Run the purge now and then once a day. The timer does not keep the process alive. */
export function scheduleRetention() {
  const run = () => purgeExpiredEnquiries().catch((err) => logger.error({ err: { message: err.message } }, 'Retention purge failed'));
  run();
  setInterval(run, DAY_MS).unref();
}
