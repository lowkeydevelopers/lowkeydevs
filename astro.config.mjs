import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://lowkeydevs.com',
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
