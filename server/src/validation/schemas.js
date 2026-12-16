import { z } from 'zod';
import {
  CONTACT_METHODS,
  EMAIL_PATTERN,
  ENQUIRY_CATEGORIES,
  ENQUIRY_LIMITS as L,
  ENQUIRY_STATUSES,
  PHONE_PATTERN,
  phoneDigits,
  valuesOf,
} from '@lawfirm/shared';

// Remove control characters (keeping tab/newline) and normalise Unicode before length checks.
const clean = (s) => s.normalize('NFC').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim();
const text = () => z.string({ error: 'This field must be text.' }).transform(clean);

const categories = /** @type {[string, ...string[]]} */ (valuesOf(ENQUIRY_CATEGORIES));
const statuses = /** @type {[string, ...string[]]} */ (valuesOf(ENQUIRY_STATUSES));
const contactMethods = /** @type {[string, ...string[]]} */ (valuesOf(CONTACT_METHODS));

export const createEnquirySchema = z
  .object({
    name: text().pipe(
      z.string().min(L.name.min, 'Please enter your full name.').max(L.name.max, `Please keep your name under ${L.name.max} characters.`),
    ),
    phone: text().pipe(
      z
        .string()
        .max(L.phone.max, 'Please enter a valid phone number.')
        .regex(PHONE_PATTERN, 'Please enter a valid phone number.')
        .refine((v) => phoneDigits(v) >= L.phone.min, 'Please enter a valid phone number.'),
    ),
    email: text()
      .pipe(z.string().max(L.email.max).refine((v) => v === '' || EMAIL_PATTERN.test(v), 'Please enter a valid email address.'))
      .optional()
      .default(''),
    category: z.enum(categories, { error: 'Please choose the type of matter.' }),
    location: text().pipe(z.string().max(L.location.max)).optional().default(''),
    message: text().pipe(
      z
        .string()
        .min(L.message.min, `Please describe your matter in at least ${L.message.min} characters.`)
        .max(L.message.max, `Please keep this under ${L.message.max} characters.`),
    ),
    preferredContact: z.enum(contactMethods, { error: 'Please choose a contact method.' }).default('phone'),
    consent: z.literal(true, { error: 'Please confirm you have read the privacy notice.' }),
    // Anti-spam signals. `website` is a hidden honeypot field that people never fill in.
    website: z.string().max(200).optional().default(''),
    startedAt: z.number().int().positive().optional(),
    submissionId: z.string().regex(/^[A-Za-z0-9-]{16,64}$/).optional(),
  })
  .strict()
  .superRefine((v, ctx) => {
    if (v.preferredContact === 'email' && !v.email)
      ctx.addIssue({ code: 'custom', path: ['email'], message: 'Please add an email address, or choose phone.' });
  });

export const objectIdParams = z.object({ id: z.string().regex(/^[a-f0-9]{24}$/i, 'Invalid identifier.') }).strict();

export const listEnquiriesQuery = z
  .object({
    status: z.enum(statuses).optional(),
    category: z.enum(categories).optional(),
    q: text().pipe(z.string().max(L.search.max)).optional(),
    page: z.coerce.number().int().min(1).max(10_000).default(1),
    pageSize: z.coerce.number().int().min(1).max(50).default(20),
  })
  .strict();

export const updateEnquirySchema = z.object({ status: z.enum(statuses, { error: 'Choose a valid status.' }) }).strict();

export const createNoteSchema = z
  .object({
    body: text().pipe(z.string().min(L.note.min, 'Note cannot be empty.').max(L.note.max, `Notes are limited to ${L.note.max} characters.`)),
  })
  .strict();

export const loginSchema = z
  .object({
    email: text().pipe(z.string().toLowerCase().max(254).regex(EMAIL_PATTERN, 'Enter a valid email address.')),
    password: z.string().min(1, 'Enter your password.').max(256),
  })
  .strict();

export const auditQuery = z
  .object({
    page: z.coerce.number().int().min(1).max(10_000).default(1),
    pageSize: z.coerce.number().int().min(1).max(100).default(50),
    action: z.string().max(40).regex(/^[a-z._]+$/).optional(),
  })
  .strict();
