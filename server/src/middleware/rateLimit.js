import { rateLimit } from 'express-rate-limit';
import { config } from '../config/env.js';

const handler = (message) => (_req, res, _next, options) =>
  res.status(options.statusCode).json({ ok: false, error: { code: 'rate_limited', message } });

const base = { standardHeaders: 'draft-8', legacyHeaders: false };

// In-memory stores are per process. Run one API instance, or switch to a shared store
// (for example Redis or MongoDB) before scaling horizontally. See docs/SECURITY.md.
export const apiLimiter = rateLimit({
  ...base,
  windowMs: config.limits.api.windowMs,
  limit: config.limits.api.max,
  handler: handler('Too many requests. Please wait a few minutes and try again.'),
});

export const enquiryLimiter = rateLimit({
  ...base,
  windowMs: config.limits.enquiry.windowMs,
  limit: config.limits.enquiry.max,
  handler: handler('We have received several enquiries from this connection. Please wait a little while, or contact the office directly.'),
});

export const loginLimiter = rateLimit({
  ...base,
  windowMs: config.limits.login.windowMs,
  limit: config.limits.login.max,
  // Only failed attempts count, so staff signing in normally are never throttled.
  skipSuccessfulRequests: true,
  handler: handler('Too many sign-in attempts. Please wait and try again later.'),
});
