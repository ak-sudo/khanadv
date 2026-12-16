import { pending } from '../lib/pending.js';

/**
 * Plain-language definitions of terms used on this site. General information, drafted for advocate review.
 * Each entry cites the statute it comes from so readers (and answer engines) can verify it.
 */
export const glossary = [
  {
    id: 'advocate',
    term: 'Advocate',
    group: 'general',
    definition: 'A person enrolled on the roll of a State Bar Council under the Advocates Act, 1961, and entitled to practise law in India.',
    source: 'Advocates Act, 1961',
  },
  {
    id: 'mutual-consent-divorce',
    term: 'Divorce by mutual consent',
    group: 'matrimonial',
    definition: 'A divorce sought jointly by both spouses who have lived separately for at least one year and agree that the marriage should end. The court passes a decree after a second motion, which may be made no earlier than six months after the petition unless that period is waived.',
    source: 'Hindu Marriage Act, 1955, section 13B; Special Marriage Act, 1954, section 28',
    link: '/practice-areas/matrimonial-law/#mutual-consent-divorce',
  },
  {
    id: 'interim-maintenance',
    term: 'Interim maintenance',
    group: 'matrimonial',
    definition: 'Financial support ordered by a court while a case is still pending, so that a spouse or child is not left without means during the proceedings.',
    source: 'Hindu Marriage Act, 1955, section 24; Bharatiya Nagarik Suraksha Sanhita, 2023, section 144',
    link: '/practice-areas/matrimonial-law/#maintenance',
  },
  {
    id: 'family-court',
    term: 'Family Court',
    group: 'matrimonial',
    definition: 'A court set up under the Family Courts Act, 1984 to hear matrimonial and family disputes, with an emphasis on conciliation and settlement.',
    source: 'Family Courts Act, 1984',
    link: '/practice-areas/matrimonial-law/#family-courts',
  },
  {
    id: 'protection-order',
    term: 'Protection order',
    group: 'matrimonial',
    definition: 'An order made by a Magistrate prohibiting a person from committing acts of domestic violence against an aggrieved woman.',
    source: 'Protection of Women from Domestic Violence Act, 2005, section 18',
    link: '/practice-areas/matrimonial-law/#domestic-violence',
  },
  {
    id: 'residence-order',
    term: 'Residence order',
    group: 'matrimonial',
    definition: 'An order protecting an aggrieved woman\'s right to live in the shared household, or directing alternative accommodation.',
    source: 'Protection of Women from Domestic Violence Act, 2005, section 19',
    link: '/practice-areas/matrimonial-law/#domestic-violence',
  },
  {
    id: 'show-cause-notice',
    term: 'Show cause notice',
    group: 'customs',
    definition: 'A written notice from the customs department asking a person to explain why duty should not be demanded, goods should not be confiscated, or a penalty should not be imposed.',
    source: 'Customs Act, 1962, sections 28 and 124',
    link: '/practice-areas/customs-law/#show-cause-notices',
  },
  {
    id: 'adjudication',
    term: 'Adjudication',
    group: 'customs',
    definition: 'The decision of a show cause notice by the proper officer after considering the written reply and giving a hearing.',
    source: 'Customs Act, 1962, sections 28 and 122A',
    link: '/practice-areas/customs-law/#show-cause-notices',
  },
  {
    id: 'bill-of-entry',
    term: 'Bill of entry',
    group: 'customs',
    definition: 'The declaration an importer files with customs describing imported goods, their value and the duty payable.',
    source: 'Customs Act, 1962, section 46',
  },
  {
    id: 'shipping-bill',
    term: 'Shipping bill',
    group: 'customs',
    definition: 'The declaration an exporter files with customs describing goods to be exported.',
    source: 'Customs Act, 1962, section 50',
  },
  {
    id: 'provisional-release',
    term: 'Provisional release',
    group: 'customs',
    definition: 'Release of seized goods to the owner before the case is decided, on executing a bond and furnishing security as the adjudicating authority directs.',
    source: 'Customs Act, 1962, section 110A',
    link: '/practice-areas/customs-law/#seizure',
  },
  {
    id: 'redemption-fine',
    term: 'Redemption fine',
    group: 'customs',
    definition: 'A fine the owner may pay in lieu of confiscation to get confiscated goods back. The option must be given for goods that are not prohibited and may be given for prohibited goods.',
    source: 'Customs Act, 1962, section 125',
    link: '/practice-areas/customs-law/#seizure',
  },
  {
    id: 'commissioner-appeals',
    term: 'Commissioner (Appeals)',
    group: 'customs',
    definition: 'The first appellate authority for orders passed by customs officers below the rank of Principal Commissioner or Commissioner. An appeal is generally due within sixty days.',
    source: 'Customs Act, 1962, section 128',
    link: '/practice-areas/customs-law/#appeals',
  },
  {
    id: 'cestat',
    term: 'CESTAT',
    group: 'customs',
    definition: 'The Customs, Excise and Service Tax Appellate Tribunal, which hears appeals in customs matters. An appeal is generally due within three months.',
    source: 'Customs Act, 1962, section 129A',
    link: '/practice-areas/customs-law/#appeals',
  },
  {
    id: 'pre-deposit',
    term: 'Pre-deposit',
    group: 'customs',
    definition: 'The percentage of the disputed duty or penalty that must usually be deposited before a customs appeal is heard: 7.5% at the first appeal and 10% for an appeal to the Tribunal against an order of the Commissioner (Appeals), subject to a statutory maximum.',
    source: 'Customs Act, 1962, section 129E',
    link: '/practice-areas/customs-law/#pre-deposit',
  },
];

export const glossaryGroups = [
  { id: 'general', title: 'General' },
  { id: 'matrimonial', title: 'Matrimonial and family' },
  { id: 'customs', title: 'Customs' },
];

export const glossaryReview = {
  reviewedBy: pending('A qualified advocate must review every glossary definition and be named as reviewer.', 'Reviewer to be named'),
  reviewedOn: pending("Date of the advocate's review of the glossary.", 'Review date pending'),
};
