import { z } from 'zod';

const bool = (fallback) =>
  z
    .enum(['true', 'false', '1', '0'])
    .optional()
    .transform((v) => (v === undefined ? fallback : v === 'true' || v === '1'));

const int = (fallback, min = 0) => z.coerce.number().int().min(min).default(fallback);

const nodeEnv = process.env.NODE_ENV ?? 'development';
const isProd = nodeEnv === 'production';

const schema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: int(4000, 1),
  HOST: z.string().default('0.0.0.0'),
  MONGODB_URI: z.string().min(1, 'MONGODB_URI is required'),
  CLIENT_ORIGINS: z.string().default(isProd ? '' : 'http://localhost:5173,http://localhost:4173'),
  TRUST_PROXY: int(0),
  LOG_LEVEL: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace', 'silent']).default(isProd ? 'info' : 'debug'),

  SESSION_ABSOLUTE_HOURS: int(8, 1),
  SESSION_IDLE_MINUTES: int(60, 5),
  COOKIE_SECURE: bool(isProd),
  COOKIE_SAMESITE: z.enum(['strict', 'lax']).default('strict'),

  ENQUIRY_RATE_LIMIT_MAX: int(5, 1),
  ENQUIRY_RATE_LIMIT_WINDOW_MINUTES: int(15, 1),
  LOGIN_RATE_LIMIT_MAX: int(10, 1),
  LOGIN_RATE_LIMIT_WINDOW_MINUTES: int(15, 1),
  LOGIN_LOCKOUT_THRESHOLD: int(5, 1),
  LOGIN_LOCKOUT_MINUTES: int(15, 1),
  API_RATE_LIMIT_MAX: int(600, 1),

  RETENTION_DAYS: int(180, 30),
  SERVE_CLIENT_DIR: z.string().optional(),
});

/**
 * Validated, typed configuration. Fails fast at boot when something is missing or unsafe.
 */
function loadConfig() {
  const parsed = schema.safeParse(process.env);
  if (!parsed.success) {
    const issues = parsed.error.issues.map((i) => `  - ${i.path.join('.')}: ${i.message}`).join('\n');
    throw new Error(`Invalid environment configuration:\n${issues}`);
  }
  const env = parsed.data;
  const origins = env.CLIENT_ORIGINS.split(',')
    .map((o) => o.trim().replace(/\/$/, ''))
    .filter(Boolean);

  if (origins.includes('*')) throw new Error('CLIENT_ORIGINS must list exact origins; "*" is not allowed.');
  if (env.NODE_ENV === 'production') {
    if (!origins.length) throw new Error('CLIENT_ORIGINS is required in production.');
    if (!env.COOKIE_SECURE) throw new Error('COOKIE_SECURE must be true in production.');
    if (origins.some((o) => !o.startsWith('https://')))
      throw new Error('Production CLIENT_ORIGINS must use https://.');
  }

  return Object.freeze({
    env: env.NODE_ENV,
    isProd: env.NODE_ENV === 'production',
    isTest: env.NODE_ENV === 'test',
    port: env.PORT,
    host: env.HOST,
    mongoUri: env.MONGODB_URI,
    origins,
    trustProxy: env.TRUST_PROXY,
    logLevel: env.NODE_ENV === 'test' ? 'silent' : env.LOG_LEVEL,
    session: {
      absoluteMs: env.SESSION_ABSOLUTE_HOURS * 3_600_000,
      idleMs: env.SESSION_IDLE_MINUTES * 60_000,
      // __Host- prefix forces Secure, Path=/ and no Domain attribute.
      cookieName: env.COOKIE_SECURE ? '__Host-lf_sid' : 'lf_sid',
      secure: env.COOKIE_SECURE,
      sameSite: env.COOKIE_SAMESITE,
    },
    limits: {
      enquiry: { max: env.ENQUIRY_RATE_LIMIT_MAX, windowMs: env.ENQUIRY_RATE_LIMIT_WINDOW_MINUTES * 60_000 },
      login: { max: env.LOGIN_RATE_LIMIT_MAX, windowMs: env.LOGIN_RATE_LIMIT_WINDOW_MINUTES * 60_000 },
      api: { max: env.API_RATE_LIMIT_MAX, windowMs: 15 * 60_000 },
      lockoutThreshold: env.LOGIN_LOCKOUT_THRESHOLD,
      lockoutMs: env.LOGIN_LOCKOUT_MINUTES * 60_000,
    },
    retentionDays: env.RETENTION_DAYS,
    serveClientDir: env.SERVE_CLIENT_DIR,
  });
}

export const config = loadConfig();
