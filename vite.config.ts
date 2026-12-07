import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Split long-lived vendor code into separate, cacheable chunks so a deploy
// that only touches app code doesn't invalidate React/Supabase in the cache.
const VENDOR_CHUNKS: Record<string, string[]> = {
  supabase: ['@supabase'],
};

export default defineConfig({
  plugins: [react()],
  publicDir: 'public',
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  // Bundle CommonJS packages into the pre-render build so default imports
  // resolve the same way they do in the browser.
  ssr: {
    noExternal: ['react-qr-code', 'qr.js'],
  },
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined;
          for (const [chunk, pkgs] of Object.entries(VENDOR_CHUNKS)) {
            if (pkgs.some((pkg) => id.includes(`/node_modules/${pkg}/`))) return chunk;
          }
          return undefined;
        },
      },
    },
  },
});
