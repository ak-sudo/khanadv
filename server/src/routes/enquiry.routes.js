import { Router } from 'express';
import { postEnquiry } from '../controllers/enquiry.controller.js';
import { enquiryLimiter } from '../middleware/rateLimit.js';
import { validate } from '../middleware/validate.js';
import { createEnquirySchema } from '../validation/schemas.js';

export const enquiryRouter = Router();
enquiryRouter.post('/', enquiryLimiter, validate('body', createEnquirySchema), postEnquiry);
