// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Must match the custom domain set in the repository's Settings → Pages.
  site: 'https://www.icists.org',
  // Old Squarespace URLs that only redirected or were empty folders.
  redirects: {
    '/about-us': '/what-we-do',
    '/projects': '/icists-kaist-conferences',
    '/graffiti': '/graffiti-startup-festival',
    '/scof': '/scof-2023',
    '/icists-2019': '/icists-kaist-conferences',
  },
});
