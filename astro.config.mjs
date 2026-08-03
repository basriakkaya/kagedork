import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
export default defineConfig({
  site: 'https://basriakkaya.github.io',
  base: '/kagedork',
  output: 'static',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
