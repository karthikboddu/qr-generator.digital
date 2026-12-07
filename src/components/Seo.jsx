import { useSeo } from '../hooks/useSeo';

/**
 * Sets document head tags on the client. During pre-rendering (no window),
 * it records its props so the build script can write them into static HTML.
 * The last <Seo> rendered on a page wins, matching client behaviour.
 */
function Seo(props) {
  if (typeof window === 'undefined' && globalThis.__SEO_COLLECTOR__) {
    globalThis.__SEO_COLLECTOR__.current = props;
  }
  useSeo(props);
  return null;
}

export default Seo;
