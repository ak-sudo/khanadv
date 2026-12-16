# Legal practice website, enquiry API and staff dashboard

A prerendered React site for an advocate-led practice in India (priority areas: matrimonial and family law, customs law), an Express/MongoDB enquiry API, and a protected staff dashboard with real-time notifications.

> **Not ready to publish.** The firm name is a working name, and advocate details, statistics, practice scope and legal copy await client verification. The production build **refuses to run** until every item in [docs/CONTENT-CHECKLIST.md](docs/CONTENT-CHECKLIST.md) is resolved. Use staging builds (noindex, clearly marked) for client review.

## Stack

| Part | Technology |
| --- | --- |
| Public site | React 19, Vite 8, Tailwind CSS 4, React Router 8 (declarative), prerendered to static HTML |
| Staff dashboard | Same app, lazily loaded at `/admin`; TanStack Query; Socket.IO client; Framer Motion (toasts) |
| API | Node.js 22+, Express 5, Mongoose 9, Zod 4, Socket.IO 4, Argon2id, Helmet, express-rate-limit, pino |
| Database | MongoDB (local for development; TLS and a least-privilege user in production) |

```
shared/   enquiry vocabulary and limits used by client and server
server/   Express API, models, sockets, scripts (admin provisioning, dev seed, retention purge), tests
client/   React site + admin, content files, build/prerender/audit scripts, tests
docs/     security, deployment and content-verification documents
```

## Local setup

Requirements: Node.js 22.12+ (24 recommended, see `.nvmrc`) and MongoDB 7+ running locally.

```bash
npm install
cp server/.env.example server/.env        # defaults point at mongodb://127.0.0.1:27017/lawfirm_dev
npm run seed:dev                           # optional: 24 clearly synthetic enquiries (local DB only)
npm run admin:create -- --email you@example.com --name "Your Name" --role admin   # prompts for a password
npm run dev                                # API on :4000, site on http://localhost:5173
```

- Public site: http://localhost:5173
- Staff dashboard: http://localhost:5173/admin
- The Vite dev server proxies `/api` and `/socket.io` to the API, so cookies and sockets are same-origin.

### Single-process preview (closest to production)

