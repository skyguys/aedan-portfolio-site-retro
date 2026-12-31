// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from "@tailwindcss/vite";

import react from "@astrojs/react";
import mdx from '@astrojs/mdx';

import remarkDirective from "remark-directive";
import remarkSection from "./src/plugins/remark-section.js";
import { unified } from "@astrojs/markdown-remark";

// https://astro.build/config
export default defineConfig({
  site: 'https://aedanmagsombol.com',
  base: '/',

  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    processor: unified({
      remarkPlugins: [
        remarkDirective,
        remarkSection,
      ],
    }),
  },

  integrations: [react(), mdx(), ],
});