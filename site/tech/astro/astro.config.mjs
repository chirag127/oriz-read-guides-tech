import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { AstroPWAIntegration } from '@vite-pwa/astro';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
const B = '/read/blog/tech/';
export default defineConfig({
  site: 'https://oriz.in', base: B, trailingSlash: 'always', output: 'static',
  build: { format: 'directory' },
  markdown: { remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex] },
  integrations: [mdx(), react(), AstroPWAIntegration({
    registerType: 'autoUpdate',
    manifest: { name: 'Oriz Tech', short_name: 'Oriz Tech', id: B, start_url: B, scope: B, display: 'standalone', lang: 'en-IN',
      description: 'Plain tech guides for India.', background_color: '#ffffff', theme_color: '#171717',
      icons: [
        { src: `${B}icons/pwa-192.png`, sizes: '192x192', type: 'image/png', purpose: 'any' },
        { src: `${B}icons/pwa-512.png`, sizes: '512x512', type: 'image/png', purpose: 'any' },
        { src: `${B}icons/pwa-512-maskable.png`, sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ] },
    workbox: { globPatterns: ['**/*.{js,css,html,svg,png,woff2}'], navigateFallback: null, maximumFileSizeToCacheInBytes: 3 * 1024 * 1024 },
  })],
  vite: {
    plugins: [tailwindcss()],
    // Prerender must not resolve the search renderer from the sibling Next root.
    environments: {
      prerender: { resolve: { noExternal: ['@chirag127/oriz-search'] } },
    },
  },
});
