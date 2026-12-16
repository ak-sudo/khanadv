import { config } from '../config/env.js';
import { AppError } from '../utils/AppError.js';
import { safeEqual } from '../utils/crypto.js';

const SAFE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);
const csrfError = () => new AppError(403, 'csrf_failed', 'Your session security check failed. Please refresh and try again.');

/**
 * Reject state-changing requests that a browser marks as coming from an untrusted site.
 * Requests without Origin/Sec-Fetch-Site (non-browser clients) still need a valid session + CSRF token
 * for anything privileged.
 */
export function originCheck(req, _res, next) {
  if (SAFE_METHODS.has(req.method)) return next();
  const origin = req.get('origin');
  if (origin) {
    const selfOrigin = `${req.protocol}://${req.get('host')}`;
    if (origin !== selfOrigin && !config.origins.includes(origin)) return next(csrfError());
  } else if (req.get('sec-fetch-site') === 'cross-site') {
    return next(csrfError());
  }
  next();
}

/**
 * Synchroniser-token CSRF protection for cookie-authenticated requests.
 * The token is bound to the server-side session and sent by the admin app in X-CSRF-Token.
 */
export function requireCsrf(req, _res, next) {
  if (SAFE_METHODS.has(req.method)) return next();
  const header = req.get('x-csrf-token');
  if (!header || !req.authSession || !safeEqual(header, req.authSession.csrfToken)) return next(csrfError());
  next();
}
