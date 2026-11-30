import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://wolfflogic.com',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'always' }, // CSS in the page: no render-blocking request
  integrations: [mdx(), sitemap({ filter: (page) => !page.includes('/es/') })], // add /es/ back when it launches
});
