import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://zhongyue.pages.dev',
  build: {
    inlineStylesheets: 'auto',
  },
  server: {
    host: true,
    port: 4321,
  },
});