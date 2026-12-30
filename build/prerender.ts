import type { Plugin } from 'vite'
import { render } from '../src/templates/render'

export const prerender = (): Plugin => ({
  name: 'prerender',
  transformIndexHtml: {
    order: 'pre',
    handler: (html, { filename }) => render(html, filename.endsWith('404.html')),
  },
})