```bash
npm run build:staging
SERVE_CLIENT_DIR=../client/dist CLIENT_ORIGINS=http://localhost:4000 npm start
# open http://localhost:4000 and http://localhost:4000/admin
```

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | API (watch mode) and Vite dev server together |
| `npm test` | Server integration tests (needs local MongoDB; uses `lawfirm_test`) and client tests |
| `npm run build:staging` | Prerendered, **noindex** build with placeholders and demo content visibly marked |
| `npm run preview` | Builds the staging site and serves it like production at http://localhost:4173 (API included) |
| `npm run preview:audit` | **Local only.** Builds an indexable, production-mode copy in `client/dist-audit` (localhost URLs, placeholders hidden) and serves it at http://localhost:4173 for Lighthouse and SEO checks. Never deploy it. |
| `npm run build:production` | Fails unless all content is verified; then builds and scans output for forbidden strings |
| `npm run audit:content` | Lists every unverified content item and contact detail awaiting approval |
| `npm run admin:create` | Create a staff/admin account, or `--reset-password` (revokes that account's sessions) |
| `npm run seed:dev` | Synthetic enquiries for local development only (refuses non-local databases) |
| `npm run retention:purge -w server` | Dry-run purge of closed/spam enquiries past `RETENTION_DAYS`; add `-- --confirm` to delete |
| `node client/scripts/e2e-smoke.mjs` | Browser test of the full enquiry → notification → admin workflow (see the file header) |
| `node client/scripts/qa-screenshots.mjs` | Full-page screenshots at several widths; reports console errors and overflow |
| `node client/scripts/brand-assets.mjs` | Regenerates the Open Graph image and touch icon (run after the name is confirmed) |
| `node client/scripts/hero-photo.mjs` | Prepares the hero Lady Justice photograph from `client/art-src/`: removes the Indian flag background (legally restricted), crops, desaturates and feathers it |
| `node client/scripts/login-photo.mjs` | Resizes and tones the Supreme Court of India photo (CC BY-SA 4.0, credited on the page) for the staff sign-in screen |

`e2e-smoke.mjs`, `qa-screenshots.mjs`, `brand-assets.mjs`, `hero-photo.mjs` and `login-photo.mjs` use `playwright-core` with the locally installed Google Chrome.

## How the pieces fit

- **Content** lives in `client/src/content/*.js`, separate from layout. Unconfirmed facts are wrapped in `pending()`. They render as marked placeholders in previews, are hidden in production, and block the production build.
- **Prerendering**: `client/scripts/build.mjs` builds the client and an SSR bundle, renders every route in `client/src/routes.jsx` to static HTML with its metadata and JSON-LD, and writes `sitemap.xml`, `robots.txt`, `404.html` and the admin shell.
- **Enquiries**: the form posts to `POST /api/enquiries`. The server validates with Zod, stores the enquiry in MongoDB and only then emits `enquiry:new` to authenticated staff sockets. The dashboard always reads from the API, and polls every 60 seconds as a fallback, so a missed socket event never loses an enquiry.
- **Admin auth**: Argon2id password hashes and server-side sessions in MongoDB, with only a hash of the token stored. The session cookie is HTTP-only, SameSite=Strict and Secure in production. CSRF uses a synchroniser token, and roles are `admin` and `staff`.

## API

| Method & path | Access | Purpose |
| --- | --- | --- |
| `GET /api/health` | public | `{ status: "ok" }` or 503 |
| `POST /api/enquiries` | public, rate-limited | Create an enquiry; always returns the same generic message |
| `POST /api/auth/login` | public, rate-limited, lockout | Start a session (rotates any existing one) |
| `POST /api/auth/logout` | session + CSRF | End the session and disconnect its sockets |
| `GET /api/auth/me` | session | Current user and CSRF token (401 when signed out) |
| `GET /api/auth/session` | public | Same as `/me`, but 200 with `user: null` when signed out |
| `GET /api/admin/stats` | staff, admin | Counts by status/category, last 7 days |
| `GET /api/admin/enquiries` | staff, admin | `status`, `category`, `q` (name or `ENQ-` reference), `page`, `pageSize` (≤ 50) |
| `GET /api/admin/enquiries/:id` | staff, admin | Enquiry, internal notes, activity (the view is audited) |
| `PATCH /api/admin/enquiries/:id` | staff, admin + CSRF | `{ status }` only |
| `POST /api/admin/enquiries/:id/notes` | staff, admin + CSRF | `{ body }` |
| `GET /api/admin/audit-logs` | admin | Paginated audit trail |

Responses are `{ ok: true, data }` or `{ ok: false, error: { code, message, fields?, requestId } }`.

## SEO and AEO

AEO here means answer-engine optimisation: making content easy for search snippets and AI assistants to quote accurately.

- **Crawlable pages.** Every public page is prerendered HTML, so its content, metadata and JSON-LD are present without JavaScript. Each page has one H1, a unique title of 65 characters or fewer, and a description of 70 to 170 characters.
- **Head tags.** Each page carries a canonical URL, `hreflang` set to `en-IN`, Open Graph and Twitter tags, and a web app manifest.
- **Structured data, by page type:**
  - Homepage: `LegalService` (with its practice-area services and advocates) and `WebSite`.
  - Practice guides: `WebPage`, `Service` and `BreadcrumbList`.
  - `/faqs/`: `FAQPage`.
  - `/glossary/`: `DefinedTermSet`.
  - Profiles: `Person`.
  - No ratings, reviews or unverified facts appear in any of it.
- **Answer-friendly content.** Practice guides open with an "At a glance" summary and use question-style headings. The glossary gives one-sentence definitions with their statutory source, each linkable at `/glossary/#term`.
- **Indexing rules.** Production builds allow full-length snippets (`max-snippet:-1`) and list every indexable page in `sitemap.xml`. Development and staging builds are `noindex`, and their `robots.txt` blocks crawlers, so a Lighthouse SEO score on a preview build is expected to flag "blocked from indexing".
- **Automated checks.** `npm test -w client` checks all of the above on the built output.
- **Measuring with Lighthouse.** Do not audit `npm run dev`: the development server serves unbundled code and is deliberately noindex, so performance and SEO scores there are meaningless. Run `npm run preview:audit` and audit http://localhost:4173. On 17 Dec 2026, Lighthouse 13 (mobile) scored 100 in Performance, Accessibility, Best Practices, SEO and Agentic Browsing on the homepage and the customs guide. `npm run preview` gives the same result, except SEO, which flags the intentional noindex.
- **Not yet possible.** Local SEO needs the office address, phone and service area. They are pending client confirmation, so they are left out of structured data until confirmed. Never add a city to titles or pages before then.

## Further documentation

- [docs/SECURITY.md](docs/SECURITY.md): controls, tested threats, known limitations, incident steps
- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md): environments, provisioning, hosting layouts, backups, launch steps
- [docs/CONTENT-CHECKLIST.md](docs/CONTENT-CHECKLIST.md): everything the client must confirm before launch
- [AGENTS.md](AGENTS.md): the project brief and rules
