/**
 * Crawler's-eye checks on the prerendered build. Run after `npm run build:staging`;
 * skipped when no build exists.
 */
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { describe, test } from 'node:test';
import { fileURLToPath } from 'node:url';

const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist');
const hasBuild = existsSync(path.join(dist, 'sitemap.xml'));

const pages = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) walk(full);
    else if (name === 'index.html' && !full.includes(`${path.sep}admin${path.sep}`) && full !== path.join(dist, 'index.html')) pages.push(full);
  }
};
if (hasBuild) {
  walk(dist);
  pages.push(path.join(dist, 'index.html'));
}
const read = (f) => readFileSync(f, 'utf8');
const urlOf = (f) => `/${path.relative(dist, path.dirname(f)).split(path.sep).join('/')}/`.replace(/^\/\/$/, '/').replace('//', '/');

describe('prerendered HTML', { skip: !hasBuild && 'no client/dist build' }, () => {
  test('every page has its content, one h1, metadata and a canonical URL in the HTML', () => {
    const titles = new Set();
    for (const file of pages) {
      const html = read(file);
      const url = urlOf(file);
      // React may hoist image preload hints to the start of the root; the page markup follows them.
      assert.ok(/<div id="root">(?:<link rel="preload"[^>]*\/>)*<(header|section|a|div)/.test(html), `${url} has prerendered content`);
      assert.equal((html.match(/<h1[\s>]/g) ?? []).length, 1, `${url} has exactly one h1`);
      const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
      assert.ok(title, `${url} has a title`);
      assert.ok(!titles.has(title), `${url} title is unique`);
      titles.add(title);
      assert.ok(/<meta name="description" content="[^"]{50,}"/.test(html), `${url} has a description`);
      assert.ok(new RegExp(`<link rel="canonical" href="[^"]*${url.replace(/\//g, '\\/')}"`).test(html), `${url} canonical`);
      assert.ok(/<meta property="og:image"/.test(html), `${url} og:image`);
      assert.match(html, /<html lang="en-IN">/);
    }
  });

  test('titles and descriptions fit search result limits; social and language tags are present', () => {
    for (const file of pages) {
      const html = read(file);
      const url = urlOf(file);
      const title = html.match(/<title>([^<]+)<\/title>/)[1].replace(/&amp;/g, '&');
      const description = html.match(/<meta name="description" content="([^"]+)"/)[1].replace(/&amp;/g, '&');
      assert.ok(title.length <= 65, `${url} title is ${title.length} chars: ${title}`);
      assert.ok(description.length >= 70 && description.length <= 170, `${url} description is ${description.length} chars`);
      for (const tag of ['twitter:title', 'twitter:description', 'twitter:image']) assert.ok(html.includes(`name="${tag}"`), `${url} ${tag}`);
      assert.ok(html.includes('hreflang="en-IN"'), `${url} hreflang`);
      assert.ok(html.includes('og:image:alt'), `${url} og:image:alt`);
    }
  });

  test('each page type carries the structured data that describes it', () => {
    const types = (rel) =>
      [...read(path.join(dist, rel, 'index.html')).matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map(([, j]) => JSON.parse(j)['@type']);
    assert.deepEqual(types('.').sort(), ['LegalService', 'WebSite']);
    assert.deepEqual(types('practice-areas/customs-law').sort(), ['BreadcrumbList', 'Service', 'WebPage']);
    assert.deepEqual(types('faqs').sort(), ['BreadcrumbList', 'FAQPage']);
    assert.deepEqual(types('glossary').sort(), ['BreadcrumbList', 'DefinedTermSet']);
  });

  test('home H1 describes the firm; practice guides answer questions directly', () => {
    const home = read(path.join(dist, 'index.html'));
    assert.match(home.match(/<h1[^>]*>(.*?)<\/h1>/s)[1], /Matrimonial, family and customs advocates/);
    const customs = read(path.join(dist, 'practice-areas', 'customs-law', 'index.html'));
    assert.ok(customs.includes('At a glance'));
    assert.ok((customs.match(/<h2[^>]*>[^<]*\?<\/h2>/g) ?? []).length >= 5, 'question-style headings');
    assert.ok(existsSync(path.join(dist, 'site.webmanifest')));
  });

  test('structured data parses and never contains ratings or reviews', () => {
    for (const file of pages) {
      for (const [, json] of read(file).matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)) {
        const data = JSON.parse(json);
        const text = JSON.stringify(data);
        assert.equal(data['@context'], 'https://schema.org');
        assert.ok(!/aggregateRating|"review"|ratingValue/i.test(text), `${urlOf(file)} has no rating markup`);
      }
    }
  });

  test('internal links resolve to built pages or in-page anchors', () => {
    const missing = [];
    for (const file of pages) {
      const html = read(file);
      for (const [, href] of html.matchAll(/href="(\/[^"#?]*)(?:[?#][^"]*)?"/g)) {
        if (href.startsWith('/assets/') || /\.(svg|png|webp|ico|xml|txt|woff2|webmanifest)$/.test(href)) {
          if (!existsSync(path.join(dist, href))) missing.push(`${urlOf(file)} -> ${href}`);
          continue;
        }
        if (href.startsWith('/admin')) continue;
        if (!existsSync(path.join(dist, href, 'index.html'))) missing.push(`${urlOf(file)} -> ${href}`);
      }
      for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) {
        if (!html.includes(`id="${id}"`)) missing.push(`${urlOf(file)} -> #${id}`);
      }
    }
    assert.deepEqual(missing, []);
  });

  test('home enquiry anchor and form exist without JavaScript', () => {
    const html = read(path.join(dist, 'index.html'));
    assert.match(html, /href="#enquire"/);
    assert.match(html, /id="enquire"/);
    assert.match(html, /<form/);
  });

  test('preview builds are not indexable; admin shell is noindex', () => {
    assert.match(read(path.join(dist, 'robots.txt')), /Disallow: \//);
    assert.match(read(path.join(dist, 'admin', 'index.html')), /noindex/);
    const sitemap = read(path.join(dist, 'sitemap.xml'));
    assert.ok(!sitemap.includes('/preview/'), 'preview pages are not in the sitemap');
    assert.ok(sitemap.includes('/practice-areas/customs-law/'));
  });
});
