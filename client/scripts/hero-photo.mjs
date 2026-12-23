/**
 * Prepare the hero Lady Justice image: crop to the statue, tone it towards the navy/bronze palette,
 * and fade everything outside an oval around the statue into transparency so the pale studio
 * background disappears into the dark hero.
 *   node scripts/hero-photo.mjs
 *
 * Source: art-src/hero-lady-justice-commons.jpg
 *   "Close-up of Lady Justice statue holding scales, symbolizing justice and fairness"
 *   by DP Singh Bhullar, Wikimedia Commons, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Close-up_of_Lady_Justice_statue_holding_scales,_symbolizing_justice_and_fairness.jpg
 * Output (an adapted version, also CC BY-SA 4.0): public/images/hero-lady-justice-{720,400}.webp
 * The credit is shown on the site (see content/credits.js). Keep it whenever this image is used.
 */
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = await readFile(path.join(root, 'art-src/hero-lady-justice-commons.jpg'));

const browser = await chromium.launch({ channel: 'chrome', headless: true });
const page = await browser.newPage();
const out = await page.evaluate(async (b64) => {
  const img = new Image();
  img.src = `data:image/jpeg;base64,${b64}`;
  await img.decode();
  // Crop: the statue and scales, cutting most of the chair and wall.
  const sx = Math.round(img.naturalWidth * 0.14), sy = 0;
  const sw = Math.round(img.naturalWidth * 0.68), sh = img.naturalHeight;
  const w = 720, h = Math.round((sh / sw) * w);
  const c = Object.assign(document.createElement('canvas'), { width: w, height: h });
  const ctx = c.getContext('2d');
  ctx.imageSmoothingQuality = 'high';
  ctx.filter = 'saturate(0.6) contrast(1.2) brightness(0.68)';
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);
  ctx.filter = 'none';
  const d = ctx.getImageData(0, 0, w, h);
  const smooth = (t) => {
    const x = Math.max(0, Math.min(1, t));
    return x * x * (3 - 2 * x);
  };
  // Oval centred on the statue; opaque near the figure, fading out gradually towards the edges.
  const cx = 0.5, cy = 0.45, rx = 0.55, ry = 0.66;
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const dx = (x / w - cx) / rx, dy = (y / h - cy) / ry;
      const r = Math.sqrt(dx * dx + dy * dy);
      const i = (y * w + x) * 4;
      // Darken the pale background further: pixels that are light and low-saturation fade faster.
      const R = d.data[i], G = d.data[i + 1], B = d.data[i + 2];
      const sat = Math.max(R, G, B) - Math.min(R, G, B);
      const lum = (R + G + B) / 3;
      const pale = smooth((lum - 120) / 60) * (1 - smooth((sat - 40) / 40));
      const fx = x / w, fy = y / h;
      const edge = smooth(fx / 0.16) * smooth((1 - fx) / 0.16) * smooth(fy / 0.2) * smooth((1 - fy) / 0.16);
      const a = (1 - smooth((r - 0.3) / 0.7)) * (1 - 0.55 * pale) * edge;
      // Pull the out-of-focus surroundings towards the hero navy (#101b2a) as they fade.
      const k = smooth((r - 0.25) / 0.6) * 0.7;
      d.data[i] = R * (1 - k) + 16 * k;
      d.data[i + 1] = G * (1 - k) + 27 * k;
      d.data[i + 2] = B * (1 - k) + 42 * k;
      d.data[i + 3] = Math.round(255 * a);
    }
  ctx.putImageData(d, 0, 0);
  // Two WebP sizes: the desktop image, and a small one for phones (shown faded behind the text).
  const small = Object.assign(document.createElement('canvas'), { width: 400, height: Math.round((h / w) * 400) });
  const sctx = small.getContext('2d');
  sctx.imageSmoothingQuality = 'high';
  sctx.drawImage(c, 0, 0, small.width, small.height);
  return { w, h, large: c.toDataURL('image/webp', 0.7), small: small.toDataURL('image/webp', 0.5), sw: small.width, sh: small.height };
}, src.toString('base64'));
await browser.close();
for (const [name, key] of [['hero-lady-justice-720.webp', 'large'], ['hero-lady-justice-400.webp', 'small']]) {
  const buf = Buffer.from(out[key].split(',')[1], 'base64');
  await writeFile(path.join(root, 'public/images', name), buf);
  console.log(`✔ public/images/${name} ${(buf.length / 1024).toFixed(0)} KB`);
}
