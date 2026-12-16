import { pending } from '../lib/pending.js';

/**
 * Advocate profiles as supplied in the client brief (AGENTS.md §4).
 * Contact details render only where `approved` is true; nothing here is invented.
 *
 * Deliberately NOT published:
 *  - "Member: Supreme Court of India" (supplied for Salman Khan and Keshav Biswas). A court is not a
 *    membership body; the exact enrolment, association or status must be clarified first.
 */
export const advocates = [
  {
    slug: 'salman-khan',
    name: 'Salman Khan',
    initials: 'SK',
    designation: 'Advocate',
    qualifications: ['B.A. LL.B.'],
    qualificationStatus: pending('Qualification as supplied ("B.A. + LL.B."). Confirm exact degree title and institution.', 'Confirm degree'),
    enrolment: pending('Bar Council enrolment details have not been supplied.', 'Enrolment details awaited'),
    roles: [],
    focus: pending('Confirm which practice areas this advocate handles.', 'Practice focus to be confirmed'),
    bio: pending('An approved professional biography is required.', 'Approved biography awaited'),
    phone: { value: '+919911735347', display: '+91 99117 35347', approved: false },
    email: { value: 'Advsalman97@gmail.com', approved: false },
    portrait: null,
    notes: [
      'Supplied twice in the brief with the same details; treated as one person until the client confirms otherwise.',
      '"Member: Supreme Court of India" is withheld until the exact claim is clarified and verified.',
    ],
    verified: false,
  },
  {
    slug: 'keshav-biswas',
    name: 'Keshav Biswas',
    initials: 'KB',
    designation: 'Advocate',
    qualifications: ['B.A. LL.B.'],
    qualificationStatus: pending('Qualification as supplied ("B.A. + LL.B."). Confirm exact degree title and institution.', 'Confirm degree'),
    enrolment: pending('Bar Council enrolment details have not been supplied.', 'Enrolment details awaited'),
    roles: [],
    focus: pending('Confirm which practice areas this advocate handles.', 'Practice focus to be confirmed'),
    bio: pending('An approved professional biography is required.', 'Approved biography awaited'),
    phone: { value: '+918076014848', display: '+91 80760 14848', approved: false },
    email: { value: 'advocatekeshavbiswas@gmail.com', approved: false },
    portrait: null,
    notes: ['"Member: Supreme Court of India" is withheld until the exact professional association, enrolment or status is clarified.'],
    verified: false,
  },
  {
    slug: 'tanveer-ahmed-khan',
    name: 'Tanveer Ahmed Khan',
    initials: 'TK',
    designation: 'Advocate',
    qualifications: [],
    qualificationStatus: pending('No qualification was supplied.', 'Qualifications awaited'),
    enrolment: pending('Bar Council enrolment details have not been supplied.', 'Enrolment details awaited'),
    roles: [
      {
        title: 'Treasurer, Supreme Court Housing Society',
        status: pending('Verify exact organisation name, role title, dates and permission to display.', 'Verify role'),
      },
      {
        title: 'Former Executive Member, SCBA',
        status: pending('Verify the organisation (as supplied: "SCBA"), role title, term dates and permission to display.', 'Verify role'),
      },
    ],
    focus: pending('Confirm which practice areas this advocate handles.', 'Practice focus to be confirmed'),
    bio: pending('An approved professional biography is required.', 'Approved biography awaited'),
    phone: { value: '+919811336799', display: '+91 98113 36799', approved: false },
    email: { value: 'Tanveerkhanscba@gmail.com', approved: false },
    portrait: null,
    notes: [],
    verified: false,
  },
];

/** The brief describes four advocates but names three. Never invent the fourth. */
export const fourthAdvocate = pending(
  'The brief describes a lead advocate plus three colleagues, but only three people are named. The client must supply the fourth advocate\'s approved name, contact details, qualifications, enrolment and profile, or confirm there are three.',
  'Fourth advocate: details awaited',
);
