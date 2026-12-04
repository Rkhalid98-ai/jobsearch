// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://landedby.com',
  devToolbar: { enabled: false },
  build: {
    // Small pages: inline the CSS so the first paint needs one request.
    inlineStylesheets: 'always',
  },
});
