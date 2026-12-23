/**
 * Build the client for staging or production.
 *
 *   node scripts/build.mjs staging      noindex, placeholders and demo content visible and marked
 *   node scripts/build.mjs production   fails if any unverified content or forbidden string remains
 *   node scripts/build.mjs audit        LOCAL ONLY: production-mode, indexable output in client/dist-audit with
 *                                       localhost URLs, for running Lighthouse/SEO checks. Never deploy it.
 *
 * Steps: content audit → client build → SSR build → prerender → output scan.
 */
import { rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build, loadEnv } from 'vite';
import { collectUnverified, scanBuiltOutput } from './content-audit.mjs';
import { prerender } from './prerender.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const target = process.argv[2];
if (!['staging', 'production', 'audit'].includes(target)) {
  console.error('Usage: node scripts/build.mjs <staging|production|audit>');
  process.exit(1);
}

const isAudit = target === 'audit';
const siteEnv = isAudit ? 'production' : target;
const outDir = isAudit ? 'dist-audit' : 'dist';
const ssrDir = isAudit ? 'dist-audit-ssr' : 'dist-ssr';
process.env.VITE_SITE_ENV = siteEnv;
// The audit build always uses localhost URLs, so it cannot pass for a real deployment.
// VITE_SITE_URL comes from the environment, or else from client/.env.production (production builds) /
// client/.env.staging (staging builds). client/.env (localhost, for development) is deliberately not used here.
const fileEnv = isAudit ? {} : loadEnv(target, root, 'VITE_');
const fromFile = fileEnv.VITE_SITE_URL && !fileEnv.VITE_SITE_URL.includes('localhost') ? fileEnv.VITE_SITE_URL : '';
const siteUrl = (isAudit ? 'http://localhost:4173' : process.env.VITE_SITE_URL || fromFile || (target === 'production' ? '' : 'http://localhost:4173')).replace(/\/$/, '');
if (isAudit) {
  console.warn('\n⚠ LOCAL AUDIT BUILD: production rendering for Lighthouse/SEO checks on localhost only. Do not deploy client/dist-audit.');
} else if (!siteUrl || (target === 'production' && !siteUrl.startsWith('https://'))) {
  console.error('VITE_SITE_URL must be set to the https:// site origin for production builds.');
  process.exit(1);
}
process.env.VITE_SITE_URL = siteUrl;

if (target === 'production') {
  const { blocking } = await collectUnverified();
  if (blocking.length) {
    console.error(`\n✖ Production build blocked: ${blocking.length} unverified content item(s).`);
    for (const item of blocking) console.error(`  - ${item.path}: ${item.note}`);
    console.error('\nRun "npm run audit:content" for the full list. Use "npm run build:staging" for a client-review build.\n');
    process.exit(1);
  }
}

console.log(`\n▸ Building ${target} client (${siteUrl})`);
await build({ root, mode: siteEnv, logLevel: 'warn', build: { outDir, emptyOutDir: true } });
console.log('▸ Building SSR bundle for prerendering');
await build({ root, mode: siteEnv, logLevel: 'warn', build: { ssr: 'src/entry-server.jsx', outDir: ssrDir, emptyOutDir: true } });
console.log('▸ Prerendering routes');
const pages = await prerender({ root, siteEnv, siteUrl, distDir: outDir, ssrDir });
for (const p of pages) console.log(`   ${p}`);
await rm(path.join(root, ssrDir), { recursive: true, force: true });

if (siteEnv === 'production') {
  const hits = await scanBuiltOutput(path.join(root, outDir));
  if (hits.length) {
    console.error('\n✖ Forbidden content found in the production output:');
    for (const h of hits) console.error(`  - ${h.file}: "${h.match}"`);
    await rm(path.join(root, outDir), { recursive: true, force: true });
    process.exit(1);
  }
}
console.log(`\n✔ ${target} build complete: ${pages.length} prerendered pages in client/${outDir}\n`);
