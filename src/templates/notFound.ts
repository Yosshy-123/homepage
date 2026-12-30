import { html } from './html'
import { reflection, snow } from './parts'

export const notFound = () => html`
${snow('main', html`
  <h1>404</h1>
  <p class="role">There’s no page at this address.</p>
  <nav><a href="/">Back to the homepage</a></nav>`)}
<div class="water">${reflection}</div>`
