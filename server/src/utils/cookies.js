import { parseCookie } from 'cookie';
import { config } from '../config/env.js';

/** @param {string|undefined} header */
export function readSessionToken(header) {
  if (!header) return null;
  const value = parseCookie(header)[config.session.cookieName];
  return typeof value === 'string' && value.length >= 32 && value.length <= 128 ? value : null;
}

export function sessionCookieOptions() {
  return {
    httpOnly: true,
    secure: config.session.secure,
    sameSite: config.session.sameSite,
    path: '/',
    maxAge: config.session.absoluteMs,
  };
}

/** @param {import('express').Response} res @param {string} token */
export const setSessionCookie = (res, token) => res.cookie(config.session.cookieName, token, sessionCookieOptions());

/** @param {import('express').Response} res */
export function clearSessionCookie(res) {
  const { maxAge: _ignored, ...opts } = sessionCookieOptions();
  res.clearCookie(config.session.cookieName, opts);
}
