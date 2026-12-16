/**
 * Generate public/og-image.png (1200×630) and public/apple-touch-icon.png (180×180) from the
 * firm content and the original arch motif. Re-run after the firm name is confirmed:
 *   node scripts/brand-assets.mjs
 */
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { firm } = await import(pathToFileURL(path.join(root, 'src/content/firm.js')).href);
const font = async (rel) => (await readFile(path.join(root, '..', 'node_modules', rel))).toString('base64');
const serif = await font('@fontsource-variable/newsreader/files/newsreader-latin-wght-normal.woff2');
const serifItalic = await font('@fontsource-variable/newsreader/files/newsreader-latin-wght-italic.woff2');
const sans = await font('@fontsource-variable/inter/files/inter-latin-wght-normal.woff2');

const arch = (w, h) => `
<svg viewBox="0 0 400 560" width="${w}" height="${h}" fill="none" stroke="#b69a62">
  <defs><pattern id="j" width="40" height="40" patternUnits="userSpaceOnUse"><g stroke-width="0.6">
    <rect x="10" y="10" width="20" height="20"/><path d="M20 5.86L34.14 20 20 34.14 5.86 20z"/>
    <path d="M20 0v5.86M20 34.14V40M0 20h5.86M34.14 20H40M0 0l10 10M40 0L30 10M0 40l10-10M40 40L30 30"/><circle cx="20" cy="20" r="3"/></g></pattern>
  <clipPath id="c"><path d="M38 560V240A202 202 0 0 1 200 41.8A202 202 0 0 1 362 240V560Z"/></clipPath>
  <linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <mask id="m"><rect width="400" height="560" fill="url(#f)"/></mask></defs>
  <g clip-path="url(#c)" mask="url(#m)" opacity=".5"><rect width="400" height="560" fill="url(#j)"/></g>
  <path d="M20 560V240A220 220 0 0 1 200 23.7A220 220 0 0 1 380 240V560" stroke-width="1.2"/>
  <path d="M38 560V240A202 202 0 0 1 200 41.8A202 202 0 0 1 362 240V560" stroke-width=".8" opacity=".6"/>
  <path d="M200 52l7 7-7 7-7-7z" fill="#b69a62" stroke="none"/>
</svg>`;

const css = `
@font-face{font-family:S;src:url(data:font/woff2;base64,${serif}) format('woff2');font-weight:200 800}
@font-face{font-family:S;font-style:italic;src:url(data:font/woff2;base64,${serifItalic}) format('woff2');font-weight:200 800}
@font-face{font-family:I;src:url(data:font/woff2;base64,${sans}) format('woff2');font-weight:100 900}
*{margin:0;box-sizing:border-box}body{background:#101b2a;color:#f5f1e8;font-family:I}`;

const og = `<!doctype html><style>${css}
.w{width:1200px;height:630px;position:relative;overflow:hidden;padding:72px 80px;display:flex;flex-direction:column;justify-content:space-between}
.a{position:absolute;right:70px;bottom:-10px}.e{font-size:15px;letter-spacing:.22em;text-transform:uppercase;color:#b69a62;font-weight:600}
h1{font-family:S;font-weight:400;font-size:78px;line-height:1;letter-spacing:-.02em;max-width:680px}h1 em{color:#d3bf94}
.n{font-family:S;font-size:34px}.n small{display:block;font-family:I;font-size:13px;letter-spacing:.32em;color:#b69a62;margin-top:6px;text-transform:uppercase}
</style><div class="w"><div class="a">${arch(400, 560)}</div>
<div class="n">${firm.wordmark.primary}<small>${firm.wordmark.secondary}</small></div>
<div><p class="e">Matrimonial &amp; family · Customs</p><h1 style="margin-top:22px">Clear legal guidance. <em>Focused representation.</em></h1></div></div>`;

const icon = `<!doctype html><style>${css}.i{width:180px;height:180px;display:flex;align-items:center;justify-content:center}</style>
<div class="i"><svg viewBox="0 0 64 64" width="150" height="150"><path d="M18 54V30.5A14 14 0 0 1 32 15a14 14 0 0 1 14 15.5V54" fill="none" stroke="#b69a62" stroke-width="2.5"/><path d="M24 54V31.5A8.4 8.4 0 0 1 32 22.4a8.4 8.4 0 0 1 8 9.1V54" fill="none" stroke="#b69a62" stroke-width="1.6" opacity=".6"/><path d="M32 33l3.5 3.5L32 40l-3.5-3.5z" fill="#b69a62"/></svg></div>`;

const browser = await chromium.launch({ channel: 'chrome', headless: true });
for (const [html, file, width, height] of [
  [og, 'og-image.png', 1200, 630],
  [icon, 'apple-touch-icon.png', 180, 180],
]) {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(root, 'public', file) });
  await page.close();
  console.log(`✔ public/${file}`);
}
await browser.close();
