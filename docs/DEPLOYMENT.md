# Deployment

## Current production setup (Netlify + Render + MongoDB Atlas)

Site: https://khanbiswaslegalassociates.netlify.app. Netlify serves the prerendered site and proxies `/api/*` and
`/socket.io/*` to the Render API, so the browser only ever talks to one origin and the session cookie stays
first-party.

### 1. MongoDB Atlas (database)

1. Create a cluster (the free M0 tier is enough to start) in a region close to Render's region, e.g. Mumbai or Singapore.
2. **Database Access** → add a user with a long generated password and the role *readWrite* on the database
   `lawfirm` only (not Atlas admin).
3. **Network Access** → Render's free plan has no fixed outbound IP, so allow `0.0.0.0/0`. The database is then
   protected by the strong password and TLS only; move to a paid Render plan with static IPs to restrict this later.
4. **Connect → Drivers** → copy the `mongodb+srv://…` string, put the user and password in, and add the database
   name: `mongodb+srv://USER:PASSWORD@cluster0.xxxxx.mongodb.net/lawfirm?retryWrites=true&w=majority`.
   Atlas connections always use TLS.
5. Backups: M0 has no automatic backups. Run `mongodump` regularly to encrypted storage, or upgrade to a tier
   with continuous backup, and test a restore.

### 2. Render (API)

Use the Blueprint (`render.yaml`) or set the existing service to match it:

- **Root Directory: empty** (the repository root), **Build:** `npm ci --omit=dev`, **Start:** `npm start`,
  **Health check:** `/api/health`.
- Environment: everything in `render.yaml` plus **`MONGODB_URI`** (the Atlas string, entered in the dashboard,
  never committed).
- Free instances sleep after 15 minutes idle and take up to a minute to wake, longer than Netlify's proxy waits,
  so the first enquiry after a quiet spell can fail. Keep it awake with a free uptime monitor (e.g. UptimeRobot)
  requesting `https://khanbiswaslegalassociates.netlify.app/api/health` every 10 minutes, or use a paid instance.

### 3. Netlify (site)

`netlify.toml` already sets the production build, `VITE_SITE_URL` and the proxy rules. In the Netlify dashboard,
make sure **Build command** and **Publish directory** are not overridden (leave them to `netlify.toml`), and
remove any `VITE_SITE_URL` variable pointing at localhost. Pushing to `main` deploys production; pull requests
get noindex staging previews.

### 4. First admin account

From this computer, with the Atlas string (the password prompt is hidden):

```bash
MONGODB_URI='mongodb+srv://…/lawfirm?…' npm run admin:create -- --email khanbiswaslegal@gmail.com --name "Khan Biswas Legal" --role admin
```

Use a new password, not one that has been shared in chat or email. Never create the local test account in production.

### 5. After the first deploy

- Open `/api/health` on the site: it should return `{"ok":true,"data":{"status":"ok"}}`.
- Submit a test enquiry, sign in at `/admin`, see it arrive, mark it Spam.
- Google Search Console: add the property, submit `/sitemap.xml`, and request indexing of the home page.


Hosting providers and URLs are not hardcoded. Everything is configured through environment variables.

## Environments

| Build | Command | Indexing | Placeholders |
| --- | --- | --- | --- |
| Development | `npm run dev` | noindex | visible and marked |
| Staging | `npm run build:staging` | noindex everywhere; `robots.txt` disallows all | visible and marked; demo reviews shown with "Demo only" labels |
| Production | `npm run build:production` | indexable (admin is never indexed) | build **fails** while any remain |

Protect staging with HTTP basic auth or an IP allowlist at the host as well.

## Configuration

- **API**: see `server/.env.example`. Production requires `NODE_ENV=production`, `MONGODB_URI` (TLS, least-privilege user), `CLIENT_ORIGINS` (exact `https://` origins), `COOKIE_SECURE=true` and a correct `TRUST_PROXY`.
- **Client**: see `client/.env.example`. `VITE_SITE_URL` must be the canonical `https://` origin, and `VITE_API_BASE_URL` must be set when the API is on another origin. Every `VITE_` value is public.

## Layout A: one origin (simplest)

Build the client, then run the API with `SERVE_CLIENT_DIR=../client/dist`. The API serves:
- the prerendered pages, with `Cache-Control: no-cache` on HTML
- hashed assets, cached for a year as immutable
- the `/admin/*` shell, with `X-Robots-Tag: noindex`
- `404.html` for unknown paths, with a 404 status

## Layout B: static host plus API subdomain

- Deploy `client/dist` to a static host or CDN.
- Configure these rewrites:
  - `/admin/*` → `/admin/index.html` (status 200)
  - unknown paths → `/404.html` (status 404)
- Cache `/assets/*` immutably and HTML with `no-cache`.
- Add the security headers from the API's Helmet configuration (HSTS, frame-ancestors, CSP) at the host.
- Run the API at `api.<domain>` with `CLIENT_ORIGINS=https://www.<domain>`. Build the client with `VITE_API_BASE_URL=https://api.<domain>`.
- The proxy must support WebSockets for `/socket.io`.

## Both layouts

- Terminate TLS and enable HSTS at the edge.
- Health check: `GET /api/health` returns 200 when the database is reachable, otherwise 503.
- Logs are JSON on stdout (pino). Ship them to your log platform, and add error monitoring such as Sentry, scrubbing personal data.

## First admin account

Run once, from a trusted machine or a one-off job with the production environment:

```bash
npm run admin:create -- --email partner@<domain> --name "Full Name" --role admin
```

The password is read from a hidden prompt, or from `ADMIN_PASSWORD` for non-interactive jobs. Unset that variable afterwards. Create `staff` accounts the same way.

## Database

- Indexes are created by Mongoose on startup: enquiries by status, category and date, a unique reference, and session and audit indexes.
- Enable encrypted backups, for example Atlas continuous backup or `mongodump` to encrypted storage, and **test restores**.
- Retention is automatic: the API deletes enquiries closed or marked spam more than `RETENTION_DAYS` (180) days ago, with their notes, at startup and once a day, and records the count in the audit log. `npm run retention:purge` shows what would be deleted (`-- --confirm` deletes).

## Launch checklist

1. Every item in `docs/CONTENT-CHECKLIST.md` is resolved, and `npm run build:production` succeeds.
2. Run `node client/scripts/brand-assets.mjs` after the name is confirmed, and review `public/og-image.png`.
3. Validate structured data with Google's Rich Results Test and the Schema.org validator.
4. Submit the sitemap in Search Console and Bing Webmaster Tools.
5. Run Lighthouse on a mid-range phone profile and check Core Web Vitals.
6. Run `npm test` and `e2e-smoke.mjs` against staging, and check the CI scans are green.
7. Confirm staging remains noindex and access-protected.
