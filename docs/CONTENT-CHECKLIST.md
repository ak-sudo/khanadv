# Content verification checklist (client)

Updated 23 December 2026 from the client's confirmations. `npm run audit:content` prints the live list of
unverified content; the production build fails until it is empty. Preview builds show this checklist at
`/preview/verification/`.

## Confirmed

- [x] Firm name: **Khan Biswas Legal Associates**.
- [x] Salman Khan appears once.
- [x] There is no fourth advocate; the placeholder is removed.
- [x] Advocate qualifications confirmed and published. No enrolment numbers were supplied, so none are shown.
- [x] "Member: Supreme Court of India" verified by the client (evidence held by the firm) and published as supplied.
- [x] Tanveer Ahmed Khan's roles verified; he is still practising.
- [x] Office: Awadh House, 164 Joga Bai, Jamia Nagar, New Delhi 110025. Office hours 10:00 am to 10:00 pm.
      Online enquiries 24/7; replies usually within 3 to 5 hours. Phone +91 99117 35347; email and privacy
      contact khanbiswaslegal@gmail.com. Service area: District Courts, the High Court of Delhi and the Supreme Court.
- [x] Practice: all kinds of matters, with priority to matrimonial and customs.
- [x] Statistics: none to publish; the strip is removed.
- [x] Photographs and contact details: permission granted. Photos live in `client/public/gallery`.
- [x] Testimonials: demo reviews removed. Only genuine, consented feedback may be added (see below).
- [x] Website disclaimer approved; Bar Council of India click-through notice added (shown on the first visit).
- [x] Privacy notice approved (dated 23 December 2026).
- [x] Admin user: khanbiswaslegal@gmail.com (create on the production database; see README).
- [x] Domain and deployment: free hosting now; ownership transfers to the firm at delivery.

## Resolved on 23 Dec 2026 (nothing blocks the production build)

- [x] **Retention period:** 6 months after an enquiry is closed (privacy notice; `RETENTION_DAYS=180`).
- [x] **Hero image:** the firm had no licence for the UPES image, so it was removed. The hero now uses
      "Close-up of Lady Justice statue holding scales…" by DP Singh Bhullar (Wikimedia Commons, CC BY-SA 4.0),
      credited in the site footer. See `client/art-src/README.md`.
- [x] **Legal content drafts** (guides, FAQs, glossary) accepted by the firm; shown as reviewed by
      Khan Biswas Legal Associates on 23 December 2026. Name an individual advocate in
      `client/src/content/practiceAreas.js` (`FIRM_REVIEW`) if preferred.
- [x] **Homepage wording** approved.
- [x] **Official logo** applied everywhere; variants in `client/public/logo/` (`node client/scripts/logo-assets.mjs`).
- [x] **Other practice areas:** criminal, civil, consumer, property and tenancy, cheque bounce, writ petitions.

## Recommended (does not block the build)

- [ ] Mark which gallery photos are each advocate's portrait: set `"advocate"` in
      `client/public/gallery/description.json`, then run `node client/scripts/gallery.mjs`.
- [ ] Confirm the exact body behind "Legal Advisor, Dadasaheb Phalke Award" (the government award or a private
      awards event of a similar name), so the wording cannot be misread.
- [ ] Change the admin password that was shared in chat after first sign-in.

## Adding testimonials

Add entries to `client/src/content/testimonials.js` only from real clients, with written consent, without
details that identify the client or the case, and with the rating the client actually gave. The homepage
carousel appears automatically once there is at least one entry. Never add invented reviews or ratings.
