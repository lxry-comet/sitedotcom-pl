import { glob } from 'glob'
import { createRequire } from 'node:module'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import FullReload from 'vite-plugin-full-reload'
import injectHTML from 'vite-plugin-html-inject'

const require = createRequire(import.meta.url)
const prerender = require('vite-plugin-prerender')

export default defineConfig({
  base: '/',
  root: 'src',
  publicDir: '../public',
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    target: 'chrome76',
    rollupOptions: {
      input: glob.sync('./src/**/*.html'),
    },
    outDir: '../dist',
  },
  plugins: [
    injectHTML(),
    FullReload(['./src/**/**.html']),
    // <--- DODANO WTYCZKĘ PRERENDER:
    prerender({
      staticDir: fileURLToPath(new URL('./dist', import.meta.url)),
      routes: ['/'],
      renderer: new prerender.PuppeteerRenderer({
        headless: true,
        renderAfterElementExists: '#root > *',
      }),
    }),
  ],
});