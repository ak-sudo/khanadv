/**
 * Single source of truth for enquiry vocabulary and field limits.
 * The server enforces these with Zod; the client uses them for usability only.
 */

/** @typedef {{ value: string, label: string }} Option */

/** @type {Option[]} */
export const ENQUIRY_CATEGORIES = [
  { value: 'matrimonial', label: 'Matrimonial / family' },
  { value: 'customs', label: 'Customs' },
  { value: 'criminal', label: 'Criminal' },
  { value: 'civil', label: 'Civil dispute' },
  { value: 'consumer', label: 'Consumer case' },
  { value: 'property', label: 'Property / tenancy' },
  { value: 'cheque', label: 'Cheque bounce / recovery' },
  { value: 'writ', label: 'Writ petition' },
  { value: 'other', label: 'Other' },
  { value: 'unsure', label: 'Not sure' },
];

/** @type {Option[]} */
export const ENQUIRY_STATUSES = [
  { value: 'new', label: 'New' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'in_review', label: 'In review' },
  { value: 'closed', label: 'Closed' },
  { value: 'spam', label: 'Spam' },
];

/** @type {Option[]} */
export const CONTACT_METHODS = [
  { value: 'phone', label: 'Phone' },
  { value: 'email', label: 'Email' },
];

export const ADMIN_ROLES = ['admin', 'staff'];

export const ENQUIRY_LIMITS = Object.freeze({
  name: { min: 2, max: 100 },
  phone: { min: 7, max: 20 },
  email: { max: 254 },
  location: { max: 120 },
  message: { min: 20, max: 3000 },
  note: { min: 1, max: 2000 },
  search: { max: 100 },
});

/** Digits, spaces, hyphens, brackets and an optional leading plus. */
export const PHONE_PATTERN = /^\+?[0-9][0-9\s\-()]*[0-9]$/;
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Minimum time, in milliseconds, a person plausibly needs to complete the form. */
export const MIN_FORM_FILL_MS = 3000;

export const valuesOf = (/** @type {Option[]} */ options) => options.map((o) => o.value);
export const labelFor = (/** @type {Option[]} */ options, /** @type {string} */ value) =>
  options.find((o) => o.value === value)?.label ?? value;

/** Count the digits in a phone string. */
export const phoneDigits = (/** @type {string} */ phone) => phone.replace(/\D/g, '').length;

/**
 * Client-side usability validation. Returns a map of field -> message.
 * The server repeats every check; never rely on this alone.
 * @param {Record<string, any>} v
 * @returns {Record<string, string>}
 */
export function validateEnquiryInput(v) {
  /** @type {Record<string, string>} */
  const errors = {};
  const L = ENQUIRY_LIMITS;
  const name = (v.name ?? '').trim();
  const phone = (v.phone ?? '').trim();
  const email = (v.email ?? '').trim();
  const message = (v.message ?? '').trim();
  const location = (v.location ?? '').trim();

  if (name.length < L.name.min) errors.name = 'Please enter your full name.';
  else if (name.length > L.name.max) errors.name = `Please keep your name under ${L.name.max} characters.`;

  if (!phone) errors.phone = 'Please enter a phone number.';
  else if (!PHONE_PATTERN.test(phone) || phoneDigits(phone) < L.phone.min || phone.length > L.phone.max)
    errors.phone = 'Please enter a valid phone number, for example +91 98765 43210.';

  if (email && (!EMAIL_PATTERN.test(email) || email.length > L.email.max))
    errors.email = 'Please enter a valid email address, or leave this blank.';
  if (v.preferredContact === 'email' && !email)
    errors.email = 'Please add an email address, or choose phone as your preferred contact method.';

  if (!valuesOf(ENQUIRY_CATEGORIES).includes(v.category)) errors.category = 'Please choose the type of matter.';
  if (location.length > L.location.max) errors.location = `Please keep this under ${L.location.max} characters.`;

  if (message.length < L.message.min)
    errors.message = `Please describe your matter in at least ${L.message.min} characters.`;
  else if (message.length > L.message.max) errors.message = `Please keep this under ${L.message.max} characters.`;

  if (!valuesOf(CONTACT_METHODS).includes(v.preferredContact))
    errors.preferredContact = 'Please choose how we should contact you.';
  if (v.consent !== true) errors.consent = 'Please confirm you have read the privacy notice.';
  return errors;
}
