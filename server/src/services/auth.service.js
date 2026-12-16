import argon2 from 'argon2';
import { config } from '../config/env.js';
import { Admin } from '../models/Admin.js';

// OWASP-recommended Argon2id baseline: 19 MiB memory, 2 iterations, 1 lane.
export const ARGON2_OPTIONS = { type: argon2.argon2id, memoryCost: 19_456, timeCost: 2, parallelism: 1 };

export const hashPassword = (/** @type {string} */ password) => argon2.hash(password, ARGON2_OPTIONS);

let dummyHash;
/** A hash to verify against when the account does not exist, so response timing does not reveal valid emails. */
async function getDummyHash() {
  dummyHash ??= await hashPassword('not-a-real-password-placeholder');
  return dummyHash;
}

export const PASSWORD_MIN_LENGTH = 12;
/** @param {string} password @returns {string|null} problem description */
export function passwordProblem(password) {
  if (typeof password !== 'string' || password.length < PASSWORD_MIN_LENGTH)
    return `Password must be at least ${PASSWORD_MIN_LENGTH} characters.`;
  if (password.length > 256) return 'Password is too long.';
  if (!/[a-z]/i.test(password) || !/[0-9]/.test(password)) return 'Password must include letters and numbers.';
  return null;
}

/**
 * Check credentials with per-account lockout.
 * @returns {Promise<{ ok: true, admin: any } | { ok: false, reason: 'invalid'|'locked', admin?: any }>}
 */
export async function verifyCredentials(email, password) {
  const admin = await Admin.findOne({ email: email.toLowerCase() }).select('+passwordHash +failedLoginCount +lockUntil');
  if (!admin || !admin.active) {
    await argon2.verify(await getDummyHash(), password).catch(() => false);
    return { ok: false, reason: 'invalid' };
  }

  if (admin.lockUntil && admin.lockUntil.getTime() > Date.now()) {
    await argon2.verify(await getDummyHash(), password).catch(() => false);
    return { ok: false, reason: 'locked', admin };
  }

  const valid = await argon2.verify(admin.passwordHash, password).catch(() => false);
  if (!valid) {
    const failed = (admin.failedLoginCount ?? 0) + 1;
    const update = { failedLoginCount: failed };
    if (failed >= config.limits.lockoutThreshold) {
      update.lockUntil = new Date(Date.now() + config.limits.lockoutMs);
      update.failedLoginCount = 0;
    }
    await Admin.updateOne({ _id: admin._id }, { $set: update });
    return { ok: false, reason: update.lockUntil ? 'locked' : 'invalid', admin };
  }

  const set = { failedLoginCount: 0, lastLoginAt: new Date() };
  if (argon2.needsRehash(admin.passwordHash, ARGON2_OPTIONS)) set.passwordHash = await hashPassword(password);
  await Admin.updateOne({ _id: admin._id }, { $set: set, $unset: { lockUntil: 1 } });
  return { ok: true, admin };
}
