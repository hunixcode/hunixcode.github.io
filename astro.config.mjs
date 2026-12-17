import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://hunixcode.github.io',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'fr'],
    routing: { prefixDefaultLocale: false },
  },
  // The CSS and the background script are a few kB: inlined, a page needs no extra round trip before it shows.
  build: { inlineStylesheets: 'always' },
  vite: { build: { assetsInlineLimit: 6144 } },
});
