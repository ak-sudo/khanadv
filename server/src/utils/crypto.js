import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';

export const randomToken = (bytes = 32) => randomBytes(bytes).toString('base64url');
export const sha256 = (/** @type {string} */ value) => createHash('sha256').update(value).digest('hex');

/** Constant-time string comparison. */
export function safeEqual(/** @type {string} */ a, /** @type {string} */ b) {
  const ab = Buffer.from(String(a));
  const bb = Buffer.from(String(b));
  return ab.length === bb.length && timingSafeEqual(ab, bb);
}

const REF_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no 0/O/1/I confusion
/** Human-friendly enquiry reference, e.g. ENQ-7K3P-9QRT. */
export function enquiryReference() {
  const bytes = randomBytes(8);
  const chars = [...bytes].map((b) => REF_ALPHABET[b % REF_ALPHABET.length]).join('');
  return `ENQ-${chars.slice(0, 4)}-${chars.slice(4)}`;
}

/** Escape user text for safe use inside a regular expression. */
export const escapeRegex = (/** @type {string} */ s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
