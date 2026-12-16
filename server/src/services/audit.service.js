import { AuditLog } from '../models/AuditLog.js';
import { logger } from '../utils/logger.js';

/**
 * Record an audit event. Failures are logged but never break the user's request.
 * @param {import('express').Request|null} req
 * @param {{ action: string, actor?: any, actorEmail?: string, targetType?: string, targetId?: any, meta?: object }} event
 */
export async function audit(req, { action, actor, actorEmail, targetType = null, targetId, meta }) {
  try {
    await AuditLog.create({
      action,
      actorId: actor?._id,
      actorEmail: (actor?.email ?? actorEmail)?.slice(0, 254),
      targetType,
      targetId,
      meta,
      ip: req?.ip?.slice(0, 64),
      requestId: req?.id,
    });
  } catch (err) {
    logger.error({ err: { message: err.message }, action }, 'Failed to write audit log');
  }
}
