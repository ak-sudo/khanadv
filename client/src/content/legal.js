/** Website disclaimer, approved by the client (23 Dec 2026). */
export const disclaimer = {
  short:
    'Information on this website is general information, not legal advice. Viewing the site or sending an enquiry does not create an advocate-client relationship.',
  paragraphs: [
    'The information on this website is provided for general informational purposes only and does not constitute legal advice.',
    'Viewing this website or submitting an enquiry does not create an advocate-client relationship. Do not send confidential or time-sensitive information until the firm has confirmed that it can act for you.',
    'Outcomes depend on the facts and the applicable law; no result is guaranteed.',
    'This website is not intended to solicit work or to advertise. It provides information about the firm, its advocates and their areas of practice for people who seek that information of their own accord.',
  ],
};

/** Privacy notice approved by the client (23 Dec 2026), including the 6-month retention period. */
export const privacyNotice = {
  lastUpdated: '23 December 2026',
  // Agreed with the client on 23 Dec 2026. Keep RETENTION_DAYS on the server in step (180).
  retention: 'We keep enquiry details for 6 months after the enquiry is closed, unless the firm is engaged on the matter or the law requires us to keep them for longer. They are then deleted.',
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
        'Online enquiries can be made 24 hours a day, every day of the week. We usually reply within 3 to 5 hours.',
      ],
    },
    {
      heading: 'Translation',
      body: [
        'The website is written in English. If you choose another language from the language menu, the page is translated by Google Translate: the page text is sent to Google for translation and Google\'s own privacy policy applies. Nothing from Google is loaded unless you choose a language. Your choice is remembered in a cookie on this site until you switch back to English.',
        'Translations are automatic and may be inaccurate. The English text is the authoritative version.',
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

/**
 * Bar Council of India click-through notice, shown on a visitor's first visit (client decision, 23 Dec 2026).
 * Rule 36 of the Bar Council of India Rules restricts advocates from soliciting work or advertising.
 */
export const barCouncilNotice = {
  title: 'Disclaimer',
  paragraphs: [
    'The Bar Council of India does not permit advocates to solicit work or advertise. By clicking "I agree", you acknowledge that:',
  ],
  points: [
    'there has been no advertisement, personal communication, solicitation, invitation or inducement of any sort from the firm or its advocates to solicit work through this website;',
    'you wish to obtain information about the firm and its advocates of your own accord, for your own information and use;',
    'the information on this website is not legal advice, and using it does not create an advocate-client relationship;',
    'the firm is not liable for any action you take in reliance on material on this website.',
  ],
  agree: 'I agree',
  decline: 'Leave site',
};
