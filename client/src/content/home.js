import { pending } from '../lib/pending.js';

/** Copy for the homepage. Statements about the firm's approach need advocate approval. */
export const home = {
  approval: pending('Homepage copy is draft wording and needs approval by the responsible advocate.', 'Draft copy'),
  hero: {
    eyebrow: 'Matrimonial & family  ·  Customs',
    h1: 'Matrimonial, family and customs advocates',
    headline: ['Clear legal guidance.', 'Focused representation.'],
    lead: 'An advocate-led practice for people and businesses facing family breakdown or customs proceedings. We explain your position plainly, prepare carefully, and act with discretion.',
  },
  about: {
    statement: [
      'We concentrate on two areas of law that tend to reach people at decisive moments:',
      'the breakdown of a family, and the movement of goods across a border.',
    ],
    body: [
      'Our advocates take time to understand the facts before giving a view, explain the procedure and the risks in plain language, and keep you informed as the matter progresses.',
      'We would rather tell you early what a case can and cannot achieve than promise an outcome no advocate can guarantee.',
    ],
  },
  // Counters may only show verified, documented figures (AGENTS.md §4). None are verified yet.
  stats: [
    { label: 'Years of combined practice', value: pending('Verified total years of practice, with evidence.', 'XX') },
    { label: 'Matters advised on', value: pending('Documented count of matters, if the client wishes to publish one.', 'XX') },
    { label: 'Principal practice areas', value: pending('Confirm the final list of practice areas.', 'XX') },
    { label: 'Courts & tribunals of practice', value: pending('Courts and tribunals where the advocates are entitled to and do appear.', 'XX') },
  ],
  process: [
    {
      title: 'Send a short enquiry',
      body: 'Use the form to share an outline of your matter. There is no need to send documents at this stage.',
    },
    {
      title: 'An initial conversation',
      body: 'We contact you by your preferred method to understand what has happened and to check for conflicts of interest.',
    },
    {
      title: 'Agree the way forward',
      body: 'If we are able to act for you, the scope of work and fees are confirmed in writing before any work begins.',
    },
  ],
  principles: [
    {
      title: 'A clear first conversation',
      body: 'We listen, ask the questions that matter, and tell you plainly whether and how we can help.',
    },
    {
      title: 'Terms before work begins',
      body: 'Scope, fees and next steps are agreed with you in writing before we act on your behalf.',
    },
    {
      title: 'Discretion throughout',
      body: 'Family and commercial matters are handled with care for your privacy and for the people involved.',
    },
    {
      title: 'An honest assessment',
      body: 'We explain the strengths and the risks of your position. We do not promise results.',
    },
  ],
};
