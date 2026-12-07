import { useEffect } from 'react';

const SITE_NAME = 'QR Gen';
const SITE_URL = 'https://qr-generator.cloud';
const DEFAULT_TITLE = 'QR Gen — Free Custom QR Code Generator, Scanner & Dynamic Links';
const DEFAULT_DESCRIPTION =
  'Create custom QR codes with logos, brand colors, dot patterns, SVG/PNG/PDF exports, print sizing tools, and live scan analytics. Free and instant.';
const DEFAULT_IMAGE = `${SITE_URL}/og-image.png`;

function upsertMeta(selector, attributes) {
  let element = document.head.querySelector(selector);

  if (!element) {
    element = document.createElement('meta');
    Object.entries(attributes.identity).forEach(([key, value]) => {
      element.setAttribute(key, value);
    });
    document.head.appendChild(element);
  }

  Object.entries(attributes.values).forEach(([key, value]) => {
    element.setAttribute(key, value);
  });
}

function upsertLink(rel, href) {
  let element = document.head.querySelector(`link[rel="${rel}"]`);

  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', rel);
    document.head.appendChild(element);
  }

  element.setAttribute('href', href);
}

function upsertJsonLd(jsonLd) {
  const existingScripts = document.head.querySelectorAll('script[data-seo-json-ld="true"]');
  existingScripts.forEach((script) => script.remove());

  const entries = Array.isArray(jsonLd) ? jsonLd : [jsonLd];
  entries.filter(Boolean).forEach((entry) => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.dataset.seoJsonLd = 'true';
    script.textContent = JSON.stringify(entry);
    document.head.appendChild(script);
  });
}

export function getCanonicalUrl(path = '/') {
  if (!path || path === '/') {
    return SITE_URL;
  }

  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

/**
 * Pure version of the head logic, shared with the pre-render script so the
 * static HTML and the client agree on title, canonical and structured data.
 */
export function resolveSeo({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  path,
  image = DEFAULT_IMAGE,
  robots = 'index,follow',
  type = 'website',
  jsonLd,
} = {}, fallbackPath = '/') {
  const currentPath = path ?? fallbackPath;
  const canonicalUrl = getCanonicalUrl(currentPath);
  const fullTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
  const provided = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];
  const hasBreadcrumb = provided.some((entry) => entry && entry['@type'] === 'BreadcrumbList');
  const breadcrumb =
    currentPath && currentPath !== '/' && !hasBreadcrumb
      ? {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
            { '@type': 'ListItem', position: 2, name: title.split(' | ')[0] || title, item: canonicalUrl },
          ],
        }
      : null;
  return {
    fullTitle,
    description,
    canonicalUrl,
    image,
    robots,
    type,
    jsonLd: [breadcrumb, ...provided].filter(Boolean),
  };
}

export function useSeo({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  path,
  image = DEFAULT_IMAGE,
  robots = 'index,follow',
  type = 'website',
  jsonLd,
}) {
  useEffect(() => {
    const currentPath = path ?? window.location.pathname;
    const canonicalUrl = getCanonicalUrl(currentPath);
    const fullTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;

    document.title = fullTitle;

    upsertMeta('meta[name="description"]', {
      identity: { name: 'description' },
      values: { content: description },
    });
    upsertMeta('meta[name="robots"]', {
      identity: { name: 'robots' },
      values: { content: robots },
    });
    upsertMeta('meta[property="og:title"]', {
      identity: { property: 'og:title' },
      values: { content: fullTitle },
    });
    upsertMeta('meta[property="og:description"]', {
      identity: { property: 'og:description' },
      values: { content: description },
    });
    upsertMeta('meta[property="og:type"]', {
      identity: { property: 'og:type' },
      values: { content: type },
    });
    upsertMeta('meta[property="og:url"]', {
      identity: { property: 'og:url' },
      values: { content: canonicalUrl },
    });
    upsertMeta('meta[property="og:image"]', {
      identity: { property: 'og:image' },
      values: { content: image },
    });
    upsertMeta('meta[property="og:site_name"]', {
      identity: { property: 'og:site_name' },
      values: { content: SITE_NAME },
    });
    upsertMeta('meta[property="og:locale"]', {
      identity: { property: 'og:locale' },
      values: { content: 'en_US' },
    });
    upsertMeta('meta[name="twitter:card"]', {
      identity: { name: 'twitter:card' },
      values: { content: 'summary_large_image' },
    });
    upsertMeta('meta[name="twitter:title"]', {
      identity: { name: 'twitter:title' },
      values: { content: fullTitle },
    });
    upsertMeta('meta[name="twitter:description"]', {
      identity: { name: 'twitter:description' },
      values: { content: description },
    });
    upsertMeta('meta[name="twitter:image"]', {
      identity: { name: 'twitter:image' },
      values: { content: image },
    });
    upsertLink('canonical', canonicalUrl);

    const providedEntries = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];
    const hasCustomBreadcrumb = providedEntries.some(
      (entry) => entry && entry['@type'] === 'BreadcrumbList'
    );

    const breadcrumbJsonLd =
      currentPath && currentPath !== '/' && !hasCustomBreadcrumb
        ? {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: SITE_URL,
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: title.split(' | ')[0] || title,
                item: canonicalUrl,
              },
            ],
          }
        : null;

    const allJsonLd = [];
    if (breadcrumbJsonLd) allJsonLd.push(breadcrumbJsonLd);
    if (providedEntries.length > 0) allJsonLd.push(...providedEntries);

    if (allJsonLd.length > 0) {
      upsertJsonLd(allJsonLd);
    } else {
      const existingScripts = document.head.querySelectorAll('script[data-seo-json-ld="true"]');
      existingScripts.forEach((script) => script.remove());
    }
  }, [description, image, jsonLd, path, robots, title, type]);
}

export const seoDefaults = {
  defaultDescription: DEFAULT_DESCRIPTION,
  defaultImage: DEFAULT_IMAGE,
  defaultTitle: DEFAULT_TITLE,
  siteName: SITE_NAME,
  siteUrl: SITE_URL,
};
