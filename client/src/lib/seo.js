import { firm } from '../content/firm.js';
import { IS_PRODUCTION, absoluteUrl } from './siteEnv.js';

/**
 * @typedef {Object} PageMeta
 * @property {string} path
 * @property {string} title       Page-specific title (the firm name is appended)
 * @property {string} description
 * @property {boolean} [noindex]
 * @property {string} [ogType]
 * @property {object[]} [jsonLd]
 */

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

/** JSON for a <script> data block, safe against "</script>" breakouts. */
const safeJson = (data) => JSON.stringify(data).replace(/</g, '\\u003c');

/** @param {PageMeta} meta */
export function resolveMeta(meta) {
  // Append the firm name when it still fits in a search result (about 65 characters).
  const branded = `${meta.title} | ${firm.name}`;
  const fullTitle = meta.path === '/' || branded.length > 65 ? meta.title : branded;
  // Development and staging are never indexed (AGENTS.md §8).
  // Full-length snippets let search and answer engines quote complete answers.
  const robots = !IS_PRODUCTION || meta.noindex ? 'noindex, nofollow' : 'index, follow, max-snippet:-1, max-image-preview:large';
  return {
    ...meta,
    fullTitle,
    robots,
    canonical: absoluteUrl(meta.path),
    image: absoluteUrl('/og-image.png'),
  };
}

/** Render head tags for prerendered HTML. @param {PageMeta} meta */
export function renderHead(meta) {
  const m = resolveMeta(meta);
  const tags = [
    `<title>${esc(m.fullTitle)}</title>`,
    `<meta name="description" content="${esc(m.description)}">`,
    `<meta name="robots" content="${m.robots}">`,
    `<link rel="canonical" href="${esc(m.canonical)}">`,
    `<link rel="alternate" hreflang="en-IN" href="${esc(m.canonical)}">`,
    `<link rel="alternate" hreflang="x-default" href="${esc(m.canonical)}">`,
    `<meta property="og:type" content="${m.ogType ?? 'website'}">`,
    `<meta property="og:site_name" content="${esc(firm.name)}">`,
    `<meta property="og:title" content="${esc(m.fullTitle)}">`,
    `<meta property="og:description" content="${esc(m.description)}">`,
    `<meta property="og:url" content="${esc(m.canonical)}">`,
    `<meta property="og:image" content="${esc(m.image)}">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:alt" content="${esc(`${firm.name}: matrimonial, family and customs advocates`)}">`,
    `<meta property="og:locale" content="en_IN">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${esc(m.fullTitle)}">`,
    `<meta name="twitter:description" content="${esc(m.description)}">`,
    `<meta name="twitter:image" content="${esc(m.image)}">`,
  ];
  for (const ld of m.jsonLd ?? []) tags.push(`<script type="application/ld+json">${safeJson(ld)}</script>`);
  return tags.join('\n    ');
}

/** Update the document head after client-side navigation. @param {PageMeta} meta */
export function applyHead(meta) {
  if (typeof document === 'undefined') return;
  const m = resolveMeta(meta);
  document.title = m.fullTitle;
  const set = (selector, attr, value) => document.head.querySelector(selector)?.setAttribute(attr, value);
  set('meta[name="description"]', 'content', m.description);
  set('meta[name="robots"]', 'content', m.robots);
  set('link[rel="canonical"]', 'href', m.canonical);
  set('meta[property="og:title"]', 'content', m.fullTitle);
  set('meta[property="og:description"]', 'content', m.description);
  set('meta[property="og:url"]', 'content', m.canonical);
  set('meta[name="twitter:title"]', 'content', m.fullTitle);
  set('meta[name="twitter:description"]', 'content', m.description);
  document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((l) => l.setAttribute('href', m.canonical));
}
