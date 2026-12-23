/**
 * Client confirmations required before production (AGENTS.md §15), with the outcome of each.
 * Updated 23 Dec 2026 from the client's confirmations. Shown on preview builds at /preview/verification/.
 * @type {Array<{ item: string, done: boolean, note: string }>}
 */
export const clientChecklist = [
  { item: 'Official firm name and approved brand spelling', done: true, note: 'Khan Biswas Legal Associates.' },
  { item: 'Whether Salman Khan appears once or twice', done: true, note: 'Once. Listed as a single advocate.' },
  { item: "Fourth advocate's identity", done: true, note: 'There is no fourth advocate. The placeholder is removed.' },
  { item: 'Qualifications and enrolment details for each advocate', done: true, note: 'Qualifications confirmed and published. No enrolment numbers were supplied, so none are shown.' },
  { item: 'Meaning of "Member: Supreme Court of India"', done: true, note: 'Verified by the client (evidence held by the firm). Published as supplied for Salman Khan and Keshav Biswas.' },
  { item: "Tanveer Ahmed Khan's roles", done: true, note: 'Verified by the client; still practising.' },
  { item: 'Office address, service area and hours', done: true, note: 'Awadh House, 164 Joga Bai, Jamia Nagar, New Delhi 110025. Office 10:00 am to 10:00 pm; online enquiries 24/7.' },
  { item: 'Practice areas and services', done: true, note: 'All kinds of matters, with priority to matrimonial and customs.' },
  { item: 'Firm statistics', done: true, note: 'None to publish. The statistics strip is removed.' },
  { item: 'Photographs and permission to publish contact details', done: true, note: 'Granted. Profile portraits: Tanveer.jpeg, salman.jpeg (cropped below the court signage and emblem) and keshav.jpeg in client/public/gallery.' },
  { item: 'Testimonials', done: true, note: 'Demo reviews removed. Add only genuine, consented client feedback to src/content/testimonials.js; the carousel appears automatically.' },
  { item: 'Website disclaimer', done: true, note: 'Approved.' },
  { item: 'Bar Council of India click-through disclaimer', done: true, note: 'Required. Shown on the first visit.' },
  { item: 'Privacy notice', done: true, note: 'Approved; replies usually within 3 to 5 hours; enquiries 24/7.' },
  { item: 'Enquiry retention period', done: true, note: '6 months after an enquiry is closed. Privacy notice updated; RETENTION_DAYS=180 on the server.' },
  { item: 'Authorised admin users', done: true, note: 'khanbiswaslegal@gmail.com. Create it on the production database with npm run admin:create, and change the password that was shared in chat.' },
  { item: 'Domain and deployment ownership', done: true, note: 'Free hosting for now; domain and deployment transfer to the firm at delivery.' },
  { item: 'Hero Lady Justice image rights', done: true, note: 'The firm has no licence for the UPES image, so it is no longer used. Replaced with a CC BY-SA 4.0 photo by DP Singh Bhullar (Wikimedia Commons), credited in the footer.' },
  { item: 'Advocate review of legal guides, FAQs and glossary', done: true, note: 'Drafts accepted by the firm on 23 Dec 2026; shown as reviewed by Khan Biswas Legal Associates. Name an individual advocate if preferred.' },
  { item: 'Homepage wording', done: true, note: 'Approved 23 Dec 2026.' },
  { item: 'Official logo', done: true, note: 'Crest supplied by the client. All variants generated in public/logo by scripts/logo-assets.mjs.' },
  { item: 'Other practice areas', done: true, note: 'Criminal, civil, consumer, property and tenancy, cheque bounce and recovery, and writ petitions shown as cards.' },
];
