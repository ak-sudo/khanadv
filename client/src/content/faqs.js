import { pending } from '../lib/pending.js';

export const faqCategories = [
  { id: 'general', title: 'Enquiries and engagement' },
  { id: 'matrimonial', title: 'Matrimonial and family' },
  { id: 'customs', title: 'Customs' },
];

/**
 * Plain-language answers to common questions. General information only, drafted for advocate review.
 */
export const faqs = [
  {
    id: 'relationship',
    category: 'general',
    question: 'Does sending an enquiry make you my advocate?',
    answer: [
      'No. An advocate-client relationship begins only after the firm has confirmed that it can act for you, checked for conflicts of interest and agreed the terms of the engagement with you. Until then, please do not send confidential documents or time-sensitive instructions through the website.',
    ],
  },
  {
    id: 'what-to-include',
    category: 'general',
    question: 'What should I include in my first enquiry?',
    answer: [
      'A short outline is enough: the type of matter, any dates that are coming up (such as a hearing or the deadline for replying to a notice), and how you would like to be contacted. Please do not send identity documents, case papers or financial records through the website form.',
    ],
  },
  {
    id: 'fees',
    category: 'general',
    question: 'How are fees agreed?',
    answer: [
      'Fees depend on the nature and complexity of the matter. If the firm is able to act for you, the scope of work and the fees are discussed and confirmed in writing before any work begins.',
    ],
  },
  {
    id: 'mutual-consent-duration',
    category: 'matrimonial',
    question: 'How long does a divorce by mutual consent take?',
    answer: [
      'Under section 13B of the Hindu Marriage Act, 1955, the second motion may be made no earlier than six months after the joint petition is presented, although the Supreme Court has held that this period can be waived in suitable cases. In practice, the overall time depends on the court and on whether all terms have been settled between the spouses.',
    ],
    source: 'Hindu Marriage Act, 1955, section 13B; Amardeep Singh v. Harveen Kaur (2017)',
  },
  {
    id: 'interim-maintenance',
    category: 'matrimonial',
    question: 'Can maintenance be claimed while a case is pending?',
    answer: [
      'Yes. Interim maintenance and litigation expenses can be sought while proceedings are pending, for example under section 24 of the Hindu Marriage Act, 1955, or under section 144 of the Bharatiya Nagarik Suraksha Sanhita, 2023. The court considers the income and reasonable needs of both sides.',
    ],
    source: 'Hindu Marriage Act, 1955, section 24; BNSS, 2023, section 144',
  },
  {
    id: 'custody',
    category: 'matrimonial',
    question: 'How do courts decide custody of children?',
    answer: [
      'The welfare of the child is the paramount consideration. Courts look at matters such as the child\'s age, schooling, health, existing care arrangements and, where the child is old enough, their wishes. Orders can provide for residence with one parent and contact with the other, and can be varied later.',
    ],
    source: 'Guardians and Wards Act, 1890; Hindu Minority and Guardianship Act, 1956',
  },
  {
    id: 'show-cause-notice',
    category: 'customs',
    question: 'I have received a customs show cause notice. What should I do first?',
    answer: [
      'Note the date you received it and the time allowed for a reply. Gather the bills of entry or shipping bills, invoices, contracts and correspondence relating to the goods. Take advice before replying: the reply and the personal hearing are often decisive, and admissions made early can be difficult to withdraw later.',
    ],
    source: 'Customs Act, 1962, sections 28 and 124',
  },
  {
    id: 'airport-detention',
    category: 'customs',
    question: 'My goods were detained at the airport. Can I get them back?',
    answer: [
      'It depends on the goods and the reason for detention. Goods may be released on payment of duty, or, where confiscation is ordered, on payment of a redemption fine and any penalty where that option is given. Prohibited goods may not be releasable. Keep the detention receipt or seizure memo and seek advice promptly.',
    ],
    source: 'Customs Act, 1962, sections 110 and 125',
  },
  {
    id: 'appeal-time',
    category: 'customs',
    question: 'How long do I have to appeal a customs order?',
    answer: [
      'An appeal to the Commissioner (Appeals) must generally be filed within sixty days of receiving the order, which may be extended by a further thirty days for sufficient cause. An appeal to CESTAT must generally be filed within three months. A pre-deposit of part of the disputed duty or penalty is usually required.',
    ],
    source: 'Customs Act, 1962, sections 128, 129A and 129E',
  },
];

export const faqReview = {
  reviewedBy: pending('A qualified advocate must review every FAQ answer and be named as reviewer.', 'Reviewer to be named'),
  reviewedOn: pending('Date of the advocate\'s review of the FAQs.', 'Review date pending'),
};

export const faqsByCategory = (category) => faqs.filter((f) => f.category === category);
