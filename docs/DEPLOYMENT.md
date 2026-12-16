# Deployment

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
- Schedule `npm run retention:purge -w server -- --confirm` once the retention period is agreed.

## Launch checklist

1. Every item in `docs/CONTENT-CHECKLIST.md` is resolved, and `npm run build:production` succeeds.
2. Run `node client/scripts/brand-assets.mjs` after the name is confirmed, and review `public/og-image.png`.
3. Validate structured data with Google's Rich Results Test and the Schema.org validator.
4. Submit the sitemap in Search Console and Bing Webmaster Tools.
5. Run Lighthouse on a mid-range phone profile and check Core Web Vitals.
6. Run `npm test` and `e2e-smoke.mjs` against staging, and check the CI scans are green.
7. Confirm staging remains noindex and access-protected.
