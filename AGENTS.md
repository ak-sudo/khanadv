# AGENTS.md --- Premium Indian Law Firm Website

> **Project purpose:** Build a fast, premium, trustworthy website for a
> four-advocate legal practice in India, with a strong focus on
> matrimonial/family matters and customs law, while clearly presenting
> other verified practice areas.
>
> **Important launch rule:** All sample content, figures, testimonials,
> rankings, memberships, and case counts are placeholders. They must be
> replaced with client-approved, fact-checked information or removed
> before production. Never publish invented credentials, client reviews,
> case outcomes, rankings, "India's best" claims, or "most cases
> handled" claims.

------------------------------------------------------------------------

## 1. Role of the coding agent

Act as a senior product engineer, UX designer, technical SEO/AEO
specialist, and application-security engineer.

Your job is to deliver a production-minded legal-services website that
is:

-   Premium, restrained, editorial, and highly polished --- not a
    generic dashboard, template, or "AI-generated box" layout.
-   Mobile-first, responsive, accessible, and fast on real devices and
    slower networks.
-   Search-engine crawlable and structured for accurate discovery by
    answer engines and AI assistants.
-   Secure by default, with validated server-side data flows and
    protected admin access.
-   Honest and compliant: never manufacture authority, professional
    status, endorsements, client outcomes, or social proof.

Do not sacrifice accessibility, truthful content, or security for visual
effects, animations, rankings, or conversion rate.

## 2. Proposed technology stack

Use the requested JavaScript stack:

### Frontend

-   React with Vite.
-   JavaScript (ES modules); use JSDoc and clear module boundaries.
-   Tailwind CSS for design tokens and utility styling.
-   Framer Motion for restrained transitions and scroll interactions,
    only where it does not harm performance or accessibility.
-   React Router for client-side navigation where needed.
-   TanStack Query or a similarly lightweight data-fetching layer for
    admin data.
-   Native HTML semantics and accessible components; avoid adding a
    large UI kit unless there is a clear need.

### Backend

-   Node.js with Express.
-   MongoDB with Mongoose.
-   Socket.IO for real-time admin notifications, with authenticated and
    authorized socket connections.
-   Zod, Joi, or express-validator for request validation. Pick one
    approach and use it consistently.
-   Helmet, CORS allowlists, rate limiting, secure cookie/session
    handling, and centralized error handling.

### Deployment assumptions

-   Frontend and API may be deployed separately. Configure explicit
    production origins and environment variables.
-   Use HTTPS everywhere.
-   Store secrets only in deployment environment variables or a secrets
    manager.
-   Never commit `.env`, database credentials, JWT secrets, SMTP/API
    keys, or production data.
-   Include `.env.example` containing variable names and safe dummy
    values only.
-   Add health checks, structured logs, error monitoring, database
    backups, and a documented deployment procedure.

Do not hardcode hosting providers or production URLs. Keep configuration
environment-driven.

## 3. Brand direction and naming

The visual identity should communicate discretion, credibility, clarity,
and senior professional service.

### Suggested firm names (working names only)

Choose a name only after the client confirms the legal entity/firm name
and checks domain, trademark, and professional naming requirements.

1.  **Khan Biswas Legal** --- direct and partner-led.
2.  **KBK Legal Chambers** --- concise, institutional, and suitable if
    all named partners approve the initials.
3.  **Northbridge Legal Chambers** --- contemporary, neutral, and
    scalable.
4.  **Veritas Legal Chambers** --- traditional, but verify availability
    and distinctiveness.
5.  **Crown & Counsel** --- premium positioning; check for conflicts and
    appropriateness.
6.  **The Counsel Collective** --- modern, collaborative positioning.
7.  **Apex Juris Chambers** --- formal, but avoid implying a ranking or
    official status.

Do not imply that a proposed name is registered, approved, or available
until checked.

### Suggested palette

Use a restrained palette, not the stereotypical bright-blue legal
template:

-   Deep midnight navy: `#101B2A`
-   Warm ivory: `#F5F1E8`
-   Muted antique gold: `#B69A62`
-   Charcoal text: `#242A31`
-   Soft stone: `#D8D2C7`
-   White: `#FFFFFF`

Use gold as a small accent, not as a dominant gradient. Maintain WCAG AA
contrast for text and controls. Define colors, typography, spacing,
radii, shadows, and motion as design tokens.

