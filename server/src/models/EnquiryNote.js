import mongoose from 'mongoose';
import { ENQUIRY_LIMITS as L } from '@lawfirm/shared';

/** Internal notes live in their own collection so they are never loaded by accident with an enquiry. */
const noteSchema = new mongoose.Schema(
  {
    enquiryId: { type: mongoose.Schema.Types.ObjectId, ref: 'Enquiry', required: true, index: true },
    body: { type: String, required: true, trim: true, maxlength: L.note.max },
    authorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin', required: true },
    authorName: { type: String, required: true, maxlength: 100 },
  },
  { timestamps: { createdAt: true, updatedAt: false }, strict: 'throw' },
);

export const EnquiryNote = mongoose.model('EnquiryNote', noteSchema);
