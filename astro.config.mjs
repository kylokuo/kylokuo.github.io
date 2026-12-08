import { defineConfig } from 'astro/config';

// scripts/portable.mjs makes generated asset links relative for static hosting.
export default defineConfig({
  site: 'https://kylokuo.github.io',
  output: 'static',
  i18n: { defaultLocale: 'zh', locales: ['zh', 'en'], routing: { prefixDefaultLocale: false } },
  build: { assets: 'assets' },
});
