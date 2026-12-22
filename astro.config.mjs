import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import sitemap from '@astrojs/sitemap';

// Every page is still prerendered to static HTML. The Node adapter exists for
// one route only, /api/contact, which opts out with `prerender = false`
// because sending mail needs the SMTP password at runtime.
export default defineConfig({
  output: 'static',
  adapter: node({ mode: 'standalone' }),
  site: 'https://jonasmontero.com',
  integrations: [sitemap({ filter: (page) => !/\/contact\/(sent|error)/.test(page) })],
  compressHTML: true,
  // Astro's built-in check compares the Origin header with the URL it rebuilds
  // from the proxy headers, which breaks behind Cloudflare plus Coolify's proxy
  // whenever one hop speaks plain http. The route does its own check against a
  // fixed list instead (src/pages/api/contact.ts), which does not depend on it.
  security: { checkOrigin: false },
  // 'directory' (contact/index.html) because the Node server resolves /contact
  // to a folder index but never to contact.html.
  build: {
    format: 'directory'
  }
});
