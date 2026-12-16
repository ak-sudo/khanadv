/**
 * Prepare the client-supplied Lady Justice photograph for the hero.
 *
 * The original shows the statue in front of the Indian national flag. The flag must not be used
 * (Emblems and Names (Prevention of Improper Use) Act, 1950 restricts its use for any profession), so this
 * script removes it: flag-coloured areas that are out of focus (low edge detail) are pushed to black,
 * while the sharply focused statue is kept; the removed areas become transparent. It also crops out the patched areas along the top and bottom
 * edges, converts to monochrome and feathers every edge into transparency.
 *
 *   node scripts/hero-photo.mjs
 * Source: art-src/lady-justice-flag-original.png  →  public/images/lady-justice-photo.{webp,png}
 */
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = await readFile(path.join(root, 'art-src/lady-justice-flag-original.png'));
const CROP = [120, 32, 616, 486]; // x, y, width, height in the 736×552 original
const SCALE = 2;

const browser = await chromium.launch({ channel: 'chrome', headless: true });
const page = await browser.newPage();
const out = await page.evaluate(
  async ({ b64, crop, scale }) => {
    const img = new Image();
    img.src = `data:image/png;base64,${b64}`;
    await img.decode();
    const [cx, cy, w, h] = crop;
    const c = Object.assign(document.createElement('canvas'), { width: w, height: h });
    const ctx = c.getContext('2d');
    ctx.drawImage(img, cx, cy, w, h, 0, 0, w, h);
    const d = ctx.getImageData(0, 0, w, h);
    const px = d.data;
    const n = w * h;

    // 1. Per-pixel luminance and a "flag colour" mask (saffron, white or green).
    const gray = new Float32Array(n);
    const flag = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const r = px[i * 4] / 255, g = px[i * 4 + 1] / 255, b = px[i * 4 + 2] / 255;
      const max = Math.max(r, g, b), min = Math.min(r, g, b), sat = max ? (max - min) / max : 0;
      let hue = 0;
      if (max !== min) {
        if (max === r) hue = ((g - b) / (max - min)) % 6;
        else if (max === g) hue = (b - r) / (max - min) + 2;
        else hue = (r - g) / (max - min) + 4;
        hue *= 60;
        if (hue < 0) hue += 360;
      }
      gray[i] = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      const green = hue > 70 && hue < 200 && sat > 0.25;
      const white = sat < 0.2 && max > 0.55;
      const saffron = hue > 12 && hue < 50 && sat > 0.35 && max > 0.55;
      flag[i] = green || white || saffron ? 1 : 0;
    }

    // 2. Edge detail: the statue is in sharp focus, the flag is blurred.
    const edge = new Float32Array(n);
    for (let y = 1; y < h - 1; y++)
      for (let x = 1; x < w - 1; x++) {
        const i = y * w + x;
        edge[i] = Math.min(1, Math.hypot(gray[i + 1] - gray[i - 1], gray[i + w] - gray[i - w]) * 12);
      }
    const boxBlur = (a, r) => {
      const t = new Float32Array(n), o = new Float32Array(n);
      for (let y = 0; y < h; y++) {
        let s = 0;
        for (let x = -r; x < w + r; x++) {
          s += a[y * w + Math.min(w - 1, Math.max(0, x + r))] - (x - r - 1 >= 0 ? a[y * w + Math.min(w - 1, x - r - 1)] : 0);
          if (x >= 0 && x < w) t[y * w + x] = s / (2 * r + 1);
        }
      }
      for (let x = 0; x < w; x++) {
        let s = 0;
        for (let y = -r; y < h + r; y++) {
          s += t[Math.min(h - 1, Math.max(0, y + r)) * w + x] - (y - r - 1 >= 0 ? t[Math.min(h - 1, y - r - 1) * w + x] : 0);
          if (y >= 0 && y < h) o[y * w + x] = s / (2 * r + 1);
        }
      }
      return o;
    };
    const morph = (a, r, isMax) => {
      const t = new Float32Array(n), o = new Float32Array(n);
      for (let y = 0; y < h; y++)
        for (let x = 0; x < w; x++) {
          let v = isMax ? 0 : 1;
          for (let k = -r; k <= r; k++) {
            const q = a[y * w + Math.min(w - 1, Math.max(0, x + k))];
            v = isMax ? Math.max(v, q) : Math.min(v, q);
          }
          t[y * w + x] = v;
        }
      for (let x = 0; x < w; x++)
        for (let y = 0; y < h; y++) {
          let v = isMax ? 0 : 1;
          for (let k = -r; k <= r; k++) {
            const q = t[Math.min(h - 1, Math.max(0, y + k)) * w + x];
            v = isMax ? Math.max(v, q) : Math.min(v, q);
          }
          o[y * w + x] = v;
        }
      return o;
    };
    const sharp = boxBlur(edge, 5);

    // 3. Background = flag colour AND out of focus; close thin seams between bands; soften.
    const score = new Float32Array(n);
    for (let i = 0; i < n; i++) score[i] = flag[i] * (1 - Math.min(1, sharp[i] * 2.2));
    // Vertical-only closing fills the thin horizontal seams where flag bands meet without touching the
    // vertical chains of the scales.
    const vclose = (a, r) => {
      const dil = new Float32Array(n), o = new Float32Array(n);
      for (let x = 0; x < w; x++)
        for (let y = 0; y < h; y++) {
          let v = 0;
          for (let k = -r; k <= r; k++) v = Math.max(v, a[Math.min(h - 1, Math.max(0, y + k)) * w + x]);
          dil[y * w + x] = v;
        }
      for (let x = 0; x < w; x++)
        for (let y = 0; y < h; y++) {
          let v = 1;
          for (let k = -r; k <= r; k++) v = Math.min(v, dil[Math.min(h - 1, Math.max(0, y + k)) * w + x]);
          o[y * w + x] = v;
        }
      return o;
    };
    const closed2d = morph(morph(score, 9, true), 9, false);
    const closedV = vclose(score, 14);
    const merged = new Float32Array(n);
    for (let i = 0; i < n; i++) merged[i] = Math.max(closed2d[i], closedV[i]);
    const mask = boxBlur(boxBlur(merged, 3), 3);

    // 4. Monochrome statue; the removed background becomes transparent so the page colour shows through.
    for (let i = 0; i < n; i++) {
      const keep = 1 - Math.min(1, mask[i] * 2.2);
      const v = Math.min(255, Math.max(0, gray[i] * 1.08 * 255));
      px[i * 4] = px[i * 4 + 1] = px[i * 4 + 2] = v;
      px[i * 4 + 3] = Math.round(255 * keep);
    }
    ctx.putImageData(d, 0, 0);

    const W = w * scale, H = h * scale;
    const big = Object.assign(document.createElement('canvas'), { width: W, height: H });
    const bctx = big.getContext('2d');
    bctx.imageSmoothingQuality = 'high';
    bctx.drawImage(c, 0, 0, W, H);
    const bd = bctx.getImageData(0, 0, W, H);
    const ramp = (t) => {
      const x = Math.max(0, Math.min(1, t));
      return x * x * (3 - 2 * x);
    };
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++) {
        const fx = x / W, fy = y / H;
        const a = ramp(fx / 0.22) * ramp((1 - fx) / 0.18) * ramp(fy / 0.12) * ramp((1 - fy) / 0.22);
        const k = (y * W + x) * 4 + 3;
        bd.data[k] = Math.round(bd.data[k] * a);
      }
    bctx.putImageData(bd, 0, 0);
    return { W, H, webp: big.toDataURL('image/webp', 0.86), png: big.toDataURL('image/png') };
  },
  { b64: src.toString('base64'), crop: CROP, scale: SCALE },
);
await browser.close();
for (const ext of ['webp', 'png']) {
  const buf = Buffer.from(out[ext].split(',')[1], 'base64');
  await writeFile(path.join(root, `public/images/lady-justice-photo.${ext}`), buf);
  console.log(`✔ public/images/lady-justice-photo.${ext} ${out.W}×${out.H} ${(buf.length / 1024).toFixed(0)} KB`);
}
