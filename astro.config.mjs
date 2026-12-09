// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import preact from "@astrojs/preact";
import { unified } from "@astrojs/markdown-remark";
import pagefind from "astro-pagefind";

export default defineConfig({
  markdown: {
    processor: unified({
    }),
  },

  i18n: {
    defaultLocale: 'en',     // The default language used as a fallback
    locales: ['en', 'pt'],    // All supported languages on the site
    routing: {
      prefixDefaultLocale: false    
    }
  },

  site: "https://treeba.eu/",
  integrations: [mdx(), preact(), pagefind()]
});