import { defineConfig } from 'astro/config';

// scripts/portable.mjs makes generated asset links relative for static hosting.
export default defineConfig({
  site: 'https://kylokuo.github.io',
  output: 'static',
  build: { assets: 'assets' },
});
