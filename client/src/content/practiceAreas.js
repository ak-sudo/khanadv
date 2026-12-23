const INDIA_CODE = { label: 'India Code: official repository of central Acts', url: 'https://www.indiacode.nic.in/' };

/** Draft guides accepted by the firm on 23 Dec 2026. Name an individual advocate here if preferred. */
export const FIRM_REVIEW = { reviewedBy: 'Khan Biswas Legal Associates', reviewedOn: '2026-12-23' };

/**
 * Practice-area pages. Legal explanations are general information drafted for advocate review;
 * every page must carry a named reviewer and review date before production.
 */
export const practiceAreas = [
  {
    slug: 'matrimonial-law',
    path: '/practice-areas/matrimonial-law/',
    index: '01',
    title: 'Matrimonial and family law',
    shortTitle: 'Matrimonial & family',
    metaTitle: 'Matrimonial and family law',
    description:
      'Plain-language guidance on divorce, maintenance, child custody and protection from domestic violence under Indian family law.',
    summary:
      'Divorce, separation, maintenance and the arrangements for children, handled with care for everyone involved, and with a settlement explored wherever one is realistic.',
    intro: [
      'Family disputes are rarely only legal problems. They involve children, homes, money and relationships that often continue long after a case has ended.',
      'We explain your options under the law that applies to you, protect your position, and, where it is possible, help you reach an agreement without prolonged litigation.',
    ],
    scope: [
      'How does divorce by mutual consent work?',
      'Contested divorce and judicial separation',
      'Maintenance for spouses, children and parents',
      'Child custody, guardianship and visitation',
      'Protection, residence and monetary orders in domestic violence cases',
      'Mediated and negotiated settlements',
    ],
    // Direct, citable answers for readers and answer engines. Each restates a section below.
    keyPoints: [
      'The law that applies depends on the religion of the spouses and how the marriage was solemnised.',
      'Divorce by mutual consent under section 13B of the Hindu Marriage Act, 1955 needs at least one year of living separately; the six-month wait before the second motion can be waived.',
      'Maintenance can be claimed under section 144 of the Bharatiya Nagarik Suraksha Sanhita, 2023, under personal laws, and under the domestic violence law.',
      'In custody matters the welfare of the child is the paramount consideration.',
    ],
    safetyNote:
      'If you are in immediate danger, call 112 (national emergency number) or 181 (women\'s helpline). A website enquiry is not suitable for emergencies.',
    sections: [
      {
        id: 'which-law-applies',
        heading: 'Which law applies to your marriage?',
        body: [
          'Marriage and divorce in India are largely governed by personal law, which depends on the religion of the parties and the way the marriage was solemnised. The Hindu Marriage Act, 1955 applies to Hindus, Buddhists, Jains and Sikhs. The Special Marriage Act, 1954 applies to marriages solemnised or registered under it, including many inter-faith marriages. Other statutes and personal laws apply to Muslim, Christian and Parsi marriages.',
          'Identifying the correct law is the first step, because the grounds for relief, the procedure and the timelines differ between them.',
        ],
      },
      {
        id: 'mutual-consent-divorce',
        heading: 'How does divorce by mutual consent work?',
        body: [
          'Under section 13B of the Hindu Marriage Act, 1955, spouses who have lived separately for at least one year and agree that the marriage should be dissolved may present a joint petition. The Act provides for a second motion no earlier than six months after the petition is presented; the Supreme Court has held that this waiting period is not mandatory and may be waived in suitable cases (Amardeep Singh v. Harveen Kaur, 2017).',
          'Section 28 of the Special Marriage Act, 1954 contains a similar procedure. Terms about maintenance, the children and the return of property are usually recorded in a written settlement placed before the court.',
        ],
      },
      {
        id: 'contested-divorce',
        heading: 'What happens in a contested divorce?',
        body: [
          'Where one spouse does not agree, the petition must rely on a ground recognised by the applicable law, such as cruelty or desertion under section 13 of the Hindu Marriage Act, 1955. A contested case involves written pleadings, evidence and hearings, and the time it takes varies considerably from court to court.',
        ],
      },
      {
        id: 'maintenance',
        heading: 'Who can claim maintenance?',
        body: [
          'A wife, child or parent who is unable to maintain themselves may claim maintenance. Claims can be made under section 144 of the Bharatiya Nagarik Suraksha Sanhita, 2023, which replaced section 125 of the Code of Criminal Procedure from 1 July 2024; under personal laws such as sections 24 and 25 of the Hindu Marriage Act, 1955 and the Hindu Adoptions and Maintenance Act, 1956; and under the Protection of Women from Domestic Violence Act, 2005.',
          'Courts generally look at the income, assets, liabilities and reasonable needs of both sides. Interim maintenance may be sought while a case is pending.',
        ],
      },
      {
        id: 'children',
        heading: 'How do courts decide child custody?',
        body: [
          'In every custody matter the welfare of the child is the paramount consideration. Applications may be made under the Guardians and Wards Act, 1890, the Hindu Minority and Guardianship Act, 1956, or within matrimonial proceedings, for example under section 26 of the Hindu Marriage Act, 1955.',
          'Courts can make orders about where a child lives, contact with the other parent, and shared parenting arrangements, and may revisit them as circumstances change.',
        ],
      },
      {
        id: 'domestic-violence',
        heading: 'What protection is available against domestic violence?',
        body: [
          'The Protection of Women from Domestic Violence Act, 2005 allows an aggrieved woman to apply to a Magistrate for protection orders, residence orders, monetary relief, custody orders and compensation. Interim orders can be made where the circumstances require urgent relief.',
        ],
      },
      {
        id: 'family-courts',
        heading: 'Where are family cases heard?',
        body: [
          'Family Courts established under the Family Courts Act, 1984 hear most matrimonial disputes in the areas where they have been set up. The Act places particular emphasis on conciliation and settlement before a dispute is decided.',
        ],
      },
    ],
    sources: [
      INDIA_CODE,
      { label: 'Hindu Marriage Act, 1955 (sections 13, 13B, 24, 25, 26)' },
      { label: 'Special Marriage Act, 1954 (section 28)' },
      { label: 'Bharatiya Nagarik Suraksha Sanhita, 2023 (section 144)' },
      { label: 'Protection of Women from Domestic Violence Act, 2005' },
      { label: 'Guardians and Wards Act, 1890; Hindu Minority and Guardianship Act, 1956' },
      { label: 'Family Courts Act, 1984' },
      { label: 'Amardeep Singh v. Harveen Kaur, Supreme Court of India, 2017' },
    ],
    faqCategory: 'matrimonial',
    enquiryCategory: 'matrimonial',
    review: FIRM_REVIEW,
  },
  {
    slug: 'customs-law',
    path: '/practice-areas/customs-law/',
    index: '02',
    title: 'Customs law',
    shortTitle: 'Customs',
    metaTitle: 'Customs law: notices, seizures and appeals',
    description:
      'Help with customs show cause notices, classification and valuation disputes, seizures, baggage detentions and appeals under the Customs Act, 1962.',
    summary:
      'Show cause notices, seizures, valuation and classification disputes, and appeals, for importers, exporters and travellers who need a careful response within strict time limits.',
    intro: [
      'Customs disputes move quickly and are governed by strict time limits. A notice, a seizure memo or an order often has to be answered within days or weeks.',
      'Whether you are an importer, an exporter, a customs broker or a traveller whose goods have been detained at an airport, early advice can make a real difference to how the matter is handled.',
    ],
    scope: [
      'Show cause notices and adjudication',
      'Classification and valuation disputes',
      'Seizure, confiscation and provisional release of goods',
      'Baggage and airport detentions',
      'Penalties and redemption fines',
      'Appeals before the Commissioner (Appeals) and CESTAT',
    ],
    keyPoints: [
      'Most customs disputes begin with a show cause notice under section 28 or section 124 of the Customs Act, 1962.',
      'An appeal to the Commissioner (Appeals) is generally due within sixty days; a further appeal to CESTAT within three months.',
      'An appeal usually requires a pre-deposit of 7.5% or 10% of the disputed duty or penalty, subject to a statutory maximum.',
      'Seized goods may be provisionally released on a bond and security; confiscated goods that are not prohibited must be offered for redemption on payment of a fine.',
    ],
    sections: [
      {
        id: 'show-cause-notices',
        heading: 'What is a customs show cause notice?',
        body: [
          'Most customs disputes begin with a show cause notice. Under section 28 of the Customs Act, 1962, the department may demand duty that it believes was not levied, was short-levied or was erroneously refunded. Under section 124, goods cannot be confiscated and a penalty cannot be imposed without a written notice and a reasonable opportunity to be heard.',
          'A careful written reply, supported by documents, and a well-prepared personal hearing are often the most important stages of the whole case.',
        ],
      },
      {
        id: 'seizure',
        heading: 'What happens when goods are seized?',
        body: [
          'Where an officer has reason to believe that goods are liable to confiscation, they may be seized under section 110 of the Customs Act, 1962. The owner can apply for provisional release of seized goods, which may be allowed on executing a bond and furnishing security as the adjudicating authority directs.',
          'Where confiscation is ordered, section 125 allows the authority to give the owner an option to pay a fine in lieu of confiscation. That option is mandatory for goods that are not prohibited and discretionary for prohibited goods.',
        ],
      },
      {
        id: 'baggage',
        heading: 'What should travellers know about baggage detentions?',
        body: [
          'Passengers arriving in India must declare goods that exceed the duty-free allowance under the baggage rules in force. Undeclared or prohibited goods may be detained or seized at the airport. Keep the detention receipt or seizure memo you are given: it records the goods and the provisions relied on, and it is needed for any reply or appeal.',
        ],
      },
      {
        id: 'appeals',
        heading: 'How do customs appeals work?',
        body: [
          'An order passed by an officer below the rank of Principal Commissioner or Commissioner may be appealed to the Commissioner (Appeals) under section 128, generally within sixty days. A further appeal lies to the Customs, Excise and Service Tax Appellate Tribunal (CESTAT) under section 129A, generally within three months.',
          'Substantial questions of law may be taken to the High Court under section 130. Appeals in matters relating to the rate of duty or the value of goods lie to the Supreme Court under section 130E.',
        ],
      },
      {
        id: 'pre-deposit',
        heading: 'How much must be deposited before an appeal?',
        body: [
          'Under section 129E, an appeal is generally not entertained unless a percentage of the duty or penalty in dispute has been deposited: 7.5% for an appeal to the Commissioner (Appeals) or a first appeal to the Tribunal, and 10% for an appeal to the Tribunal against an order of the Commissioner (Appeals), subject to a statutory maximum. The current figures should be confirmed for each case.',
        ],
      },
      {
        id: 'time-limits',
        heading: 'Why do time limits matter?',
        body: [
          'Delay can close off remedies. Keep every notice, memo and order, note the date on which you received each one, and seek advice before the time for a reply or an appeal runs out.',
        ],
      },
    ],
    sources: [
      INDIA_CODE,
      { label: 'Central Board of Indirect Taxes and Customs (CBIC)', url: 'https://www.cbic.gov.in/' },
      { label: 'Customs, Excise and Service Tax Appellate Tribunal (CESTAT)', url: 'https://cestat.gov.in/' },
      { label: 'Customs Act, 1962 (sections 28, 110, 124, 125, 128, 129A, 129E, 130, 130E)' },
    ],
    faqCategory: 'customs',
    enquiryCategory: 'customs',
    review: FIRM_REVIEW,
  },
];

