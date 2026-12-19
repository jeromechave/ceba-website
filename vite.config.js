import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'node:path'
import { pages } from './pages.config.js'

const root = import.meta.dirname

// base './' makes the built site work from any folder: GitHub Pages
// (https://<user>.github.io/<repo>/) as well as the root of labex-ceba.fr.
export default defineConfig({
  base: process.env.VITE_BASE || './',
  plugins: [vue()],
  resolve: { alias: { '@': resolve(root, 'src') } },
  build: {
    rollupOptions: {
      input: Object.fromEntries(pages.map((p) => [p, resolve(root, `${p}.html`)]))
    }
  }
})
