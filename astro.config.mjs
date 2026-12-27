// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // The GitHub Pages URL. The repo is named nathanjml.github.io, so the site
  // is served from the root and needs no `base`.
  site: 'https://nathanjml.github.io',

  integrations: [react()],

  vite: {
    plugins: [tailwindcss()],
  },
});