/**
 * Other areas of practice (client instruction, 23 Dec 2026: the firm acts in all kinds of matters,
 * with priority to matrimonial and customs work). Each card is a short overview with an enquiry link;
 * none has its own page yet, so no thin pages are published.
 * `category` must be a value in ENQUIRY_CATEGORIES (shared/src/index.js).
 */
export const otherPracticeAreas = [
  {
    category: 'criminal',
    title: 'Criminal law',
    summary: 'Advice and representation from the first complaint or FIR through bail, trial and appeal.',
    examples: ['Bail and anticipatory bail', 'FIRs, complaints and police proceedings', 'Trial defence and private complaints', 'Quashing petitions, appeals and revisions'],
    law: 'Bharatiya Nyaya Sanhita, 2023 and Bharatiya Nagarik Suraksha Sanhita, 2023',
  },
  {
    category: 'civil',
    title: 'Civil disputes',
    summary: 'Suits and applications to enforce rights, recover money or stop a wrong from continuing.',
    examples: ['Money recovery suits', 'Injunctions and declarations', 'Breach of contract and specific performance', 'Execution of decrees'],
    law: 'Code of Civil Procedure, 1908 and Specific Relief Act, 1963',
  },
  {
    category: 'consumer',
    title: 'Consumer cases',
    summary: 'Complaints about defective goods and deficient services before the Consumer Commissions.',
    examples: ['Delayed possession by builders', 'Rejected insurance claims', 'Banking and service deficiencies', 'Defective products'],
    law: 'Consumer Protection Act, 2019',
  },
  {
    category: 'property',
    title: 'Property and tenancy',
    summary: 'Disputes over ownership, possession and the division of family property, and landlord–tenant matters.',
    examples: ['Title and possession disputes', 'Partition of family property', 'Eviction and rent disputes', 'Sale, gift and will documentation issues'],
    law: 'Transfer of Property Act, 1882 and Delhi Rent Control Act, 1958',
  },
  {
    category: 'cheque',
    title: 'Cheque bounce and recovery',
    summary: 'Statutory demand notices, complaints and defence when a cheque is dishonoured.',
    examples: ['Sending or replying to a legal demand notice', 'Filing a complaint after dishonour', 'Defending a cheque bounce case', 'Settlement and compounding'],
    law: 'Negotiable Instruments Act, 1881, section 138',
  },
  {
    category: 'writ',
    title: 'Writ petitions',
    summary: 'Challenges to the action or inaction of the government and public authorities before the High Court and the Supreme Court.',
    examples: ['Writs against government departments', 'Service and employment matters', 'Habeas corpus petitions', 'Enforcement of fundamental rights'],
    law: 'Constitution of India, Articles 32 and 226',
  },
];

export const otherPracticeIntro = {
  title: 'Other areas of practice',
  body: 'Matrimonial and customs work is our priority, but we act in legal matters of every kind. From understanding your concern to resolving it in court, we take care of each step, and we take the time to understand the issue before we act on it.',
  cta: 'Submit an enquiry to get started',
};

export const practiceAreaBySlug = (slug) => practiceAreas.find((p) => p.slug === slug);
