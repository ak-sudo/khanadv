import { Router } from 'express';
import { getAuditLogs, getEnquiries, getEnquiryById, getStats, patchEnquiry, postNote } from '../controllers/admin.controller.js';
import { requireAuth, requireRole } from '../middleware/auth.js';
import { requireCsrf } from '../middleware/csrf.js';
import { validate } from '../middleware/validate.js';
import { auditQuery, createNoteSchema, listEnquiriesQuery, objectIdParams, updateEnquirySchema } from '../validation/schemas.js';

export const adminRouter = Router();

// Every admin endpoint requires a valid session, an allowed role and (for writes) a CSRF token.
adminRouter.use(requireAuth, requireRole('admin', 'staff'), requireCsrf, (_req, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
});

adminRouter.get('/stats', getStats);
adminRouter.get('/enquiries', validate('query', listEnquiriesQuery), getEnquiries);
adminRouter.get('/enquiries/:id', validate('params', objectIdParams), getEnquiryById);
adminRouter.patch('/enquiries/:id', validate('params', objectIdParams), validate('body', updateEnquirySchema), patchEnquiry);
adminRouter.post('/enquiries/:id/notes', validate('params', objectIdParams), validate('body', createNoteSchema), postNote);
adminRouter.get('/audit-logs', requireRole('admin'), validate('query', auditQuery), getAuditLogs);
