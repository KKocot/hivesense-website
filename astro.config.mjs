// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  compressHTML: true,
  vite: {
    build: {
      // Keeps -webkit-backdrop-filter in minified CSS for Safari below 18
      cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4', 'ios16.4']
    }
  }
});
