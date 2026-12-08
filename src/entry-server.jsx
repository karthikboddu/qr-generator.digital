import { StrictMode } from 'react';
import { StaticRouter } from 'react-router-dom/server';
import { prerenderToNodeStream } from 'react-dom/static';
import { AppShell } from './App.jsx';
export { resolveSeo } from './hooks/useSeo';
export { getPublicRoutes } from './data/routes';

/** Render one route to HTML, waiting for lazy pages to load. */
export async function render(url) {
  const collector = { current: null };
  globalThis.__SEO_COLLECTOR__ = collector;

  const { prelude } = await prerenderToNodeStream(
    <StrictMode>
      <StaticRouter location={url}>
        <AppShell />
      </StaticRouter>
    </StrictMode>,
    // Inline every Suspense boundary: without this, React streams large lazy
    // pages as a hidden block revealed by script, so no-JS crawlers see a spinner.
    { progressiveChunkSize: Number.POSITIVE_INFINITY }
  );

  let html = '';
  for await (const chunk of prelude) html += chunk;
  return { html, seo: collector.current };
}
