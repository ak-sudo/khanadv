import pino from 'pino';

const level = process.env.NODE_ENV === 'test' ? 'silent' : (process.env.LOG_LEVEL ?? 'info');

/**
 * Structured JSON logger. Never log request bodies, cookies, passwords, tokens or enquiry content.
 */
export const logger = pino({
  level,
  base: { service: 'lawfirm-api' },
  redact: {
    paths: ['req.headers.cookie', 'req.headers.authorization', 'req.headers["x-csrf-token"]', 'res.headers["set-cookie"]', '*.password', '*.passwordHash', '*.token'],
    censor: '[redacted]',
  },
  timestamp: pino.stdTimeFunctions.isoTime,
});
