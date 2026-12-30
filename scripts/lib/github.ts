// All GitHub API access for the content-sync script lives in this module.

import { USERNAME, TOKEN, MAX_PROJECTS, REQUEST_TIMEOUT_MS } from './config.ts'
import type { Project } from '../../src/types/project.ts'

interface PinnedResponse {
  errors?: unknown
  data?: {
    user?: {
      pinnedItems?: { nodes: ({ name: string; description: string | null; url: string; isFork: boolean } | null)[] }
    }
  }
}

interface RestRepo {
  name: string
  description: string | null
  html_url: string
  fork: boolean
  archived: boolean
  stargazers_count: number
  pushed_at: string
}

const API_HEADERS = {
  Accept: 'application/vnd.github+json',
  'X-GitHub-Api-Version': '2022-11-28',
  // The GitHub REST API requires a User-Agent header on every request.
  'User-Agent': 'homepage-update-content-script',
  ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}),
}

/** Fetch JSON from `url`, aborting if the request hangs longer than REQUEST_TIMEOUT_MS. */
async function fetchJson<T>(url: string, options: RequestInit = {}): Promise<T> {
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

  try {
    const response = await fetch(url, { ...options, signal: controller.signal })

    if (!response.ok) {
      const body = await response.text().catch(() => '')
      throw new Error(`Request to ${url} failed: ${response.status} ${response.statusText}\n${body}`)
    }

    return (await response.json()) as T
  } finally {
    clearTimeout(timeoutId)
  }
}

/** Defence in depth: only ever accept links that actually point at github.com. */
function isGitHubUrl(url: string) {
  try {
    return new URL(url).hostname === 'github.com'
  } catch {
    return false
  }
}

function toProject(title: string, description: string | null, href: string): Project {
  return {
    title,
    description: description?.trim() || `See the ${title} repository for details.`,
    href,
  }
}

/** The user's actual pinned repositories, via the GraphQL API. Requires a token. */
async function fetchPinnedRepos() {
  if (!TOKEN) return null

  const query = /* GraphQL */ `
    query PinnedRepos($login: String!) {
      user(login: $login) {
        pinnedItems(first: 10, types: [REPOSITORY]) {
          nodes {
            ... on Repository {
              name
              description
              url
              isFork
            }
          }
        }
      }
    }
  `

  const data = await fetchJson<PinnedResponse>('https://api.github.com/graphql', {
    method: 'POST',
    headers: { ...API_HEADERS, 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables: { login: USERNAME } }),
  })

  if (data.errors) {
    throw new Error(`GraphQL error: ${JSON.stringify(data.errors)}`)
  }

  const nodes = data?.data?.user?.pinnedItems?.nodes ?? []

  return nodes
    .flatMap((repo) =>
      repo && !repo.isFork && isGitHubUrl(repo.url) ? [toProject(repo.name, repo.description, repo.url)] : [],
    )
}

/** Fallback: the most-starred, most-recently-pushed public repos the user owns. */
async function fetchTopOwnedRepos() {
  const repos = await fetchJson<RestRepo[]>(
    `https://api.github.com/users/${USERNAME}/repos?type=owner&sort=pushed&per_page=100`,
    { headers: API_HEADERS },
  )

  return repos
    .filter((repo) => !repo.fork && !repo.archived && isGitHubUrl(repo.html_url))
    .sort((a, b) => {
      if (b.stargazers_count !== a.stargazers_count) {
        return b.stargazers_count - a.stargazers_count
      }
      return new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime()
    })
    .slice(0, MAX_PROJECTS)
    .map((repo) => toProject(repo.name, repo.description, repo.html_url))
}

/**
 * Resolve the list of projects to publish: prefer the user's real pinned
 * repositories, falling back to their most notable owned repos if pinned
 * items can't be fetched (e.g. no token available).
 */
export async function fetchProjects(): Promise<Project[]> {
  try {
    const pinned = await fetchPinnedRepos()
    if (pinned && pinned.length > 0) {
      return pinned.slice(0, MAX_PROJECTS)
    }
  } catch (error) {
    console.warn(`Could not fetch pinned repos via GraphQL, falling back to REST API.\n${error instanceof Error ? error.message : error}`)
  }

  return fetchTopOwnedRepos()
}
