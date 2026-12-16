import { createEnquiry } from '../services/enquiry.service.js';

export const ENQUIRY_RECEIVED_MESSAGE =
  'Thank you. Your enquiry has been received. A member of the team will contact you using your preferred method. ' +
  'Submitting this form does not create an advocate-client relationship.';

/** Same generic response for every outcome, so internal IDs and spam decisions are never revealed. */
export async function postEnquiry(req, res) {
  await createEnquiry(req.valid.body);
  res.status(201).json({ ok: true, data: { message: ENQUIRY_RECEIVED_MESSAGE } });
}
