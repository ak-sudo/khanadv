import { Router } from 'express';
import { login, logout, me, session } from '../controllers/auth.controller.js';
import { requireAuth } from '../middleware/auth.js';
import { requireCsrf } from '../middleware/csrf.js';
import { loginLimiter } from '../middleware/rateLimit.js';
import { validate } from '../middleware/validate.js';
import { loginSchema } from '../validation/schemas.js';

export const authRouter = Router();
authRouter.post('/login', loginLimiter, validate('body', loginSchema), login);
authRouter.post('/logout', requireAuth, requireCsrf, logout);
authRouter.get('/me', requireAuth, me);
authRouter.get('/session', session);
