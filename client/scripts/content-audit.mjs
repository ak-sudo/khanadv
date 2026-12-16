/**
 * Content audit (AGENTS.md §12).
 *
 *   node scripts/content-audit.mjs            report unverified content (exit 0)
 *   node scripts/content-audit.mjs --strict   fail (exit 1) if anything is unverified
 *
 * Also exports scanBuiltOutput() used by the production build to fail if forbidden strings
 * (placeholders, demo reviews, superlatives) appear anywhere in the built files.
 */
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const src = path.resolve(here, '../src');
const load = (p) => import(pathToFileURL(path.join(src, p)).href);

/** Patterns that must never be published. Matched case-insensitively against built files. */
export const FORBIDDEN = [
  /lorem ipsum/i,
  /demo review/i,
  /sample testimonial/i,
  /\bXX cases\b/i,
  /india['’]s best/i,
  /\bNo\.\s?1\b(?!\d)/i,
  /most cases handled/i,
  /TODO: verify/i,
  /Synthetic Test Person/i,
  /guaranteed (win|bail|result|outcome|success)/i,
  /\b100% (secure|success)\b/i,
];

/** Rendered placeholder markers. Checked in HTML only: the class names legitimately exist in CSS/JS. */
export const FORBIDDEN_MARKUP = [/data-pending/i, /class="[^"]*pending-(tag|mark)/i];

export async function collectUnverified() {
  const [{ collectPending }, firmM, homeM, advM, paM, faqM, legalM, glossM] = await Promise.all([
    load('lib/collectPending.js'),
    load('content/firm.js'),
    load('content/home.js'),
    load('content/advocates.js'),
    load('content/practiceAreas.js'),
    load('content/faqs.js'),
    load('content/legal.js'),
    load('content/glossary.js'),
  ]);
  const items = collectPending({
    firm: firmM.firm,
    home: homeM.home,
    advocates: advM.advocates,
    fourthAdvocate: advM.fourthAdvocate,
    practiceAreas: paM.practiceAreas,
    otherPracticeAreas: paM.otherPracticeAreas,
    faqReview: faqM.faqReview,
    disclaimer: legalM.disclaimer,
    privacyNotice: legalM.privacyNotice,
    glossaryReview: glossM.glossaryReview,
  });
  // Contact details supplied in the brief are hidden until approved; list them for the client.
  const approvals = advM.advocates.flatMap((a) =>
    ['phone', 'email']
      .filter((k) => a[k] && !a[k].approved)
      .map((k) => ({ path: `advocates.${a.slug}.${k}`, note: `Approval to display ${a.name}'s ${k} publicly (hidden in production until approved).`, blocking: false })),
  );
  return { blocking: items, advisory: approvals };
}

/** Scan built files for forbidden strings. @param {string} dir */
export async function scanBuiltOutput(dir) {
  const hits = [];
  const walk = async (d) => {
    for (const entry of await readdir(d, { withFileTypes: true })) {
      const full = path.join(d, entry.name);
      if (entry.isDirectory()) await walk(full);
      else if (/\.(html|js|css|xml|txt|json)$/.test(entry.name)) {
        const text = await readFile(full, 'utf8');
        for (const re of entry.name.endsWith('.html') ? [...FORBIDDEN, ...FORBIDDEN_MARKUP] : FORBIDDEN) {
          const m = text.match(re);
          if (m) hits.push({ file: path.relative(dir, full), match: m[0] });
        }
      }
    }
  };
  await walk(dir);
  return hits;
}

async function main() {
  const strict = process.argv.includes('--strict');
  const { blocking, advisory } = await collectUnverified();
  console.log(`\nContent audit: ${blocking.length} unverified item(s) block production.\n`);
  for (const item of blocking) console.log(`  ✖ ${item.path}\n      ${item.note}`);
  if (advisory.length) {
    console.log(`\n${advisory.length} contact detail(s) are hidden until approved:`);
    for (const item of advisory) console.log(`  • ${item.path}`);
  }
  if (strict && blocking.length) {
    console.error('\nProduction build blocked: replace every pending() value with client-verified content or remove it.\n');
    process.exit(1);
  }
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) main();
