import { portraitFor } from './gallery.js';

/**
 * Advocate profiles as confirmed by the client (23 Dec 2026). Each advocate has approved the
 * publication of their contact details. Portraits are assigned from client/public/gallery/description.json.
 */
const list = [
  {
    slug: 'tanveer-ahmed-khan',
    name: 'Tanveer Ahmed Khan',
    initials: 'TK',
    designation: 'Advocate and Mediator, Supreme Court',
    qualifications: ['B.Sc., LL.B. (University of Lucknow)', 'M.A. (Economics)'],
    memberships: [],
    roles: [
      'Treasurer and Director, Supreme Court Housing Society',
      'Former Executive Member, Supreme Court Bar Association (SCBA)',
      'Legal Advisor, Dadasaheb Phalke Award',
    ],
    notableMatters: ['Aligarh Muslim University minority status case'],
    phone: { value: '+919811336799', display: '+91 98113 36799', approved: true },
    email: { value: 'tanveerkhanscba@gmail.com', approved: true },
    verified: true,
  },
  {
    slug: 'salman-khan',
    name: 'Salman Khan',
    initials: 'SK',
    designation: 'Advocate',
    qualifications: ['B.A., LL.B.'],
    memberships: ['Supreme Court of India'],
    roles: [],
    notableMatters: [],
    phone: { value: '+919911735347', display: '+91 99117 35347', approved: true },
    email: { value: 'advsalman97@gmail.com', approved: true },
    verified: true,
  },
  {
    slug: 'keshav-biswas',
    name: 'Keshav Biswas',
    initials: 'KB',
    designation: 'Advocate',
    qualifications: ['B.A., LL.B.'],
    memberships: ['Supreme Court of India'],
    roles: [],
    notableMatters: [],
    phone: { value: '+918076014848', display: '+91 80760 14848', approved: true },
    email: { value: 'advocatekeshavbiswas@gmail.com', approved: true },
    verified: true,
  },
];

export const advocates = list.map((a) => ({ ...a, portrait: portraitFor(a.slug) }));
