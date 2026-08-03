import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'node:path';

/**
 * Savorly — Vite configuration.
 *
 * - `@vitejs/plugin-react`: fast refresh + JSX transform for React.
 * - `@tailwindcss/vite`: TailwindCSS v4 first-class Vite plugin
 *   (processes `@import "tailwindcss"` + CSS-first `@theme` tokens).
 * - `path` alias: `@/` resolves to `src/` so imports stay clean,
 *   e.g. `import { Button } from '@/components/ui/button'`.
 */
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  server: {
    port: 5173,
    open: true,
  },
});
