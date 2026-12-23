/**
 * Generate every logo, icon and social-preview asset from the firm's official logo.
 *   node scripts/logo-assets.mjs
 *
 * Source: art-src/logo-original.jpeg (gold crest with "K" on black, supplied by the client).
 * The crest layout is never redrawn or altered: it is lifted off its black background and, for
 * light backgrounds, deepened in tone so it keeps contrast on ivory or white.
 *
 * Output: public/logo/
 *   crest-gold.png / .webp           crest, transparent, for dark backgrounds (-120.webp: header size)
 *   crest-bronze.png / .webp         crest, transparent, for light backgrounds
 *   crest-white.png, crest-navy.png  one-colour versions (print, embossing, single-colour use)
 *   logo-horizontal-{dark,light,transparent-dark,transparent-light}.png
 *   logo-stacked-{dark,light,transparent-dark,transparent-light}.png
 *     "dark"  = navy background, gold crest, ivory name
 *     "light" = ivory background, bronze crest, navy name
 *     "transparent-dark" is for placing on dark surfaces; "transparent-light" on light surfaces
 *   logo-square-light.png (512, white, used as the structured-data logo)
 * and public/: favicon.ico (16/32/48), favicon-32.png, icon-192.png, icon-512.png,
 *   icon-maskable-512.png, apple-touch-icon.png (180), og-image.png (1200×630)
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pub = (f) => path.join(root, 'public', f);
const { firm } = await import(pathToFileURL(path.join(root, 'src/content/firm.js')).href);
const font = async (rel) => (await readFile(path.join(root, '..', 'node_modules', rel))).toString('base64');
const serif = await font('@fontsource-variable/newsreader/files/newsreader-latin-wght-normal.woff2');
const serifItalic = await font('@fontsource-variable/newsreader/files/newsreader-latin-wght-italic.woff2');
const sans = await font('@fontsource-variable/inter/files/inter-latin-wght-normal.woff2');
const source = (await readFile(path.join(root, 'art-src/logo-original.jpeg'))).toString('base64');

await mkdir(pub('logo'), { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const page = await browser.newPage();

/* 1. Lift the crest off the black background (in the browser, with canvas). */
const crests = await page.evaluate(async (b64) => {
  const img = new Image();
  img.src = `data:image/jpeg;base64,${b64}`;
  await img.decode();
  const W = img.naturalWidth, H = img.naturalHeight;
  const c = Object.assign(document.createElement('canvas'), { width: W, height: H });
  const ctx = c.getContext('2d');
  ctx.drawImage(img, 0, 0);
  const src = ctx.getImageData(0, 0, W, H).data;
  // Bounding box of everything brighter than the background.
  let x0 = W, y0 = H, x1 = 0, y1 = 0;
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4;
      if (Math.max(src[i], src[i + 1], src[i + 2]) > 45) {
        if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
      }
    }
  const pad = 6;
  x0 = Math.max(0, x0 - pad); y0 = Math.max(0, y0 - pad); x1 = Math.min(W - 1, x1 + pad); y1 = Math.min(H - 1, y1 + pad);
  const w = x1 - x0 + 1, h = y1 - y0 + 1;
  const smooth = (t) => { const x = Math.max(0, Math.min(1, t)); return x * x * (3 - 2 * x); };
  const make = (tone) => {
    const o = Object.assign(document.createElement('canvas'), { width: w, height: h });
    const octx = o.getContext('2d');
    const out = octx.createImageData(w, h);
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const si = ((y + y0) * W + (x + x0)) * 4, di = (y * w + x) * 4;
        let r = src[si], g = src[si + 1], b = src[si + 2];
        const m = Math.max(r, g, b);
        const a = smooth((m - 22) / 70);
        // Un-premultiply from black so anti-aliased edges keep their true colour.
        if (a > 0 && a < 1) { r = Math.min(255, r / Math.max(a, m / 255)); g = Math.min(255, g / Math.max(a, m / 255)); b = Math.min(255, b / Math.max(a, m / 255)); }
        if (tone === 'bronze') { r *= 0.6; g *= 0.52; b *= 0.4; }
        else if (tone === 'white') { r = g = b = 255; }
        else if (tone === 'navy') { r = 16; g = 27; b = 42; }
        out.data[di] = r; out.data[di + 1] = g; out.data[di + 2] = b; out.data[di + 3] = Math.round(255 * a);
      }
    octx.putImageData(out, 0, 0);
    // Small web version for the site header and footer (displayed at up to 60 px tall, 2x density).
    const sh = 120, sw = Math.round((w / h) * sh);
    const s = Object.assign(document.createElement('canvas'), { width: sw, height: sh });
    const sctx = s.getContext('2d');
    sctx.imageSmoothingQuality = 'high';
    sctx.drawImage(o, 0, 0, sw, sh);
    return { png: o.toDataURL('image/png'), webp: o.toDataURL('image/webp', 0.9), small: s.toDataURL('image/webp', 0.9) };
  };
  return { w, h, gold: make('gold'), bronze: make('bronze'), white: make('white'), navy: make('navy') };
}, source);

