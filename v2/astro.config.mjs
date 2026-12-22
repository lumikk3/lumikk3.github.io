import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://zhongyue.3634466429.workers.dev',
  build: {
    inlineStylesheets: 'auto',
  },
  server: {
    host: true,
    port: 4321,
  },
});