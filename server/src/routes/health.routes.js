import { Router } from 'express';
import { isDatabaseReady } from '../config/db.js';

export const healthRouter = Router();
// Deliberately minimal: no versions, hostnames or connection strings.
healthRouter.get('/', (_req, res) => {
  const ready = isDatabaseReady();
  res.set('Cache-Control', 'no-store');
  res.status(ready ? 200 : 503).json({ ok: ready, data: { status: ready ? 'ok' : 'degraded' } });
});
