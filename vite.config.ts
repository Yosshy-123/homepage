import { defineConfig } from 'vite'
import { prerender } from './build/prerender'

export default defineConfig({
  plugins: [prerender()],
  build: {
    // The CSP only allows same-origin files, so nothing may be inlined as a data: URL.
    assetsInlineLimit: 0,
    rollupOptions: { input: ['index.html', '404.html'] },
  },
})
