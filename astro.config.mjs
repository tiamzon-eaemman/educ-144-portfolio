// @ts-check
import { defineConfig } from 'astro/config';

// For GitHub Pages project sites set BASE_PATH=/<repo-name>/ and SITE_URL at build time.
// Vercel / Netlify: leave both unset.
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
