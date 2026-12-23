/**
 * Client testimonials. ONLY add genuine feedback from real clients, with their written consent to
 * publication, and without details that identify the client or the case. Never invent entries.
 * The carousel on the homepage appears automatically once this list has at least one entry.
 *
 * Shape:
 * {
 *   id: 'unique-id',
 *   quote: 'The client’s own words, lightly edited for length only with their approval.',
 *   attribution: 'Client, matrimonial matter',   // no names unless the client asks to be named
 *   rating: 4.8,                                 // the rating the client actually gave (1–5), optional
 *   consentOn: '2027-01-15',                     // date written consent was received (kept for records)
 * }
 *
 * @type {Array<{ id: string, quote: string, attribution: string, rating?: number, consentOn: string }>}
 */
export const testimonials = [];
