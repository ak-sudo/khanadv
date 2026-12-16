import mongoose from 'mongoose';
import { CONTACT_METHODS, ENQUIRY_CATEGORIES, ENQUIRY_LIMITS as L, ENQUIRY_STATUSES, valuesOf } from '@lawfirm/shared';

const enquirySchema = new mongoose.Schema(
  {
    reference: { type: String, required: true, unique: true },
    name: { type: String, required: true, trim: true, maxlength: L.name.max },
    phone: { type: String, required: true, trim: true, maxlength: L.phone.max },
    email: { type: String, trim: true, lowercase: true, maxlength: L.email.max },
    category: { type: String, enum: valuesOf(ENQUIRY_CATEGORIES), required: true },
    location: { type: String, trim: true, maxlength: L.location.max },
    message: { type: String, required: true, trim: true, maxlength: L.message.max },
    preferredContact: { type: String, enum: valuesOf(CONTACT_METHODS), default: 'phone' },
    consentAt: { type: Date, required: true },
    status: { type: String, enum: valuesOf(ENQUIRY_STATUSES), default: 'new', index: true },
    statusChangedAt: Date,
    // Bot / duplicate handling. Neither field is ever returned to the public.
    clientSubmissionId: { type: String, maxlength: 64 },
    dedupeHash: { type: String, maxlength: 64 },
    flaggedReason: { type: String, enum: ['too_fast', null], default: null },
  },
  { timestamps: true, strict: 'throw' },
);

enquirySchema.index({ createdAt: -1 });
enquirySchema.index({ status: 1, createdAt: -1 });
enquirySchema.index({ category: 1, createdAt: -1 });
enquirySchema.index({ clientSubmissionId: 1 }, { unique: true, partialFilterExpression: { clientSubmissionId: { $type: 'string' } } });
enquirySchema.index({ dedupeHash: 1, createdAt: -1 });

export const Enquiry = mongoose.model('Enquiry', enquirySchema);