### Typography

Use one expressive display serif for major headlines and a highly
legible sans-serif for body text and interface elements. Prefer locally
hosted, optimized WOFF2 fonts where licensing permits. Provide system
fallbacks and avoid layout shifts.

## 4. Information architecture and page sections

Build a single high-conversion homepage first, with the ability to
expand into individual practice-area and advocate profile pages.

### Section 1 --- Hero

Goals: - Explain who the firm serves and its principal practice areas
immediately. - Establish trust without exaggerated claims. - Provide a
primary CTA that scrolls to the contact form. - Provide a secondary CTA
such as "Explore practice areas" or "Meet the advocates".

Possible headline direction: \> Clear legal guidance. Focused
representation.

Supporting copy should mention matrimonial/family law and customs
matters as priority areas, but only describe services the advocates
actually undertake.

Hero requirements: - Strong editorial composition, generous whitespace,
excellent typography, and a considered visual focal point. - Avoid
generic gavels, courthouse columns, scales-of-justice clip art, stock
handshake imagery, and fake luxury visuals. - Use a subtle background
texture, architectural detail, abstract linework, or a client-approved
authentic photograph. - CTA buttons must be keyboard accessible and
visibly focused. - On mobile, show the headline and CTA without
requiring a long animation or large image download.

### Section 2 --- About the firm

Include: - A concise introduction to the practice and its approach. -
Clear priority practice areas: matrimonial/family law and customs law. -
Other practice areas only after the client confirms the firm's actual
services and relevant experience. - A short explanation of how a
prospective client can make an enquiry and what happens next.

#### Statistics and counters

Counters may be used only for verified, documented figures. Examples of
fields that may be shown after verification: - Years of collective
professional experience. - Matters handled or represented. - Practice
areas served. - Courts/tribunals where the advocates are entitled and
actually appear.

Until verified, show no numerical claims. During development, use
conspicuously marked placeholders such as `XX` or omit the counter strip
entirely. Do not animate dummy numbers in a way that could be mistaken
for real firm statistics.

### Section 3 --- Practice areas

Create clear cards or editorial links for: 1. Matrimonial and family
matters. 2. Customs law. 3. Other client-confirmed practice areas.

Each practice area should have: - A plain-language overview. - Examples
of the kinds of issues the firm may assist with, only if confirmed by
the client. - A clear enquiry CTA. - A dedicated, indexable page when
there is enough original, useful content.

Do not promise outcomes, timelines, bail, acquittals, favourable orders,
or guaranteed success.

### Section 4 --- Advocates / team

Create four consistent profile presentations. Do not invent missing
qualifications, roles, memberships, years of experience, bar enrolment
numbers, court appearances, or practice specialisms.

#### Advocate 1 --- Salman Khan

-   Phone: `9911735347`
-   Email supplied: `Advsalman97@gmail.com`
-   Qualification supplied in one entry: `B.A. + LL.B.`
-   Membership supplied: `Supreme Court of India` --- **must be
    clarified and verified**. The Supreme Court is a court, not
    automatically a professional membership body. Do not publish this
    wording as a membership claim.
-   The client supplied Salman Khan twice. Treat these as one person
    unless the client confirms otherwise.

#### Advocate 2 --- Keshav Biswas

-   Phone: `8076014848`
-   Email: `advocatekeshavbiswas@gmail.com`
-   Qualification: `B.A. + LL.B.`
-   Membership supplied: `Supreme Court of India` --- **clarify the
    exact professional association, enrolment, or status intended before
    publication**.

#### Advocate 3 --- Tanveer Ahmed Khan

-   Phone: `9811336799`
-   Email: `Tanveerkhanscba@gmail.com`
-   Qualification: not supplied.
-   Roles supplied:
    -   Treasurer, Supreme Court Housing Society.
    -   Former Executive Member, SCBA.
-   Verify exact organization names, role titles, dates, and permission
    to display them before launch.

#### Advocate 4 --- To be confirmed

The brief says the firm has the lead advocate plus three colleagues, but
only three distinct people are named. Do not invent a fourth advocate.
Ask the client for the fourth person's approved name, contact details,
qualifications, enrolment details, and profile.

#### Team implementation rules

-   Display only contact information the advocate has explicitly
    approved for public display.
