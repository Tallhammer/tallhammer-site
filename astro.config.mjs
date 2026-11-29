// @ts-check
import { defineConfig } from 'astro/config';

// Served from the custom domain tallhammer.com (public/CNAME), so no base path.
export default defineConfig({
  site: 'https://tallhammer.com',
});
