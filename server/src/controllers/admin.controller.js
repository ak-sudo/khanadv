import { AuditLog } from '../models/AuditLog.js';
import { addNote, enquiryStats, getEnquiry, listEnquiries, updateEnquiryStatus } from '../services/enquiry.service.js';

export async function getStats(_req, res) {
  res.json({ ok: true, data: await enquiryStats() });
}

export async function getEnquiries(req, res) {
  res.json({ ok: true, data: await listEnquiries(req.valid.query) });
}

export async function getEnquiryById(req, res) {
  res.json({ ok: true, data: await getEnquiry(req.valid.params.id, req.admin, req) });
}

export async function patchEnquiry(req, res) {
  res.json({ ok: true, data: await updateEnquiryStatus(req.valid.params.id, req.valid.body.status, req.admin, req) });
}

export async function postNote(req, res) {
  res.status(201).json({ ok: true, data: await addNote(req.valid.params.id, req.valid.body.body, req.admin, req) });
}

export async function getAuditLogs(req, res) {
  const { page, pageSize, action } = req.valid.query;
  const filter = action ? { action } : {};
  const [items, total] = await Promise.all([
    AuditLog.find(filter).sort({ createdAt: -1 }).skip((page - 1) * pageSize).limit(pageSize).lean(),
    AuditLog.countDocuments(filter),
  ]);
  res.json({
    ok: true,
    data: {
      items: items.map((a) => ({
        id: a._id.toString(),
        action: a.action,
        actorEmail: a.actorEmail,
        targetType: a.targetType,
        targetId: a.targetId?.toString(),
        meta: a.meta,
        ip: a.ip,
        createdAt: a.createdAt,
      })),
      page,
      pageSize,
      total,
      totalPages: Math.max(1, Math.ceil(total / pageSize)),
    },
  });
}
