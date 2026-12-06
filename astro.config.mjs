import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://hunixcode.github.io',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'fr'],
    routing: { prefixDefaultLocale: false },
  },
});