const save = async (file, dataUrl) => {
  await writeFile(file, Buffer.from(dataUrl.split(',')[1], 'base64'));
  console.log(`✔ ${path.relative(root, file)}`);
};
for (const tone of ['gold', 'bronze', 'white', 'navy']) await save(pub(`logo/crest-${tone}.png`), crests[tone].png);
for (const tone of ['gold', 'bronze']) {
  await save(pub(`logo/crest-${tone}.webp`), crests[tone].webp);
  await save(pub(`logo/crest-${tone}-120.webp`), crests[tone].small);
}
const aspect = crests.w / crests.h;
console.log(`  crest ${crests.w}×${crests.h} (aspect ${aspect.toFixed(4)})`);

/* 2. Compose lockups, icons and the social preview as HTML and screenshot them. */
const NAVY = '#101b2a', IVORY = '#f5f1e8', GOLD = '#b69a62', BRONZE = '#7a6235';
const css = `
@font-face{font-family:S;src:url(data:font/woff2;base64,${serif}) format('woff2');font-weight:200 800}
@font-face{font-family:S;font-style:italic;src:url(data:font/woff2;base64,${serifItalic}) format('woff2');font-weight:200 800}
@font-face{font-family:I;src:url(data:font/woff2;base64,${sans}) format('woff2');font-weight:100 900}
*{margin:0;box-sizing:border-box}html,body{background:transparent}`;
const crestImg = (tone, height) => `<img src="${crests[tone].png}" style="height:${height}px;width:auto;display:block">`;
const name = (color, accent, size, align = 'left') => `
  <div style="text-align:${align};line-height:1">
    <div style="font-family:S;font-size:${size}px;letter-spacing:-0.01em;color:${color}">${firm.wordmark.primary}</div>
    <div style="font-family:I;font-weight:600;font-size:${Math.round(size * 0.3)}px;letter-spacing:0.3em;text-transform:uppercase;color:${accent};margin-top:${Math.round(size * 0.22)}px">${firm.wordmark.secondary}</div>
  </div>`;

const shots = [];
const lockup = (variant, layout) => {
  const dark = variant === 'dark' || variant === 'transparent-dark';
  const bg = variant === 'dark' ? NAVY : variant === 'light' ? IVORY : 'transparent';
  const tone = dark ? 'gold' : 'bronze';
  const [text, accent] = dark ? [IVORY, GOLD] : [NAVY, BRONZE];
  const body =
    layout === 'horizontal'
      ? `<div style="display:inline-flex;align-items:center;gap:36px;padding:48px 64px;background:${bg}">${crestImg(tone, 200)}${name(text, accent, 84)}</div>`
      : `<div style="display:inline-flex;flex-direction:column;align-items:center;gap:36px;padding:64px 72px;background:${bg}">${crestImg(tone, 320)}${name(text, accent, 72, 'center')}</div>`;
  shots.push({ file: `logo/logo-${layout}-${variant}.png`, html: body, transparent: bg === 'transparent', fit: true });
};
for (const layout of ['horizontal', 'stacked']) for (const v of ['dark', 'light', 'transparent-dark', 'transparent-light']) lockup(v, layout);

