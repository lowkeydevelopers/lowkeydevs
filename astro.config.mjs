import { defineConfig } from 'astro/config';

export default defineConfig({
  site: process.env.SITE_URL || 'https://lkdf.vercel.app',
  compressHTML: true,
  build: {
    inlineStylesheets: 'auto',
  },
  image: {
    responsiveStyles: false,
  },
  vite: {
    build: {
      cssMinify: true,
    },
  },
});
