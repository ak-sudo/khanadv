import { config } from '../config/env.js';
import { Admin } from '../models/Admin.js';
import { Session } from '../models/Session.js';
import { randomToken, sha256 } from '../utils/crypto.js';

const TOUCH_INTERVAL_MS = 60_000;

/**
 * Create a brand-new session. A new random identifier is issued on every login,
 * which also prevents session fixation.
 * @param {import('mongoose').Types.ObjectId} adminId
 * @param {string} [userAgent]
 */
export async function createSession(adminId, userAgent) {
  const token = randomToken(32);
  const now = Date.now();
  const absoluteExpiresAt = new Date(now + config.session.absoluteMs);
  const session = await Session.create({
    tokenHash: sha256(token),
    adminId,
    csrfToken: randomToken(32),
    absoluteExpiresAt,
    expiresAt: new Date(Math.min(now + config.session.idleMs, absoluteExpiresAt.getTime())),
    userAgent: userAgent?.slice(0, 200),
  });
  return { token, session };
}

/**
 * Resolve a cookie token to an active session and admin, sliding the idle expiry.
 * @param {string} token
 */
export async function resolveSession(token) {
  const now = Date.now();
  const session = await Session.findOne({ tokenHash: sha256(token) });
  if (!session || session.expiresAt.getTime() <= now || session.absoluteExpiresAt.getTime() <= now) return null;

  const admin = await Admin.findById(session.adminId);
  if (!admin || !admin.active) {
    await Session.deleteOne({ _id: session._id });
    return null;
  }

  if (now - session.lastSeenAt.getTime() > TOUCH_INTERVAL_MS) {
    session.lastSeenAt = new Date(now);
    session.expiresAt = new Date(Math.min(now + config.session.idleMs, session.absoluteExpiresAt.getTime()));
    await session.save();
  }
  return { session, admin };
}

/** @param {string} token */
export async function destroySessionByToken(token) {
  const session = await Session.findOneAndDelete({ tokenHash: sha256(token) });
  return session;
}

/** Revoke every session for an admin (used after password resets or deactivation). */
export const revokeAllSessions = (adminId) => Session.deleteMany({ adminId });
