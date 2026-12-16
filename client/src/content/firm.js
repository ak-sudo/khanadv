import { pending } from '../lib/pending.js';

/**
 * Firm-level facts: the single source of truth used by pages, metadata and structured data.
 * Replace every pending() value with client-approved information before production.
 */
export const firm = {
  // Working name from AGENTS.md §3. Not confirmed as the registered or approved firm name.
  name: 'Khan Biswas Legal',
  nameStatus: pending(
    'Working name only. The client must confirm the official firm name and spelling, and check domain, trademark and professional naming requirements.',
    'Working name',
  ),
  wordmark: { primary: 'Khan Biswas', secondary: 'Legal' },
  descriptor: 'Advocates',
  tagline: 'Clear legal guidance. Focused representation.',
  summary:
    'An advocate-led practice advising individuals, families and businesses on matrimonial and family matters and on customs law.',
  priorityAreas: ['Matrimonial and family law', 'Customs law'],
  address: pending('Office address is not confirmed. Publish only after client confirmation.', 'Office address to be confirmed'),
  hours: pending('Office hours are not confirmed.', 'Office hours to be confirmed'),
  serviceArea: pending('Service area (cities, courts) is not confirmed.', 'Service area to be confirmed'),
  phone: pending('No firm-level phone number has been supplied or approved for display.', 'Office phone to be confirmed'),
  email: pending('No firm-level email address has been supplied or approved for display.', 'Office email to be confirmed'),
  privacyContact: pending('Name and email of the person handling privacy requests.', 'Privacy contact to be confirmed'),
  locale: 'en-IN',
};
