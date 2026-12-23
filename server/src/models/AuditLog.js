import mongoose from 'mongoose';

export const AUDIT_ACTIONS = [
  'auth.login.success',
  'auth.login.failure',
  'auth.login.locked',
  'auth.logout',
  'enquiry.viewed',
  'enquiry.status_changed',
  'enquiry.note_added',
  'retention.purged',
];

/**
 * Append-only record of security-relevant and administrative events.
 * Holds identifiers and small metadata only, never enquiry contents or credentials.
 */
const auditSchema = new mongoose.Schema(
  {
    action: { type: String, enum: AUDIT_ACTIONS, required: true },
    actorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin' },
    actorEmail: { type: String, maxlength: 254 },
    targetType: { type: String, enum: ['enquiry', 'admin', null], default: null },
    targetId: { type: mongoose.Schema.Types.ObjectId },
    meta: { type: mongoose.Schema.Types.Mixed },
    ip: { type: String, maxlength: 64 },
    requestId: { type: String, maxlength: 64 },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

auditSchema.index({ createdAt: -1 });
auditSchema.index({ targetId: 1, createdAt: -1 });
auditSchema.index({ action: 1, createdAt: -1 });

export const AuditLog = mongoose.model('AuditLog', auditSchema);
