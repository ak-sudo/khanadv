# Content verification checklist (client)

The website must not publish invented or unverified professional information. Each item below is a `pending()` value in `client/src/content/` or a decision for the client. `npm run audit:content` prints the live list, and the production build fails until it is empty. Preview builds also show the list at `/preview/verification/`.

## Client confirmations (AGENTS.md §15)

- [ ] Official firm name and approved spelling. "Khan Biswas Legal" is a **working name** only. Check domain, trademark and naming rules.
- [ ] Whether Salman Khan appears once or in two distinct roles. The brief lists him twice with the same phone number.
- [ ] The fourth advocate's identity and approved profile, or confirmation that there are three advocates.
- [ ] Verified qualifications (exact degree titles) and Bar Council enrolment details for each advocate.
- [ ] The exact meaning of, and evidence for, "Member: Supreme Court of India". **This is not published**, because a court is not a membership body.
- [ ] Tanveer Ahmed Khan's roles: "Treasurer, Supreme Court Housing Society" and "Former Executive Member, SCBA". Confirm exact names, titles, dates and permission to display.
- [ ] Office address, service area and office hours, if they are to be published.
- [ ] Practice areas and the scope of work listed under each. Add "other practice areas" only if confirmed.
- [ ] Statistics. Show only documented figures, or remove the counter strip.
- [ ] Professional portraits approved by each advocate, plus written permission to publish each phone number and email. These are currently hidden in production.
- [ ] Testimonials: a legal decision under Bar Council of India rules. The default is to omit them; the "What you can expect" section is used instead.
- [ ] Approval of the privacy notice, retention period and privacy contact, and of the disclaimer wording.
- [ ] Whether a Bar Council of India entry disclaimer (click-through notice) is required.
- [ ] A licence for the hero Lady Justice photograph, which appears to be a stock image, ideally with a high-resolution original. The Indian flag in its background has been removed for legal reasons and must not be restored. See `client/art-src/README.md`.
- [ ] Authorised dashboard users and their roles.
- [ ] Domain name and ownership of the hosting accounts.

## Legal content review

- [ ] A qualified advocate reviews the matrimonial and family law page, and is named with a review date.
- [ ] A qualified advocate reviews the customs law page, and is named with a review date. Re-confirm the time limits and pre-deposit percentages, which change over time.
- [ ] A qualified advocate reviews the FAQs, and is named with a review date.
- [ ] A qualified advocate reviews the legal glossary definitions and the "At a glance" summaries, and is named with a review date.
- [ ] Homepage approach and process wording is approved.

## How to resolve an item

Replace the `pending('…')` value with the verified value, or remove the field or entry. For contact details, set `approved: true` only with written permission. For portraits, add `portrait: { src, avif, webp, width, height }` with optimised files in `client/public/`. Then run:

```bash
npm run audit:content
VITE_SITE_URL=https://www.<domain> npm run build:production
```
