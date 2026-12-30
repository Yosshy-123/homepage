import { profile } from '../data/profile'
import { html } from './html'

const social = () => html`
<link rel="canonical" href="${profile.url}" />
<meta property="og:type" content="website" />
<meta property="og:url" content="${profile.url}" />
<meta property="og:title" content="${profile.title}" />
<meta property="og:description" content="${profile.description}" />
<meta property="og:image" content="${profile.url}og.png" />
<meta name="twitter:card" content="summary_large_image" />`

export const head = (isNotFound: boolean) => html`
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${isNotFound ? 'Page not found' : profile.title}</title>
<meta name="description" content="${profile.description}" />
${isNotFound ? html`<meta name="robots" content="noindex" />` : social()}
<meta name="theme-color" content="#ffffff" />
<link rel="icon" href="/favicon.ico" sizes="32x32" />
<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
<link rel="stylesheet" href="/src/styles/index.css" />`
