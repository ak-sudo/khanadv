/**
 * Prepare the Supreme Court of India photograph for the staff sign-in screen:
 * resize, slightly desaturate and darken it, and write WebP + JPEG versions.
 *   node scripts/login-photo.mjs
 * Source: art-src/supreme-court-of-india.jpg (CC BY-SA 4.0, see art-src/README.md).
 * The output is an adaptation and stays under CC BY-SA 4.0 with attribution shown on the page.
 */
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = await readFile(path.join(root, 'art-src/supreme-court-of-india.jpg'));
const WIDTH = 1600;

const browser = await chromium.launch({ channel: 'chrome', headless: true });
const page = await browser.newPage();
const out = await page.evaluate(
  async ({ b64, width }) => {
    const img = new Image();
    img.src = `data:image/jpeg;base64,${b64}`;
    await img.decode();
    const height = Math.round((img.naturalHeight / img.naturalWidth) * width);
    const c = Object.assign(document.createElement('canvas'), { width, height });
    const ctx = c.getContext('2d');
    ctx.imageSmoothingQuality = 'high';
    ctx.filter = 'saturate(0.55) contrast(1.08) brightness(0.92)';
    ctx.drawImage(img, 0, 0, width, height);
    return { width, height, webp: c.toDataURL('image/webp', 0.8), jpg: c.toDataURL('image/jpeg', 0.8) };
  },
  { b64: src.toString('base64'), width: WIDTH },
);
await browser.close();
for (const ext of ['webp', 'jpg']) {
  const buf = Buffer.from(out[ext].split(',')[1], 'base64');
  await writeFile(path.join(root, `public/images/supreme-court.${ext}`), buf);
  console.log(`✔ public/images/supreme-court.${ext} ${out.width}×${out.height} ${(buf.length / 1024).toFixed(0)} KB`);
}
