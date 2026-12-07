import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';

const container = document.getElementById('root');
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// Pages built by scripts/prerender.mjs carry data-prerendered; hydrate those so
// the server HTML stays on screen instead of being replaced.
if (container.hasAttribute('data-prerendered')) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
