import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://tizipro.top',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  integrations: [
    sitemap({
      xslURL: '/sitemap.xsl',
      changefreq: 'weekly',
      priority: 0.7,
      lastmod: new Date('2026-12-10'),
      filter: (page) =>
        !page.endsWith('/404/') &&
        !page.endsWith('/404.html'),
    }),
  ],
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
      wrap: true,
    },
  },
});