-   Use a professional portrait supplied and approved by each advocate.
    Do not generate synthetic portraits that could be mistaken for real
    people.
-   Add a profile page only when there is sufficient verified
    information.
-   Provide accessible `tel:` and `mailto:` links.
-   Do not claim an advocate is a "Supreme Court lawyer", "Supreme Court
    member", or similar unless the precise claim is accurate and
    substantiated.

### Section 5 --- Testimonials / reviews

**Production default: do not publish fabricated reviews.**

The brief requests demo reviews. They may exist only in local
development or a clearly labelled staging preview, and must never be
indexed or exposed as genuine testimonials.

For production: - Use only authentic, voluntary, documented feedback
where publication is permitted under applicable professional rules. -
Obtain explicit written consent and avoid revealing client identity,
case details, legal strategy, or sensitive personal information. - Do
not create star ratings, review counts, initials, photographs, or named
quotations that imply real clients if they are not real. - If
professional conduct rules do not permit the proposed testimonials or
solicitation, remove the section and use a neutral "Our approach" or
"What to expect" section instead.

If a carousel is approved: - Provide previous/next buttons and keyboard
operation. - Respect `prefers-reduced-motion`. - Do not autoplay by
default. - Ensure screen readers announce slide changes appropriately. -
Avoid motion that makes the text difficult to read.

### Section 6 --- Contact / enquiry form

The primary hero CTA must scroll to this section. The form should
collect only information necessary for an initial enquiry.

Suggested fields: - Full name. - Phone number. - Email (optional if
phone is supplied). - Matter category (Matrimonial / Customs / Other /
Not sure). - City/state. - Short description. - Preferred contact
method. - Consent checkbox acknowledging the privacy notice and that
submitting the form does not create an advocate-client relationship.

Do not request Aadhaar, PAN, passport scans, full case files, financial
records, or other sensitive documents in the public enquiry form.
Provide a safer, separately assessed channel if document intake is later
required.

Form behavior: 1. Validate on the client for usability. 2. Revalidate
and sanitize on the server. 3. Apply rate limits and bot protection. 4.
Store the enquiry in MongoDB with a server-generated ID and timestamp.
5. Return a generic success message without exposing internal IDs or
database details. 6. Notify authorized admins in real time using
Socket.IO. 7. Provide a non-socket fallback: the admin dashboard must
fetch persisted enquiries through the API, so missed socket events do
not lose requests. 8. Do not send enquiry details to analytics,
advertising pixels, or public logs. 9. Show a clear privacy notice and
retention policy. 10. Avoid claiming that the firm has accepted the
matter or that legal advice has been given merely because a form was
submitted.

## 5. Admin dashboard

Create a separate protected route, e.g. `/admin`.

Required capabilities: - Secure login. - List and view enquiries. -
Filter by status and matter category. - Search by name or enquiry
reference. - Status workflow: New, Contacted, In Review, Closed, Spam. -
Internal notes, with access restricted to authorized staff. - Real-time
notification for new enquiries. - Pagination and server-side
filtering. - Logout and session expiry. - Audit trail for status changes
and administrative actions.

Security requirements: - Never rely on hiding the admin route in React
as access control. - Every admin API endpoint and Socket.IO event must
verify the authenticated user and role. - Use least-privilege roles
(e.g. Admin, Staff) if multiple dashboard users are needed. - Do not
create a public admin-registration endpoint. - Provision the first admin
through a secure one-time setup or deployment process. - Store password
hashes using Argon2id or bcrypt with an appropriate work factor; never
store plaintext passwords. - Prefer secure, HTTP-only, same-site cookies
for browser sessions. If using cookie authentication, implement CSRF
protection for state-changing requests. - Rotate session identifiers
after login and privilege changes. - Rate-limit login attempts and use
generic authentication errors. - Consider MFA for admin accounts. -
Record security-relevant events without logging passwords, session
tokens, or full enquiry contents.

## 6. Backend architecture and API contract

Use a modular structure, for example:

``` text
server/
  src/
    config/
    middleware/
      auth.js
      csrf.js
      errorHandler.js
      rateLimit.js
      validate.js
    models/
      Admin.js
      Enquiry.js
      AuditLog.js
    routes/
      auth.routes.js
      enquiry.routes.js
      admin.routes.js
    controllers/
    services/
    sockets/
    utils/
    app.js
    server.js
```

