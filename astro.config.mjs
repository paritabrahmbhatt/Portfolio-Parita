import { defineConfig } from 'astro/config';

// GitHub Pages serves this repo at https://paritabrahmbhatt.github.io/Portfolio-Parita/
// If the site moves to a repo named paritabrahmbhatt.github.io, or to a custom
// domain, set `site` to the new address and `base` to '/'.
export default defineConfig({
  site: 'https://paritabrahmbhatt.github.io',
  base: '/Portfolio-Parita',
  trailingSlash: 'always',
});
