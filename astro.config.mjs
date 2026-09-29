import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  output: 'static',
  site: 'https://jonasmontero.com',
  integrations: [sitemap()],
  compressHTML: true,
  build: {
    format: 'file'
  }
});
