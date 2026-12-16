/** Build-time site environment. Vite replaces these at build, so dead branches are removed. */
export const SITE_ENV = import.meta.env.VITE_SITE_ENV || 'development';
export const IS_PRODUCTION = SITE_ENV === 'production';
/** Placeholders, demo reviews and the preview banner exist only outside production. */
export const SHOW_PREVIEW = !IS_PRODUCTION;
export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'http://localhost:5173').replace(/\/$/, '');
export const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');
export const absoluteUrl = (path = '/') => `${SITE_URL}${path}`;
