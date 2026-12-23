import { existsSync } from 'node:fs';
import path from 'node:path';
import compression from 'compression';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { pinoHttp } from 'pino-http';
import { config } from './config/env.js';
import { originCheck } from './middleware/csrf.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import { apiLimiter } from './middleware/rateLimit.js';
import { requestId } from './middleware/requestId.js';
import { adminRouter } from './routes/admin.routes.js';
import { authRouter } from './routes/auth.routes.js';
import { enquiryRouter } from './routes/enquiry.routes.js';
import { healthRouter } from './routes/health.routes.js';
import { logger } from './utils/logger.js';

const GOOGLE_TRANSLATE = ['https://translate.google.com', 'https://translate.googleapis.com', 'https://translate-pa.googleapis.com', 'https://www.gstatic.com'];

export function createApp() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', config.trustProxy);
  app.set('query parser', 'simple');

  app.use(requestId);
  app.use(
    pinoHttp({
      logger,
      genReqId: (req) => req.id,
      autoLogging: { ignore: (req) => req.url === '/api/health' || !req.url.startsWith('/api') },
      // Log the path only: query strings can contain search terms (names).
      serializers: {
        req: (req) => ({ id: req.id, method: req.method, path: req.url.split('?')[0] }),
        res: (res) => ({ statusCode: res.statusCode }),
      },
    }),
  );

  app.use(
    helmet({
      contentSecurityPolicy: {
        useDefaults: true,
        directives: {
          defaultSrc: ["'self'"],
          // Google's website translator hosts: loaded only after a visitor picks a language.
          scriptSrc: ["'self'", ...GOOGLE_TRANSLATE],
          styleSrc: ["'self'", "'unsafe-inline'", ...GOOGLE_TRANSLATE],
          imgSrc: ["'self'", 'data:', ...GOOGLE_TRANSLATE, 'https://www.google.com', 'https://fonts.gstatic.com'],
          fontSrc: ["'self'"],
          connectSrc: ["'self'", ...GOOGLE_TRANSLATE],
          frameSrc: ["'self'", ...GOOGLE_TRANSLATE],
          formAction: ["'self'"],
          frameAncestors: ["'none'"],
          objectSrc: ["'none'"],
          baseUri: ["'self'"],
          upgradeInsecureRequests: config.isProd ? [] : null,
        },
      },
      crossOriginEmbedderPolicy: false,
      strictTransportSecurity: config.isProd ? { maxAge: 31_536_000, includeSubDomains: true } : false,
      referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
    }),
  );
  app.use(compression());

  const api = express.Router();
  api.use(
    cors({
      origin: (origin, cb) => cb(null, !origin || config.origins.includes(origin)),
      credentials: true,
      methods: ['GET', 'POST', 'PATCH'],
      allowedHeaders: ['Content-Type', 'X-CSRF-Token', 'X-Request-Id'],
      maxAge: 600,
    }),
  );
  api.use(express.json({ limit: '16kb', strict: true }));
  api.use(apiLimiter);
  api.use(originCheck);

  api.use('/health', healthRouter);
  api.use('/enquiries', enquiryRouter);
  api.use('/auth', authRouter);
  api.use('/admin', adminRouter);
  api.use(notFoundHandler);
  api.use(errorHandler);
  app.use('/api', api);

  if (config.serveClientDir) mountClient(app, path.resolve(config.serveClientDir));

  app.use((req, res) => res.status(404).type('text/plain').send('Not found'));
  app.use(errorHandler);
  return app;
}

/**
 * Optional single-origin deployment: serve the prerendered client build from the API process.
 * Hashed assets are cached immutably; HTML is revalidated on every request.
 */
function mountClient(app, dir) {
  // Mount even if the build is not there yet (e.g. mid-rebuild); files are resolved per request.
  if (!existsSync(path.join(dir, 'index.html'))) logger.warn({ dir }, 'SERVE_CLIENT_DIR has no index.html yet');
  app.use('/assets', express.static(path.join(dir, 'assets'), { immutable: true, maxAge: '1y', index: false }));
  app.use(
    express.static(dir, {
      index: 'index.html',
      redirect: true,
      setHeaders: (res, file) => {
        if (file.endsWith('.html')) res.setHeader('Cache-Control', 'no-cache');
      },
    }),
  );
  // The admin app is client-rendered; every /admin URL loads its shell.
  app.get(['/admin', '/admin/*splat'], (_req, res) => {
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');
    res.sendFile(path.join(dir, 'admin', 'index.html'));
  });
  const notFoundPage = path.join(dir, '404.html');
  app.use((req, res, next) => {
    if (req.method !== 'GET' || !existsSync(notFoundPage)) return next();
    res.status(404).setHeader('Cache-Control', 'no-cache');
    res.sendFile(notFoundPage);
  });
}
