/* global console, process */
/**
 * Pre-renders every public route from src/data/routes.js into
 * dist/<route>.html, with route-specific <head> tags and real content,
 * so search engines and link previews see the page without running JS.
 *
 * Runs after `vite build` and `vite build --ssr src/entry-server.jsx`.
 * Netlify serves dist/<route>.html at /<route> before the SPA fallback (spa.html) in _redirects.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const SITE = 'https://qr-generator.cloud';


const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function setMeta(html, attr, key, value) {
  const re = new RegExp(`<meta\\s+${attr}="${key}"[^>]*>`, 'i');
  const tag = `<meta ${attr}="${key}" content="${esc(value)}" />`;
  return re.test(html) ? html.replace(re, tag) : html.replace('</head>', `    ${tag}\n  </head>`);
}

function applyHead(template, seo) {
  let html = template.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(seo.fullTitle)}</title>`);
  html = setMeta(html, 'name', 'description', seo.description);
  html = setMeta(html, 'name', 'robots', seo.robots);
  html = setMeta(html, 'property', 'og:title', seo.fullTitle);
  html = setMeta(html, 'property', 'og:description', seo.description);
  html = setMeta(html, 'property', 'og:url', seo.canonicalUrl);
  html = setMeta(html, 'property', 'og:type', seo.type);
  html = setMeta(html, 'property', 'og:image', seo.image);
  html = setMeta(html, 'name', 'twitter:title', seo.fullTitle);
  html = setMeta(html, 'name', 'twitter:description', seo.description);
  html = setMeta(html, 'name', 'twitter:image', seo.image);
  html = html.replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${esc(seo.canonicalUrl)}" />`);
  // Marked data-seo-json-ld so useSeo replaces them on client navigation.
  const ld = seo.jsonLd
    .map((entry) => `<script type="application/ld+json" data-seo-json-ld="true">${JSON.stringify(entry).replace(/</g, '\\u003c')}</script>`)
    .join('\n    ');
  if (ld) html = html.replace('</head>', `    ${ld}\n  </head>`);
  return html;
}

async function main() {
  const template = await fs.readFile(path.join(dist, 'index.html'), 'utf8');
  // Untouched SPA shell for routes that can't be pre-rendered (dashboard,
  // short links, shared codes). public/_redirects points the fallback here.
  await fs.writeFile(path.join(dist, 'spa.html'), template);
  const { render, resolveSeo, getPublicRoutes } = await import(
    pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href
  );
  const publicRoutes = getPublicRoutes();
  const routes = [...publicRoutes.map((r) => r.path), '/404'];

  // Sitemap is generated from the same route list, so it never drifts.
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...publicRoutes.map(
      (r) =>
        `  <url><loc>${SITE}${r.path === '/' ? '/' : r.path}</loc><lastmod>${r.lastmod}</lastmod><changefreq>${r.changefreq}</changefreq><priority>${r.priority.toFixed(1)}</priority></url>`
    ),
    '</urlset>',
    '',
  ].join('\n');
  await fs.writeFile(path.join(dist, 'sitemap.xml'), sitemap);

  let ok = 0;
  const failed = [];
  for (const route of routes) {
    try {
      const { html, seo } = await render(route);
      const head = resolveSeo(seo || {}, route);
      let page = applyHead(template, head);
      page = page.replace(/<div id="root">[\s\S]*<\/div>(\s*<\/body>)/, (_, end) => `<div id="root" data-prerendered>${html}</div>${end}`);
      if (!page.includes('data-prerendered')) throw new Error('root container not found in template');
      // /pricing -> dist/pricing.html (Netlify serves it at /pricing with no trailing-slash redirect)
      const outFile = route === '/' ? path.join(dist, 'index.html') : path.join(dist, `${route.slice(1)}.html`);
      await fs.mkdir(path.dirname(outFile), { recursive: true });
      await fs.writeFile(outFile, page);
      ok += 1;
    } catch (err) {
      failed.push(`${route}: ${err.message}`);
    }
  }

  await fs.rm(path.join(root, 'dist-ssr'), { recursive: true, force: true });
  console.log(`prerender: ${ok}/${routes.length} pages written, sitemap has ${publicRoutes.length} URLs`);
  if (failed.length) {
    // A failed page still works as a normal SPA page via the fallback; don't fail the deploy.
    console.warn(`prerender: ${failed.length} skipped\n  ${failed.join('\n  ')}`);
  }
}

main().catch((err) => {
  console.error('prerender failed:', err);
  process.exit(1);
});
