/**
 * End-to-end smoke test against a running stack (API serving the built client, or the dev servers).
 *   E2E_EMAIL=... E2E_PASSWORD=... node scripts/e2e-smoke.mjs [baseUrl] [screenshotDir]
 * Uses a local development admin account and creates one clearly synthetic enquiry.
 */
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright-core';

const [base = 'http://localhost:4000', shots = 'qa-shots'] = process.argv.slice(2);
const { E2E_EMAIL, E2E_PASSWORD } = process.env;
if (!E2E_EMAIL || !E2E_PASSWORD) throw new Error('Set E2E_EMAIL and E2E_PASSWORD for a local development admin account.');
await mkdir(shots, { recursive: true });
const shot = (page, name) => page.screenshot({ path: path.join(shots, `e2e-${name}.png`) });
const step = (msg) => console.log(`✔ ${msg}`);

const browser = await chromium.launch({ channel: 'chrome', headless: true });
// The Bar Council of India notice is checked separately; accept it up front here.
const acceptNotice = (ctx) => ctx.addInitScript(() => window.localStorage.setItem('kbla-bci-disclaimer-accepted-v1', 'yes'));
const errors = [];
const watch = (page) => page.on('pageerror', (e) => errors.push(e.message));

// 1. Unauthenticated access to the dashboard redirects to sign-in.
const admin = await browser.newContext({ viewport: { width: 1440, height: 900 } });
await acceptNotice(admin);
const ap = await admin.newPage();
watch(ap);
await ap.goto(`${base}/admin/`);
await ap.getByRole('heading', { name: 'Sign in', exact: true }).waitFor();
step('unauthenticated /admin shows the sign-in page');

// 2. Wrong password shows a generic error; correct password signs in.
await ap.getByLabel('Email', { exact: true }).fill(E2E_EMAIL);
await ap.getByLabel('Password', { exact: true }).fill('definitely-wrong-1');
await ap.getByRole('button', { name: 'Sign in' }).click();
await ap.getByRole('alert').waitFor();
assert.match(await ap.getByRole('alert').innerText(), /incorrect/);
await ap.getByLabel('Password', { exact: true }).fill(E2E_PASSWORD);
await ap.getByRole('button', { name: 'Sign in' }).click();
await ap.getByRole('heading', { name: 'Enquiries', level: 1 }).waitFor();
await ap.getByText('Live updates on').first().waitFor({ timeout: 10_000 });
step('admin signed in and the live socket connected');

// 3. A visitor submits the enquiry form from the hero CTA.
const visitor = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
await acceptNotice(visitor);
const vp = await visitor.newPage();
watch(vp);
await vp.goto(`${base}/`);
await vp.getByRole('link', { name: 'Request a consultation' }).first().click();
await vp.waitForFunction(() => location.hash === '#enquire');
const name = `E2E Synthetic ${Date.now().toString(36)}`;
const form = vp.locator('form', { has: vp.getByRole('heading', { name: 'Enquiry form' }) });
await form.getByRole('button', { name: 'Send enquiry' }).click();
await form.getByRole('alert').waitFor();
step('empty submission shows client-side validation errors');
await form.getByLabel('Full name').fill(name);
await form.getByLabel('Phone number').fill('+91 90000 11111');
await form.getByRole('textbox', { name: 'Email (optional)' }).fill('e2e@example.test');
await form.getByText('Customs', { exact: true }).click();
await form.getByLabel(/City and state/).fill('Test City');
await form.getByLabel('Brief description').fill(`[SYNTHETIC E2E TEST ${name}] A show cause notice was received and a reply is due soon.`);
await form.getByRole('checkbox').check();
await vp.waitForTimeout(3200); // a real person takes longer than the anti-bot minimum
await form.getByRole('button', { name: 'Send enquiry' }).click();
await vp.getByRole('heading', { name: /Your enquiry has been received/ }).waitFor();
await shot(vp, 'visitor-success');
step('visitor submission accepted with a generic confirmation');

// 4. The admin receives a real-time notification and the row appears.
const toast = ap.getByRole('status').filter({ hasText: name });
await toast.waitFor({ timeout: 10_000 });
await ap.getByRole('link', { name }).first().waitFor();
await shot(ap, 'admin-notification');
step('admin received the real-time notification');

// 5. The enquiry persists across a refresh (MongoDB is the source of truth).
await ap.reload();
await ap.getByRole('link', { name }).first().waitFor();
step('enquiry still listed after reloading the dashboard');

// 6. Search, open, change status, add a note.
await ap.getByLabel('Search by name or reference').fill(name);
await ap.waitForTimeout(600);
assert.equal(await ap.locator('tbody tr').count(), 1);
await ap.getByRole('link', { name }).first().click();
await ap.getByRole('heading', { name, level: 1 }).waitFor();
await ap.getByLabel('In review').check();
await ap.getByRole('button', { name: 'Update status' }).click();
await ap.getByText('Status updated to In review.').waitFor();
await ap.getByLabel('Add an internal note').fill('<b>Called back</b>, awaiting documents.');
await ap.getByRole('button', { name: 'Save note' }).click();
await ap.getByText('<b>Called back</b>, awaiting documents.').waitFor();
await ap.getByText(/Changed status\s+from New to In review/).waitFor();
await shot(ap, 'admin-detail');
step('status updated, note saved (rendered as text) and activity recorded');

// 7. Sign out ends the session; the dashboard is no longer reachable.
await ap.getByRole('button', { name: 'Sign out' }).click();
await ap.getByRole('heading', { name: 'Sign in', exact: true }).waitFor();
await ap.goto(`${base}/admin/`);
await ap.getByRole('heading', { name: 'Sign in', exact: true }).waitFor();
const res = await ap.request.get(`${base}/api/admin/enquiries`);
assert.equal(res.status(), 401);
step('sign-out invalidated the session (API returns 401)');

await browser.close();
if (errors.length) {
  console.error('Page errors:', errors);
  process.exit(1);
}
console.log('\nEnd-to-end smoke test passed.');
