// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Change to 'https://www.icists.org' once the domain points at GitHub Pages.
  site: 'https://icists.github.io',
  // Old Squarespace URLs that only redirected or were empty folders.
  redirects: {
    '/about-us': '/what-we-do',
    '/projects': '/icists-kaist-conferences',
    '/graffiti': '/graffiti-startup-festival',
    '/scof': '/scof-2023',
    '/icists-2019': '/icists-kaist-conferences',
  },
});