Example public endpoints: - `POST /api/enquiries` --- create enquiry. -
`GET /api/health` --- health status, with no secrets or infrastructure
detail.

Example protected endpoints: - `POST /api/auth/login` -
`POST /api/auth/logout` - `GET /api/auth/me` -
`GET /api/admin/enquiries` - `GET /api/admin/enquiries/:id` -
`PATCH /api/admin/enquiries/:id` - `GET /api/admin/audit-logs` ---
restricted to authorized administrators.

API rules: - Use consistent JSON response shapes and appropriate HTTP
status codes. - Validate ObjectId parameters before database queries. -
Use allowlisted update fields; never pass raw request bodies into
Mongoose updates. - Set request body size limits. - Use parameterized
database operations and avoid unsafe query construction. - Do not expose
stack traces, internal paths, database errors, or secrets to clients. -
Configure CORS with exact trusted origins; never use wildcard origins
with credentials. - Add request IDs for tracing. - Use centralized error
handling. - Do not treat Socket.IO as the database: MongoDB is the
source of truth.

### Suggested Enquiry schema

``` js
{
  name: { type: String, required: true, trim: true, maxlength: 100 },
  phone: { type: String, required: true, trim: true, maxlength: 20 },
  email: { type: String, trim: true, lowercase: true, maxlength: 254 },
  category: {
    type: String,
    enum: ["matrimonial", "customs", "other", "unsure"],
    required: true
  },
  location: { type: String, trim: true, maxlength: 120 },
  message: { type: String, required: true, trim: true, maxlength: 3000 },
  preferredContact: { type: String, enum: ["phone", "email"], default: "phone" },
  consentAt: { type: Date, required: true },
  status: {
    type: String,
    enum: ["new", "contacted", "in_review", "closed", "spam"],
    default: "new"
  },
  internalNotes: [{ body: String, authorId: ObjectId, createdAt: Date }],
  createdAt: { type: Date, default: Date.now },
  updatedAt: Date
}
```

Treat this as a starting point, not a substitute for a privacy/legal
review. Consider separating internal notes into their own collection
with strict access controls. Add a retention/deletion policy and avoid
collecting unnecessary personal data.

## 7. Security architecture --- mandatory checklist

### Authentication and authorization

-   Hash passwords with Argon2id or bcrypt.
-   Use secure, HTTP-only, same-site cookies and CSRF protection where
    applicable.
-   Enforce authorization on every protected route and socket event.
-   Apply role-based access control and least privilege.
-   Add login throttling, session expiry, logout invalidation, and
    optional MFA.
-   Never expose secrets or privileged tokens in frontend bundles.

### Input and database security

-   Validate every request on the server using schemas.
-   Normalize and length-limit user input.
-   Escape output at rendering boundaries; do not render user content as
    raw HTML.
-   Prevent NoSQL injection; never accept client-provided MongoDB
    operators or raw filters.
-   Use Mongoose schema validation and safe allowlisted updates.
-   Use a database account with only the permissions the application
    needs.
-   Require TLS for database connections and restrict network access.
-   Keep backups encrypted and test restoration.

### Web application protection

-   Use Helmet and a restrictive Content Security Policy.
-   Configure exact CORS origins.
-   Use CSRF protection for cookie-authenticated state-changing
    requests.
-   Rate-limit public form submissions, login, and sensitive endpoints.
-   Add bot protection that does not create unnecessary barriers for
    legitimate users.
-   Set secure cookie flags in production.
-   Enforce HTTPS and HSTS at the deployment layer.
-   Limit upload types and sizes if uploads are introduced; scan files
    and store them outside the web root.
-   Do not add file uploads to the first release unless there is a
    clear, secure requirement.

### Privacy and incident readiness

-   Publish a clear privacy notice explaining purpose, access,
    retention, and contact for privacy requests.
-   Collect the minimum information needed.
-   Restrict enquiry visibility to authorized staff.
-   Define retention and deletion periods with the client.
-   Avoid logging personal enquiry content.
-   Prepare an incident-response procedure and a process to revoke
    sessions and rotate secrets.
-   Review applicable Indian privacy and data-protection requirements
    before launch.

### Security testing

