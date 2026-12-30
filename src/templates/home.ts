import { externalLinks } from '../data/externalLinks'
import { profile } from '../data/profile'
import { projects } from '../data/projects'
import type { Project } from '../types/project'
import { html } from './html'
import { externalLink, reflection, snow } from './parts'

const projectRow = ({ title, description, href }: Project) => html`
<li>${externalLink(href, html`<h3>${title}</h3><p>${description}</p>`)}</li>`

export const home = () => html`
${snow('header', html`
  <h1>${profile.name}</h1>
  <p class="role">${profile.role}</p>
  <p class="bio">${profile.bio.join(' ')}</p>
  <nav aria-label="Profiles">
    ${externalLinks.map(({ label, url }) => externalLink(url, html`${label}`))}
  </nav>`)}
<div class="water">
  ${reflection}
  <main class="work wrap" aria-labelledby="work-heading">
    <h2 id="work-heading">Things I’ve built</h2>
    <ul>${projects.map(projectRow)}</ul>
  </main>
  <footer class="wrap">© ${profile.copyrightYear} ${profile.name}</footer>
</div>`
