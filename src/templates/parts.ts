import { html, Html } from './html'

export const externalLink = (href: string, content: Html) => html`<a href="${href}" target="_blank" rel="noopener noreferrer">${content}<span class="visually-hidden"> (opens in a new tab)</span></a>`

// width and height match the file, so the page doesn't shift while it loads.
const bear = (className: string) =>
  html`<img class="${className}" src="/src/assets/bear.svg" width="1372" height="810" alt="" />`

/** The snowfield, with the bear standing on its bottom edge. */
export const snow = (tag: 'header' | 'main', intro: Html) => html`
<${tag} class="snow">
  <div class="intro wrap">${intro}</div>
  ${bear('bear')}
</${tag}>`

export const reflection = bear('reflection')
