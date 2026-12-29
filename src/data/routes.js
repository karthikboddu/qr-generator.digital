import { contentTypes } from './contentTypes';
import { templates } from './templates';
import { blogPosts } from './blogPosts';
import { GENERATOR_ALIASES } from './generatorAliases';

/**
 * Single source of truth for every public, indexable URL.
 * Used at build time to pre-render pages and to write dist/sitemap.xml,
 * so a new blog post or generator type is picked up automatically.
 */
const SITE_UPDATED = '2026-12-11';

/** Generator pages edited since SITE_UPDATED. */
const GENERATOR_UPDATED = {
  'google-review-qr-code-generator': '2026-12-29',
  'dynamic-qr-generator': '2026-12-29',
  'upi-qr-code-generator': '2026-12-29',
  'menu-qr-code-generator': '2026-12-29',
  'youtube-qr-code-generator': '2026-12-26',
  'bank-account-qr-generator': '2026-12-26',
};


const STATIC_ROUTES = [
  { path: '/', priority: 1.0, changefreq: 'weekly', lastmod: '2026-12-22' },
  { path: '/features', priority: 0.8 },
  { path: '/pricing', priority: 0.8 },
  { path: '/templates', priority: 0.8 },
  { path: '/qr-scanner', priority: 0.9 },
  { path: '/barcode-generator', priority: 0.9 },
  { path: '/utm-builder', priority: 0.7 },
  { path: '/bulk', priority: 0.8 },
  { path: '/wedding-rsvp-qr-code-generator', priority: 0.8 },
  { path: '/developers', priority: 0.6 },
  { path: '/inspiration', priority: 0.6 },
  { path: '/blog', priority: 0.7, changefreq: 'weekly', lastmod: '2026-12-29' },
  { path: '/faq', priority: 0.6, lastmod: '2026-12-22' },
  { path: '/about', priority: 0.5 },
  { path: '/contact', priority: 0.5 },
  { path: '/privacy-policy', priority: 0.3, changefreq: 'yearly', lastmod: '2026-12-21' },
  { path: '/terms', priority: 0.3, changefreq: 'yearly' },
  { path: '/delete-account', priority: 0.2, changefreq: 'yearly', lastmod: '2026-12-21' },
];

export function getPublicRoutes() {
  const generatorSlugs = [...new Set([...templates.map((t) => t.slug), ...contentTypes.map((c) => c.id)])].filter(
    (slug) => !GENERATOR_ALIASES[slug]
  );
  return [
    ...STATIC_ROUTES.map((r) => ({ changefreq: 'monthly', lastmod: SITE_UPDATED, ...r })),
    ...generatorSlugs.map((slug) => ({ path: `/generator/${slug}`, priority: 0.8, changefreq: 'monthly', lastmod: GENERATOR_UPDATED[slug] || SITE_UPDATED })),
    ...blogPosts.map((post) => ({ path: `/blog/${post.slug}`, priority: 0.6, changefreq: 'yearly', lastmod: post.dateIso || SITE_UPDATED })),
  ];
}
