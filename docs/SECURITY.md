# Security notes

This document lists the controls in place, how they were tested and the known limitations. It does not claim the system is "100% secure".

## Controls

**Authentication and sessions**
- Passwords are hashed with Argon2id (19 MiB, t=2, p=1). Hashes are upgraded automatically on login if the parameters change.
- Sign-in errors are generic. Unknown accounts still run a dummy hash verification so timing does not reveal valid emails.
- Each account locks after `LOGIN_LOCKOUT_THRESHOLD` failed attempts for `LOGIN_LOCKOUT_MINUTES`. Per-IP limits apply to failed sign-ins (`LOGIN_RATE_LIMIT_*`).
- Sessions are stored server-side in MongoDB, holding only a SHA-256 hash of the cookie token. They have an idle timeout (`SESSION_IDLE_MINUTES`), an absolute expiry (`SESSION_ABSOLUTE_HOURS`) and a TTL index that cleans them up.
- A new session identifier is issued on every login, and any presented session is destroyed. Logout deletes the session and disconnects its sockets. A password reset through `admin:create --reset-password` revokes all of that account's sessions.
- The cookie is `HttpOnly`, `SameSite=Strict`, `Path=/`, and in production `Secure` with the `__Host-` prefix.
- There is no registration endpoint. Accounts are provisioned only with the CLI script.

**Authorisation**
- Every `/api/admin/*` route checks the session, role and, for writes, CSRF. Audit logs are restricted to `admin`.
- Socket.IO connections are authenticated with the same session cookie and re-validated every 5 minutes. The Origin header is checked, client-sent events are rejected, and the server only pushes to the staff room.

**CSRF**
- A synchroniser token is bound to the session and must be sent in `X-CSRF-Token` for state-changing admin requests.
- An Origin check rejects cross-site browser writes to any API route, and SameSite=Strict cookies add a further layer.

**Input handling**
- Every request part is validated by strict Zod schemas, so unknown fields are rejected. Control characters are stripped, Unicode is normalised and lengths are limited. JSON bodies are capped at 16 KB.
- NoSQL injection is blocked by schema typing plus Mongoose `sanitizeFilter`, so operators from clients are neutralised. Server-built operators are explicitly marked with `mongoose.trusted()`. Search text is regex-escaped.
- ObjectId parameters are validated before queries. Updates are allowlisted (`status` only), and request bodies are never passed to Mongoose.
- React escapes all output. Notes and messages render as text, never as HTML.

**Web protections**
- Helmet sets headers, including a restrictive CSP. Static builds include a CSP meta tag.
- CORS uses exact origins. Wildcards are refused at boot, and production requires `https://` origins and secure cookies.
- Error responses carry a stable code, a message and a request ID, never stack traces or database errors.

**Abuse protection on the enquiry form**
- A per-IP rate limit applies.
- A hidden honeypot field silently discards bot submissions.
- Submissions completed in under 3 seconds are stored as `spam` and are not notified.
- Idempotent submission IDs and a 15-minute duplicate hash prevent double submissions.
- Every outcome returns the same generic response.

**Privacy**
- Logs contain the method, the path without a query string, the status and the request ID. They never include bodies, cookies, tokens or enquiry contents.
- Audit entries hold identifiers and small metadata, never enquiry text.
- The public site loads no analytics or third-party scripts.
- Retention is handled by `npm run retention:purge`. Schedule it, for example daily, once the client agrees a period.

## Tested

`npm test -w server` covers:
- health output
- validation and field errors
- operator injection and unknown fields
- malformed and oversized JSON
- the honeypot, too-fast and duplicate checks
- cross-site posts
- 401s on every admin route and on forged cookies
- generic login errors
- cookie flags and token hashing
- session rotation and logout invalidation
- CSRF enforcement
- allowlisted updates and audit entries
- escaping of regex input
- invalid and missing IDs
- role restrictions
- socket refusal for unauthenticated or forged cookies, real-time delivery, socket disconnect on logout
- account lockout and login rate limiting

`client/scripts/e2e-smoke.mjs` repeats the critical paths in a real browser.

## Known limitations and recommendations

- **Rate limits are stored in process memory.** Run a single API instance, or move to a shared store (Redis or MongoDB) before scaling horizontally.
- **No MFA yet.** TOTP for admin accounts is recommended before launch.
- **Bot protection is lightweight**: a honeypot, timing and rate limits. If spam becomes a problem, add a privacy-respecting challenge such as Cloudflare Turnstile, after a privacy review.
- **No file uploads**, by design. Any future document intake needs a separately assessed, scanned and access-controlled channel.
- **`trust proxy`** must match the real number of proxy hops (`TRUST_PROXY`), or per-IP limits and audit IPs will be wrong.
- **Cookie scope.** SameSite=Strict assumes the site and API are on the same site, for example `www.example.in` and `api.example.in`. Fully cross-site hosting would need `COOKIE_SAMESITE=lax` and a review.
- **CI scans.** Dependency and secret scanning run in CI (`.github/workflows/ci.yml`) and must be watched.

## Incident response (outline)

1. To revoke all sessions, delete everything in the `sessions` collection. For one account, run `npm run admin:create -- --email <email> --reset-password`.
2. Rotate the database credentials and any hosting secrets, then redeploy.
3. Review `auditlogs` (sign-ins, failures, views, changes) and the structured logs by request ID.
4. Assess notification duties under the Digital Personal Data Protection Act, 2023 with the client's advisers.
5. Restore from an encrypted backup if data integrity is in doubt, and test restores regularly.
