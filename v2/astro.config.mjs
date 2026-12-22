import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://lumikk3.github.io',
  build: {
    inlineStylesheets: 'auto',
  },
  server: {
    host: true,
    port: 4321,
  },
});