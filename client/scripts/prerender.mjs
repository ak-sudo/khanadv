/**
 * Prerender every public route to static HTML so content, metadata and structured data are
 * available to crawlers without JavaScript. Also writes the admin shell, 404 page, sitemap and robots.txt.
 */
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { buildManifest } from '../src/lib/manifest.js';

/**
 * @param {{ root: string, siteEnv: string, siteUrl: string, distDir?: string, ssrDir?: string }} opts
 */
export async function prerender({ root, siteEnv, siteUrl, distDir = 'dist', ssrDir = 'dist-ssr' }) {
  const dist = path.join(root, distDir);
  const ssrEntry = path.join(root, ssrDir, 'entry-server.js');
  const template = await readFile(path.join(dist, 'index.html'), 'utf8');
  const { render, renderHead, publicRoutes, notFoundMeta, firm } = await import(pathToFileURL(ssrEntry).href);

  // Preload only the two critical Latin font files (body sans and display serif).
  const assets = await readdir(path.join(dist, 'assets'));
  const fonts = assets.filter((f) => /^(inter-latin-wght-normal|newsreader-latin-wght-normal)-.*\.woff2$/.test(f));
  const preload = fonts.map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin>`).join('\n    ');

  const page = (head, html) => template.replace('<!--app-head-->', [preload, head].filter(Boolean).join('\n    ')).replace('<!--app-html-->', html);

  const written = [];
  for (const route of publicRoutes) {
    const html = page(renderHead(route.meta), render(route.path));
    const outDir = path.join(dist, route.path);
    await mkdir(outDir, { recursive: true });
    await writeFile(path.join(outDir, 'index.html'), html);
    written.push(route.path);
  }

  await writeFile(path.join(dist, '404.html'), page(renderHead(notFoundMeta), render('/__not-found__')));

  // Admin shell: client-rendered, never indexed, no public content.
  await mkdir(path.join(dist, 'admin'), { recursive: true });
  await writeFile(
    path.join(dist, 'admin', 'index.html'),
    template.replace('<!--app-head-->', '<title>Staff sign-in</title>\n    <meta name="robots" content="noindex, nofollow">').replace('<!--app-html-->', ''),
  );
  // Original gallery photos (full-size, with spaces in names) are not deployed: optimised copies live in /images/gallery.
  await rm(path.join(dist, 'gallery'), { recursive: true, force: true });
  // The raw template must not be served as a page.
  await rm(path.join(dist, 'index.html.tmpl'), { force: true });

  // Web app manifest, generated from the firm content so the name never drifts.
  const manifest = buildManifest(firm);
  await writeFile(path.join(dist, 'site.webmanifest'), `${JSON.stringify(manifest, null, 2)}\n`);

  const indexable = siteEnv === 'production';
  const sitemapRoutes = publicRoutes.filter((r) => r.sitemap !== false && !r.meta.noindex);
  const today = new Date().toISOString().slice(0, 10);
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapRoutes.map((r) => `  <url><loc>${siteUrl}${r.path}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`;
  await writeFile(path.join(dist, 'sitemap.xml'), sitemap);

  const robots = indexable
    ? `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\n\nSitemap: ${siteUrl}/sitemap.xml\n`
    : `# ${siteEnv} build: not for indexing.\nUser-agent: *\nDisallow: /\n`;
  await writeFile(path.join(dist, 'robots.txt'), robots);

  return written;
}
