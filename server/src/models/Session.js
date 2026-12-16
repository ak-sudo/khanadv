import mongoose from 'mongoose';

/**
 * Server-side browser session. Only a SHA-256 hash of the cookie token is stored,
 * so a database leak does not reveal usable session cookies.
 */
const sessionSchema = new mongoose.Schema({
  tokenHash: { type: String, required: true, unique: true },
  adminId: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin', required: true, index: true },
  csrfToken: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  lastSeenAt: { type: Date, default: Date.now },
  absoluteExpiresAt: { type: Date, required: true },
  // MongoDB removes the document once this passes (TTL index below).
  expiresAt: { type: Date, required: true },
  userAgent: { type: String, maxlength: 200 },
});

sessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export const Session = mongoose.model('Session', sessionSchema);