-   Test authorization failures, IDOR, CSRF, XSS, NoSQL injection, brute
    force, spam, malformed payloads, and rate-limit behavior.
-   Test that one admin cannot access another tenant's data if
    multi-tenant support is ever introduced.
-   Run dependency and secret scans in CI.
-   Keep dependencies updated and pin versions with a lockfile.
-   Do not claim the website is "100% secure"; document controls and
    known limitations.

## 8. SEO, local SEO, AEO, and AI discoverability

The goal is to make the site understandable, crawlable, and useful ---
not to promise a number-one ranking or guaranteed AI recommendations. No
developer can guarantee that Google, Bing, ChatGPT, or other agents will
rank or recommend a firm.

### Technical SEO

-   Use server-side rendering or prerendering for public pages if needed
    so meaningful content is available to crawlers without client-side
    execution.
-   Use descriptive, stable URLs,
    e.g. `/practice-areas/matrimonial-law/` and
    `/practice-areas/customs-law/`.
-   Give every indexable page a unique title, meta description,
    canonical URL, and one clear H1.
-   Use semantic HTML landmarks and a logical heading hierarchy.
-   Generate XML sitemap and robots.txt.
-   Add canonical tags and redirect rules for duplicate URLs.
-   Use Open Graph metadata and appropriate social preview images.
-   Optimize image dimensions, formats, compression, and alt text.
-   Avoid thin, duplicated, doorway, or keyword-stuffed pages.
-   Ensure mobile usability, HTTPS, and Core Web Vitals.
-   Add breadcrumbs where useful.
-   Keep staging and demo sites noindex and password-protected where
    possible.

### Content strategy

Create genuinely useful, original pages for the firm's real services,
subject to advocate review: - Matrimonial/family law: explain relevant
processes and common questions in plain language. - Customs law: explain
the types of customs matters the firm actually handles. - Advocate
profiles: verified qualifications, enrolment details where appropriate,
professional roles, and approved biographies. - Contact/location:
accurate office address, hours, contact details, and service area only
if confirmed. - FAQs: answer real client questions carefully, with dates
and links to authoritative sources where appropriate.

Do not mass-generate near-identical city pages or publish generic legal
articles with no professional review. Every legal-information page must
be reviewed by a qualified advocate and include a last-reviewed date.

### Structured data

Use only schema types and properties that accurately describe the page
and comply with search engine guidelines. Possible types include: -
`LegalService` or an appropriate `LocalBusiness` subtype where
eligible. - `Organization`. - `Person` for individual advocate profiles,
with accurate `worksFor` relationships where appropriate. -
`BreadcrumbList`. - `WebSite`.

Do not invent aggregate ratings, review snippets, case counts, awards,
affiliations, or legal credentials in structured data. Structured data
must match visible page content. Validate with current structured-data
testing tools before launch.

### AEO and AI agent readability

-   Write direct, factual answers to common legal questions.
-   Use descriptive headings, concise definitions, lists, and clearly
    attributed sources.
-   Identify the firm and each advocate consistently across the website.
-   Provide author/reviewer attribution and review dates on legal
    explainers.
-   Cite primary legislation, official government portals, court
    judgments, and other authoritative sources where relevant.
-   Keep contact and practice-area information consistent across the
    site and legitimate external profiles.
-   Do not create fake third-party mentions, fake citations, fake
    directories, or fabricated "best firm" awards.
-   Do not use hidden text, cloaking, keyword stuffing, or misleading
    AI-specific content.
-   Do not add `llms.txt` or similar files as a substitute for useful,
    crawlable pages; treat them as optional experiments only.

### Local SEO

-   Publish the office address and service area only after client
    confirmation.
-   Create or claim a business profile only if eligible and consistent
    with the actual practice.
-   Keep name, address, phone, and office hours consistent on approved
    profiles.
-   Do not create fake offices or virtual locations.
-   Do not ask clients to post reviews in a way that breaches applicable
    professional conduct rules.

## 9. Legal-professional integrity and advertising safeguards

This is a legal-services website in India. Before launch, the client
must obtain a review from the responsible advocate against current Bar
Council of India rules, applicable state bar rules, court rules, and any
relevant professional guidance.

