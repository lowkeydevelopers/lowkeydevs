import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.lowkeydevs.com',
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
