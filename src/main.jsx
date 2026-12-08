import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App, { preloadRoute } from './App.jsx';
import './index.css';

const container = document.getElementById('root');
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// Pages built by scripts/prerender.mjs carry data-prerendered; hydrate those so
// the server HTML stays on screen instead of being replaced.
// Load the current page's code first: hydrating a pre-rendered page whose
// code is still loading made React fall back to the spinner for a moment.
if (container.hasAttribute('data-prerendered')) {
  preloadRoute(window.location.pathname).then(() => hydrateRoot(container, app));
} else {
  createRoot(container).render(app);
}
