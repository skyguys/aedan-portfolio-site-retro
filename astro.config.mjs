// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from "@tailwindcss/vite";

import react from "@astrojs/react";

// https://astro.build/config
export default defineConfig({
  // site: 'https://aedanmagsombol.com',
  base: '/aedan-portfolio-site-retro',

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [react()],
});