The website must not: - Claim "India's best", "No. 1", "top lawyer",
"most successful", or "most cases handled" without a lawful, verifiable
basis --- and omit such comparative claims where professional rules
prohibit them. - Promise results, guaranteed wins, guaranteed bail,
guaranteed relief, or a particular outcome. - Use fabricated client
reviews, endorsements, case studies, success rates, awards, rankings, or
statistics. - Suggest that a court, government department, bar
association, or professional body endorses the firm. - Use official
government, court, Supreme Court, or bar-association logos/seals in a
way that implies affiliation or authorization. - Publish client names,
case details, photographs, orders, or testimonials without checking
confidentiality, consent, and applicable rules. - Misstate
qualifications, enrolment, memberships, offices, designations, or court
appearances. - Use aggressive solicitation, misleading urgency, or
manipulative claims.

### Logos and institutional marks

Do not download and reuse the Supreme Court of India emblem, court
insignia, government department marks, or bar association logos merely
for decoration. Use an original firm wordmark and custom abstract legal
motif. Use third-party marks only where the client has confirmed
permission and the use is lawful and non-misleading.

### Disclaimers

Have the client's lawyer approve the final disclaimer. A possible
starting point (not legal advice and not a substitute for review):

> The information on this website is provided for general informational
> purposes only and does not constitute legal advice. Viewing this
> website or submitting an enquiry does not create an advocate-client
> relationship. Do not send confidential or time-sensitive information
> until the firm has confirmed that it can act for you. Outcomes depend
> on the facts and applicable law; no result is guaranteed.

Do not use a disclaimer to excuse otherwise misleading claims or
prohibited advertising.

## 10. Premium UX and motion rules

Design language: - Think premium editorial technology brand:
typography-led, calm, precise, spacious, and intentional. - Use
asymmetrical layouts, strong grids, layered typography, subtle borders,
and selective imagery. - Avoid repeated rounded cards for every section,
excessive glassmorphism, neon gradients, giant pill buttons, random
floating blobs, and overused scales-of-justice imagery. - Use a
consistent spacing system and a small number of component patterns. -
Make the page feel designed, not assembled from generic blocks.

Motion: - Use motion to clarify hierarchy and transitions, not as
decoration everywhere. - Keep entrance animations short and subtle. -
Avoid scroll-jacking, parallax that harms readability, cursor gimmicks,
and animation on every element. - Respect `prefers-reduced-motion`. -
Ensure all essential content is visible if JavaScript or animation
fails. - Do not delay CTA interaction while an animation runs.

Responsive behavior: - Test at narrow mobile, common Android/iPhone
sizes, tablet, laptop, and wide desktop. - Use fluid typography with
sensible min/max limits. - Ensure tap targets are comfortably sized. -
Avoid horizontal overflow. - Keep the contact CTA accessible on mobile
without obscuring content.

Accessibility: - Target WCAG 2.2 AA. - Keyboard access for navigation,
forms, carousel, and admin dashboard. - Visible focus states. - Correct
labels, error messages, and accessible status announcements. -
Sufficient contrast. - Meaningful alt text; decorative images should
have empty alt text. - Do not communicate status by color alone.

## 11. Performance requirements

Set measurable budgets and verify them with Lighthouse and real-device
testing: - Aim for strong Core Web Vitals, especially LCP, INP, and
CLS. - Keep the initial JavaScript bundle small; lazy-load
below-the-fold sections and admin-only code. - Use responsive AVIF/WebP
images with explicit dimensions. - Preload only genuinely critical
fonts/assets. - Avoid autoplay video and large hero media unless
optimized and justified. - Minimize third-party scripts. - Avoid
unnecessary animation libraries or duplicate dependencies. - Cache
static assets with immutable hashed filenames. - Use compression and
HTTP caching. - Optimize MongoDB indexes for admin enquiry queries. -
Paginate admin lists; never load every enquiry at once. - Measure on a
mid-range mobile device and throttled network, not only a developer
laptop.

## 12. Content and data policy

Use a single source of truth for firm details and advocate profiles.
Keep content separate from layout where practical.

Development placeholders must be visibly marked and must not
accidentally reach production. Add a production build check or content
audit that fails if strings such as the following remain: -
`Lorem ipsum` - `Demo review` - `Sample testimonial` - `XX cases` -
`India's best` - `No. 1` - `Most cases handled` - `TODO: verify`

Do not seed production with fabricated testimonials or statistics. Seed
only synthetic admin/enquiry data in local development, and make sure it
cannot be confused with real client data.

