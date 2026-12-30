import { defineConfig } from 'vite'
import { render } from './src/templates/render'

export default defineConfig({
  plugins: [
    {
      name: 'prerender',
      transformIndexHtml: {
        order: 'pre',
        handler: (html, ctx) => render(html, ctx.filename.endsWith('404.html')),
      },
    },
  ],
  build: {
    assetsInlineLimit: 0,
    rollupOptions: { input: ['index.html', '404.html'] },
  },
})
