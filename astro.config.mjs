import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://jonasmontero.com',
  integrations: [sitemap()],
  compressHTML: true,
  build: {
    format: 'file'
  }
});
