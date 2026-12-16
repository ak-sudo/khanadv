import { audit } from '../services/audit.service.js';
import { verifyCredentials } from '../services/auth.service.js';
import { disconnectSession } from '../services/notifier.js';
import { createSession, destroySessionByToken, resolveSession } from '../services/session.service.js';
import { AppError } from '../utils/AppError.js';
import { clearSessionCookie, readSessionToken, setSessionCookie } from '../utils/cookies.js';

const GENERIC_LOGIN_ERROR = 'The email or password is incorrect, or the account is temporarily locked.';

export async function login(req, res) {
  const { email, password } = req.valid.body;
  const result = await verifyCredentials(email, password);

  if (!result.ok) {
    await audit(req, {
      action: result.reason === 'locked' ? 'auth.login.locked' : 'auth.login.failure',
      actor: result.admin,
      actorEmail: email,
      targetType: result.admin ? 'admin' : null,
      targetId: result.admin?._id,
    });
    throw new AppError(401, 'invalid_credentials', GENERIC_LOGIN_ERROR);
  }

  // Rotate: discard any session presented with this request, then issue a fresh one.
  const previous = readSessionToken(req.headers.cookie);
  if (previous) {
    const old = await destroySessionByToken(previous);
    if (old) disconnectSession(old._id);
  }

  const { token, session } = await createSession(result.admin._id, req.get('user-agent'));
  setSessionCookie(res, token);
  await audit(req, { action: 'auth.login.success', actor: result.admin, targetType: 'admin', targetId: result.admin._id });
  res.json({ ok: true, data: { user: result.admin.toPublic(), csrfToken: session.csrfToken, expiresAt: session.absoluteExpiresAt } });
}

export async function logout(req, res) {
  const token = readSessionToken(req.headers.cookie);
  if (token) await destroySessionByToken(token);
  disconnectSession(req.authSession._id);
  clearSessionCookie(res);
  await audit(req, { action: 'auth.logout', actor: req.admin, targetType: 'admin', targetId: req.admin._id });
  res.json({ ok: true, data: { signedOut: true } });
}

export function me(req, res) {
  res.set('Cache-Control', 'no-store');
  res.json({
    ok: true,
    data: { user: req.admin.toPublic(), csrfToken: req.authSession.csrfToken, expiresAt: req.authSession.absoluteExpiresAt },
  });
}

/** Session status for the admin app: 200 with user null when signed out (avoids noisy 401s on the sign-in page). */
export async function session(req, res) {
  res.set('Cache-Control', 'no-store');
  const token = readSessionToken(req.headers.cookie);
  const resolved = token ? await resolveSession(token) : null;
  if (!resolved) return res.json({ ok: true, data: { user: null } });
  res.json({
    ok: true,
    data: { user: resolved.admin.toPublic(), csrfToken: resolved.session.csrfToken, expiresAt: resolved.session.absoluteExpiresAt },
  });
}
