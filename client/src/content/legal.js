import { pending } from '../lib/pending.js';

/** Disclaimer starting point from AGENTS.md §9. The client's lawyer must approve the final text. */
export const disclaimer = {
  approval: pending('The responsible advocate must approve the final disclaimer wording against Bar Council of India rules.', 'Disclaimer awaiting approval'),
  short:
    'Information on this website is general information, not legal advice. Viewing the site or sending an enquiry does not create an advocate-client relationship.',
  paragraphs: [
    'The information on this website is provided for general informational purposes only and does not constitute legal advice.',
    'Viewing this website or submitting an enquiry does not create an advocate-client relationship. Do not send confidential or time-sensitive information until the firm has confirmed that it can act for you.',
    'Outcomes depend on the facts and the applicable law; no result is guaranteed.',
    'This website is not intended to solicit work or to advertise. It provides information about the firm, its advocates and their areas of practice for people who seek that information of their own accord.',
  ],
};

/** Draft privacy notice. Retention period and privacy contact must be agreed with the client. */
export const privacyNotice = {
  approval: pending('Privacy notice is a draft and must be reviewed against the Digital Personal Data Protection Act, 2023 and approved by the client.', 'Draft notice'),
  lastUpdated: pending('Date the approved privacy notice takes effect.', 'Date to be confirmed'),
  retention: pending('Retention period for enquiries agreed with the client (the system default is 365 days after closure).', 'Retention period to be confirmed'),
  sections: [
    {
      heading: 'What we collect',
      body: [
        'When you send an enquiry we collect your name, phone number, email address (if you provide one), the type of matter, your city or state (if you provide it), your message, your preferred contact method and the time you gave consent.',
        'We do not ask for identity documents, financial records or case papers through the website, and we ask you not to send them.',
      ],
    },
    {
      heading: 'Why we use it',
      body: [
        'We use these details only to respond to your enquiry, to check for conflicts of interest, and to decide whether the firm is able to help. We process them on the basis of the consent you give when you submit the form, and you may withdraw that consent at any time.',
      ],
    },
    {
      heading: 'Who can see it',
      body: [
        'Enquiries are visible only to the firm\'s advocates and authorised staff, through an access-controlled system that records who views or changes each enquiry. Service providers who host the website and database process data only on the firm\'s instructions. We do not sell your data or share it with advertisers.',
      ],
    },
    {
      heading: 'Cookies and analytics',
      body: [
        'The public website does not use advertising or analytics cookies, and enquiry details are never sent to analytics or advertising services. The staff area uses a single, strictly necessary session cookie.',
      ],
    },
    {
      heading: 'Your rights',
      body: [
        'You may ask to access, correct or erase the personal data you have given us, withdraw your consent, or raise a grievance about how your data has been handled. Contact the person named below; we will respond within a reasonable time.',
      ],
    },
  ],
};
