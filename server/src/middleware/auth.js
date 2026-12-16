import { config } from '../config/env.js';
import { resolveSession } from '../services/session.service.js';
import { forbidden, unauthorized } from '../utils/AppError.js';
import { readSessionToken } from '../utils/cookies.js';

/** Require a valid, unexpired session belonging to an active admin user. */
export async function requireAuth(req, _res, next) {
  try {
    const token = readSessionToken(req.headers.cookie);
    const resolved = token ? await resolveSession(token) : null;
    if (!resolved) return next(unauthorized());
    req.admin = resolved.admin;
    req.authSession = resolved.session;
    next();
  } catch (err) {
    next(err);
  }
}

/** Require one of the given roles. Use after requireAuth. */
export const requireRole =
  (/** @type {string[]} */ ...roles) =>
  (req, _res, next) =>
    req.admin && roles.includes(req.admin.role) ? next() : next(forbidden());

export const sessionCookieName = config.session.cookieName;
