import { resolve } from 'node:path';
import { mkdirSync, copyFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import typegpu from 'unplugin-typegpu/vite';

export default defineConfig({
  plugins: [
    typegpu(),
    react(),
    {
      name: 'gh-pages-spa-404',
      apply: 'build',
      closeBundle() {
        // SPA fallback do site (rota inexistente -> index)
        copyFileSync(resolve('dist/index.html'), resolve('dist/404.html'));
        // Admin como pagina propria também acessível como /admin (sem extensão)
        mkdirSync(resolve('dist/admin'), { recursive: true });
        copyFileSync(resolve('dist/admin.html'), resolve('dist/admin/index.html'));
        copyFileSync(resolve('dist/admin.html'), resolve('dist/admin/404.html'));
      },
    },
  ],
  server: {
    port: 5173,
    host: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      input: {
        main: resolve('index.html'),
        admin: resolve('admin.html'),
      },
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return;
          if (id.includes('typegpu')) return 'vendor-typegpu';
          if (id.includes('i18next')) return 'vendor-i18n';
          if (id.includes('react-markdown') || id.includes('remark') || id.includes('micromark') || id.includes('mdast') || id.includes('hast')) return 'vendor-markdown';
          if (id.includes('react-icons')) return 'vendor-icons';
          if (id.includes('react-dom') || id.includes('scheduler') || id.includes('/react/')) return 'vendor-react';
          if (id.includes('motion')) return 'vendor-motion';
          if (id.includes('lucide-react')) return 'vendor-lucide';
        },
      },
    },
  },
  base: '/portfolio-cavalcante/',
});