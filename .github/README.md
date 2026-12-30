# HomePage

[https://yosshy.f5.si/](https://yosshy.f5.si/)

Static pages built with Vite and TypeScript. No JavaScript is shipped to the browser.

```sh
npm install
npm run dev        # local preview
npm run typecheck
npm run build      # output in dist/
```

## Deploy (Cloudflare Pages)

```
Build command:     npm run build
Output directory:  dist
```

| Path | Contents |
| --- | --- |
| `src/data/` | Text and links (`projects.ts` is generated daily) |
| `src/templates/` | HTML, rendered at build time |
| `src/styles/` | Design tokens and the two halves of the page |
| `src/assets/bear.svg` | Logo (copy shape changes into `public/favicon.svg`) |
| `public/` | Icons, social image, headers |

[![Built with Cloudflare](https://workers.cloudflare.com/built-with-cloudflare.svg)](https://cloudflare.com)