## 13. Testing and quality gates

Before calling the work complete, verify:

### Functional

-   Every CTA reaches the intended section or page.
-   Contact form validates and persists correctly.
-   Admin receives real-time notification.
-   Refreshing the dashboard still shows persisted enquiries.
-   Unauthorized users cannot access admin APIs or socket rooms.
-   Filters, pagination, status updates, and logout work.
-   Duplicate submissions and spam are handled safely.

### Visual and responsive

-   Check mobile, tablet, desktop, and wide layouts.
-   Check typography, spacing, image crops, contrast, and focus states.
-   Check reduced-motion mode.
-   Check empty, loading, error, and success states.

### SEO and AEO

-   Inspect rendered HTML as a crawler would.
-   Validate sitemap, robots.txt, canonical URLs, metadata, and
    structured data.
-   Confirm staging is not indexed.
-   Confirm no placeholder content or fake claims are public.
-   Check internal links and page performance.
-   Ensure legal content has named reviewer approval and review dates.

### Security

-   Run automated dependency and secret scans.
-   Test auth, authorization, CSRF, XSS, NoSQL injection, rate limits,
    and socket authorization.
-   Confirm production secrets are not present in the client bundle or
    repository.
-   Confirm logs do not leak personal data.
-   Test backup and restore procedures.

### Documentation

Deliver: - `README.md` with setup and run instructions. - `.env.example`
with safe placeholders. - Database setup and seed instructions for local
development only. - Admin provisioning instructions. - Deployment
instructions. - Security notes and known limitations. - Content
verification checklist for the client.

## 14. Suggested implementation sequence

1.  Confirm the firm's approved name, actual fourth advocate, office
    location, practice areas, and exact professional credentials.
2.  Confirm what content can lawfully be published and obtain advocate
    approval.
3.  Establish design tokens, typography, responsive shell, and homepage
    wireframe.
4.  Build public sections and practice-area/profile page templates.
5.  Build the enquiry API, validation, MongoDB model, and privacy
    controls.
6.  Build admin authentication, authorization, dashboard, and audit
    logging.
7.  Add authenticated Socket.IO notifications with database-backed
    fallback.
8.  Implement technical SEO, structured data, sitemap, and AEO-friendly
    content.
9.  Optimize assets, motion, accessibility, and performance.
10. Run security, legal-content, responsive, and SEO quality gates.
11. Deploy staging for client review; only publish after all placeholder
    and verification checks pass.

## 15. Client confirmations required before production

The agent must keep a visible checklist and must not silently invent
answers:

-   [ ] Official firm name and approved brand spelling.
-   [ ] Confirmation whether Salman Khan appears once or in two distinct
    roles (brief currently duplicates the same person and phone).
-   [ ] Fourth advocate's identity and approved profile.
-   [ ] Verified qualifications and enrolment details for each advocate.
-   [ ] Exact meaning and evidence for "Member: Supreme Court of India".
-   [ ] Verification of Tanveer Ahmed Khan's listed organizational roles
    and dates.
-   [ ] Actual office address, service area, and office hours, if to be
    published.
-   [ ] Confirmed practice areas and services.
-   [ ] Verified, supportable firm statistics, if any.
-   [ ] Approved photographs and permission to publish contact details.
-   [ ] Legal approval of testimonials/reviews or decision to omit them.
-   [ ] Approved privacy notice, retention period, and website
    disclaimer.
-   [ ] Authorized admin users and secure account provisioning.
-   [ ] Domain name and deployment ownership.

------------------------------------------------------------------------

## Final instruction to the coding agent

Build a beautiful, high-performance, accessible, secure legal-firm
website using React, Express, MongoDB, and modern JavaScript tooling.
Treat matrimonial/family law and customs law as the primary content
priorities. Deliver the premium visual quality through typography,
composition, spacing, restraint, and purposeful motion --- not generic
cards or visual gimmicks.

Most importantly: **truthful professional information is a launch
requirement.** Never fabricate reviews, case counts, qualifications,
memberships, rankings, "best in India" claims, institutional
endorsements, or legal outcomes. Use placeholders only in local
development, clearly mark them, and block them from production builds.
SEO and AEO work must improve clarity and discoverability without
promising rankings or manipulating users or search systems.
