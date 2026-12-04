import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://tigraphingcalculator.com',
  output: 'static',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (url) => !new URL(url).pathname.startsWith('/tools/frame/') })],
});