const square = (size, bg, tone, scale) =>
  `<div style="width:${size}px;height:${size}px;background:${bg};display:flex;align-items:center;justify-content:center">${crestImg(tone, Math.round(size * scale / Math.max(1, aspect)))}</div>`;
shots.push({ file: 'logo/logo-square-light.png', html: square(512, '#ffffff', 'bronze', 0.86), size: [512, 512] });
shots.push({ file: 'icon-512.png', html: square(512, NAVY, 'gold', 0.86), size: [512, 512] });
shots.push({ file: 'icon-192.png', html: square(192, NAVY, 'gold', 0.88), size: [192, 192] });
// Maskable icons are cropped to a circle by some launchers: keep the crest inside the central 80 %.
shots.push({ file: 'icon-maskable-512.png', html: square(512, NAVY, 'gold', 0.64), size: [512, 512] });
shots.push({ file: 'apple-touch-icon.png', html: square(180, NAVY, 'gold', 0.84), size: [180, 180] });
for (const s of [16, 32, 48]) shots.push({ file: `favicon-${s}.png`, html: square(s, NAVY, 'gold', 0.98), size: [s, s], tmp: s !== 32 });

shots.push({
  file: 'og-image.png',
  size: [1200, 630],
  html: `<div style="width:1200px;height:630px;background:radial-gradient(ellipse at 78% 45%,#1f3048 0%,${NAVY} 62%);display:flex;align-items:center;gap:64px;padding:0 88px">
    ${crestImg('gold', 400)}
    <div style="color:${IVORY};font-family:I">
      ${name(IVORY, GOLD, 68)}
      <div style="width:72px;height:1px;background:${GOLD};margin:40px 0 32px"></div>
      <div style="font-family:S;font-size:44px;line-height:1.1;max-width:560px">Clear legal guidance. <em style="color:#d3bf94">Focused representation.</em></div>
      <div style="margin-top:28px;font-size:17px;letter-spacing:.18em;text-transform:uppercase;color:${GOLD};font-weight:600">Advocates · New Delhi</div>
    </div></div>`,
});

const icoParts = {};
for (const s of shots) {
  const [w, h] = s.size || [2000, 1000];
  const p = await browser.newPage({ viewport: { width: w, height: h } });
  await p.setContent(`<!doctype html><style>${css}</style><body>${s.html}</body>`, { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  const target = s.fit ? await p.$('body > div') : null;
  const buf = target ? await target.screenshot({ omitBackground: s.transparent }) : await p.screenshot({ omitBackground: s.transparent });
  await p.close();
  const m = s.file.match(/^favicon-(\d+)\.png$/);
  if (m) icoParts[m[1]] = buf;
  if (!s.tmp) {
    await writeFile(pub(s.file), buf);
    console.log(`✔ public/${s.file}`);
  }
}
await browser.close();

/* 3. favicon.ico with PNG-compressed 16, 32 and 48 px images. */
const sizes = [16, 32, 48];
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
sizes.forEach((s, i) => {
  const e = 6 + 16 * i, data = icoParts[s];
  header.writeUInt8(s, e); header.writeUInt8(s, e + 1); header.writeUInt8(0, e + 2); header.writeUInt8(0, e + 3);
  header.writeUInt16LE(1, e + 4); header.writeUInt16LE(32, e + 6);
  header.writeUInt32LE(data.length, e + 8); header.writeUInt32LE(offset, e + 12);
  offset += data.length;
});
await writeFile(pub('favicon.ico'), Buffer.concat([header, ...sizes.map((s) => icoParts[s])]));
await writeFile(pub('favicon-32.png'), icoParts[32]);
console.log('✔ public/favicon.ico (16, 32, 48)\n✔ public/favicon-32.png');
