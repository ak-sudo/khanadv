/**
 * Visual QA helper: full-page screenshots at several widths using the locally installed Chrome.
 *   node scripts/qa-screenshots.mjs <baseUrl> <outDir> [path ...]
 * Also reports console errors, failed requests and horizontal overflow per page.
 */
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright-core';

const [base = 'http://localhost:4000', out = 'qa-shots', ...paths] = process.argv.slice(2);
const routes = paths.length ? paths : ['/'];
const widths = (process.env.WIDTHS ?? '375,768,1440').split(',').map(Number);
await mkdir(out, { recursive: true });

const browser = await chromium.launch({ channel: 'chrome', headless: true });
for (const width of widths) {
  const context = await browser.newContext({ viewport: { width, height: 900 }, deviceScaleFactor: 1, reducedMotion: process.env.REDUCED ? 'reduce' : 'no-preference' });
  // Pre-accept the Bar Council of India notice unless SHOW_NOTICE is set.
  if (!process.env.SHOW_NOTICE) await context.addInitScript(() => window.localStorage.setItem('kbla-bci-disclaimer-accepted-v1', 'yes'));
  const page = await context.newPage();
  const problems = [];
  page.on('console', (m) => m.type() === 'error' && problems.push(`console: ${m.text()}`));
  page.on('pageerror', (e) => problems.push(`pageerror: ${e.message}`));
  page.on('requestfailed', (r) => problems.push(`failed: ${r.url()}`));
  for (const route of routes) {
    await page.goto(base + route, { waitUntil: 'networkidle' });
    // Scroll through so reveal animations complete, then return to top.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 350) {
        window.scrollTo({ top: y, behavior: 'instant' });
        await new Promise((r) => setTimeout(r, 140));
      }
      window.scrollTo({ top: 0, behavior: 'instant' });
    });
    await page.waitForTimeout(1200);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (overflow > 0) problems.push(`horizontal overflow ${overflow}px on ${route}`);
    const name = `${route.replace(/\W+/g, '_') || 'home'}-${width}.png`;
    await page.screenshot({ path: path.join(out, name), fullPage: true });
  }
  console.log(`${width}px: ${problems.length ? problems.join('\n  ') : 'no console errors, failed requests or overflow'}`);
  await context.close();
}
await browser.close();
