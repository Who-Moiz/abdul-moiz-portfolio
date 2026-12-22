export interface RawGitHubRepo {
  id: number
  name: string
  full_name: string
  description: string | null
  html_url: string
  homepage: string | null
  language: string | null
  topics?: string[]
  stargazers_count: number
  forks_count: number
  archived: boolean
  fork: boolean
  updated_at: string
  pushed_at?: string
  default_branch?: string
  private?: boolean
}

export interface PortfolioRepo {
  id: number
  name: string
  displayName: string
  description: string
  descriptionSource: 'github' | 'readme' | 'none'
  htmlUrl: string
  homepageUrl: string | null
  language: string | null
  topics: string[]
  stars: number
  forks: number
  archived: boolean
  featured: boolean
  updatedAt: string
  defaultBranch: string
}

export interface GitHubCachePayload {
  fetchedAt: number
  repos: PortfolioRepo[]
}

export type SortMode = 'updated' | 'stars'

export const GITHUB_API_BASE = 'https://api.github.com'
export const DEFAULT_GITHUB_USERNAME = 'Who-Moiz'
export const DEFAULT_PORTFOLIO_REPO = 'abdul-moiz-portfolio'
export const CACHE_KEY = 'abdul_moiz_github_repos_v1'
export const CACHE_TTL_MS = 30 * 60 * 1000 // 30 minutes
export const MAX_README_FALLBACK_FETCHES = 6

export function humanizeRepoName(name: string): string {
  return name
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase())
    .replace(/\bAi\b/g, 'AI')
    .replace(/\bMl\b/g, 'ML')
    .replace(/\bNlp\b/g, 'NLP')
    .replace(/\bLstm\b/g, 'LSTM')
    .replace(/\bRnn\b/g, 'RNN')
    .replace(/\bOcr\b/g, 'OCR')
    .replace(/\bTrocr\b/g, 'TrOCR')
    .replace(/\bYolov8\b/gi, 'YOLOv8')
    .replace(/\bApi\b/g, 'API')
}

export function sanitizeHomepageUrl(homepage: string | null | undefined): string | null {
  if (!homepage) return null
  const trimmed = homepage.trim()
  if (!trimmed) return null
  try {
    const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`
    const parsed = new URL(candidate)
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null
    if (!parsed.hostname || !parsed.hostname.includes('.')) return null
    return parsed.toString()
  } catch {
    return null
  }
}

export function extractNextPageUrl(linkHeader: string | null): string | null {
  if (!linkHeader) return null
  const parts = linkHeader.split(',')
  for (const part of parts) {
    const match = part.match(/<([^>]+)>\s*;\s*rel="next"/)
    if (match?.[1]) return match[1]
  }
  return null
}

export function cleanReadmeExcerpt(markdown: string, maxLength = 170): string {
  const withoutCodeBlocks = markdown.replace(/```[\s\S]*?```/g, ' ')
  const lines = withoutCodeBlocks
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => {
      if (!line) return false
      if (line.startsWith('#')) return false
      if (line.startsWith('![')) return false
      if (line.startsWith('[![') || line.startsWith('[![')) return false
      if (line.startsWith('<')) return false
      if (/^[-*_]{3,}$/.test(line)) return false
      if (line.startsWith('|')) return false
      return true
    })

  const joined = lines
    .join(' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[`*_~>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()

  if (!joined) return ''
  if (joined.length <= maxLength) return joined
  const truncated = joined.slice(0, maxLength)
  const lastSpace = truncated.lastIndexOf(' ')
  return `${(lastSpace > 60 ? truncated.slice(0, lastSpace) : truncated).trim()}…`
}

export function filterAndNormalizeRepos(
  rawRepos: RawGitHubRepo[],
  portfolioRepoName = DEFAULT_PORTFOLIO_REPO,
): PortfolioRepo[] {
  const excludedName = portfolioRepoName.toLowerCase()

  return rawRepos
    .filter((repo) => {
      if (repo.private) return false
      if (repo.fork) return false
      if (repo.name.toLowerCase() === excludedName) return false
      const topics = (repo.topics ?? []).map((t) => t.toLowerCase())
      if (topics.includes('portfolio-hide')) return false
      return true
    })
    .map((repo) => {
      const topics = (repo.topics ?? []).map((t) => t.toLowerCase())
      const trimmedDesc = repo.description?.trim() ?? ''
      const visibleTopics = topics.filter(
        (t) => t !== 'portfolio-featured' && t !== 'portfolio-hide',
      )

      return {
        id: repo.id,
        name: repo.name,
        displayName: humanizeRepoName(repo.name),
        description: trimmedDesc,
        descriptionSource: trimmedDesc ? 'github' : 'none',
        htmlUrl: repo.html_url,
        homepageUrl: sanitizeHomepageUrl(repo.homepage),
        language: repo.language || null,
        topics: visibleTopics,
        stars: repo.stargazers_count ?? 0,
        forks: repo.forks_count ?? 0,
        archived: Boolean(repo.archived),
        featured: topics.includes('portfolio-featured'),
        updatedAt: repo.pushed_at || repo.updated_at,
        defaultBranch: repo.default_branch || 'main',
      }
    })
}

export function filterAndSortRepos(
  repos: PortfolioRepo[],
  options: {
    search?: string
    language?: string
    sort?: SortMode
  } = {},
): PortfolioRepo[] {
  const query = (options.search ?? '').trim().toLowerCase()
  const lang = (options.language ?? 'all').toLowerCase()
  const sort = options.sort ?? 'updated'

  const filtered = repos.filter((repo) => {
    if (lang !== 'all') {
      const repoLang = (repo.language ?? '').toLowerCase()
      if (repoLang !== lang) return false
    }
    if (!query) return true
    const haystack = [
      repo.name,
      repo.displayName,
      repo.description,
      repo.language ?? '',
      ...repo.topics,
    ]
      .join(' ')
      .toLowerCase()
    return haystack.includes(query)
  })

  return filtered.sort((a, b) => {
    if (sort === 'stars' && b.stars !== a.stars) {
      return b.stars - a.stars
    }
    return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  })
}

export function getAvailableLanguages(repos: PortfolioRepo[]): string[] {
  const counts = new Map<string, number>()
  for (const repo of repos) {
    if (!repo.language) continue
    counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1)
  }
  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([lang]) => lang)
}

export function readCachedRepos(
  storage: Pick<Storage, 'getItem'> | undefined,
  now = Date.now(),
  ttlMs = CACHE_TTL_MS,
): { payload: GitHubCachePayload | null; isFresh: boolean } {
  if (!storage) return { payload: null, isFresh: false }
  try {
    const raw = storage.getItem(CACHE_KEY)
    if (!raw) return { payload: null, isFresh: false }
    const parsed = JSON.parse(raw) as GitHubCachePayload
    if (!parsed || !Array.isArray(parsed.repos) || typeof parsed.fetchedAt !== 'number') {
      return { payload: null, isFresh: false }
    }
    return {
      payload: parsed,
      isFresh: now - parsed.fetchedAt < ttlMs,
    }
  } catch {
    return { payload: null, isFresh: false }
  }
}

export function writeCachedRepos(
  storage: Pick<Storage, 'setItem'> | undefined,
  repos: PortfolioRepo[],
  now = Date.now(),
): void {
  if (!storage) return
  try {
    const payload: GitHubCachePayload = { fetchedAt: now, repos }
    storage.setItem(CACHE_KEY, JSON.stringify(payload))
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

export async function fetchAllGitHubRepos(
  username = DEFAULT_GITHUB_USERNAME,
  fetchImpl: typeof fetch = fetch,
  signal?: AbortSignal,
): Promise<RawGitHubRepo[]> {
  const allRepos: RawGitHubRepo[] = []
  let nextUrl: string | null =
    `${GITHUB_API_BASE}/users/${encodeURIComponent(username)}/repos?type=owner&sort=updated&direction=desc&per_page=100`
  let safetyCounter = 0

  while (nextUrl && safetyCounter < 20) {
    safetyCounter += 1
    const response = await fetchImpl(nextUrl, {
      headers: {
        Accept: 'application/vnd.github+json',
      },
      signal,
    })

    if (!response.ok) {
      if (response.status === 403 || response.status === 429) {
        const remaining = response.headers.get('x-ratelimit-remaining')
        if (remaining === '0' || response.status === 429) {
          throw new Error('GitHub API rate limit reached. Showing cached projects if available.')
        }
      }
      throw new Error(`GitHub API responded with status ${response.status}.`)
    }

    const pageData = (await response.json()) as unknown
    if (!Array.isArray(pageData)) {
      throw new Error('Unexpected GitHub API response format.')
    }

    allRepos.push(...(pageData as RawGitHubRepo[]))
    const linkHeader = response.headers.get('link')
    const linkNext = extractNextPageUrl(linkHeader)
    nextUrl = linkNext
  }

  return allRepos
}

export async function fetchReadmeExcerpt(
  username: string,
  repoName: string,
  fetchImpl: typeof fetch = fetch,
  signal?: AbortSignal,
): Promise<string> {
  try {
    const response = await fetchImpl(
      `${GITHUB_API_BASE}/repos/${encodeURIComponent(username)}/${encodeURIComponent(repoName)}/readme`,
      {
        headers: {
          Accept: 'application/vnd.github.raw+json',
        },
        signal,
      },
    )
    if (!response.ok) return ''
    const markdown = await response.text()
    return cleanReadmeExcerpt(markdown)
  } catch {
    return ''
  }
}

export async function enrichMissingDescriptions(
  repos: PortfolioRepo[],
  username = DEFAULT_GITHUB_USERNAME,
  fetchImpl: typeof fetch = fetch,
  signal?: AbortSignal,
): Promise<PortfolioRepo[]> {
  const candidates = repos.filter((r) => r.descriptionSource === 'none').slice(0, MAX_README_FALLBACK_FETCHES)
  if (candidates.length === 0) return repos

  const excerpts = new Map<number, string>()
  await Promise.all(
    candidates.map(async (repo) => {
      const excerpt = await fetchReadmeExcerpt(username, repo.name, fetchImpl, signal)
      if (excerpt) excerpts.set(repo.id, excerpt)
    }),
  )

  return repos.map((repo) => {
    const excerpt = excerpts.get(repo.id)
    if (!excerpt) return repo
    return {
      ...repo,
      description: excerpt,
      descriptionSource: 'readme',
    }
  })
}

export async function loadPortfolioRepos(options: {
  username?: string
  portfolioRepoName?: string
  forceRefresh?: boolean
  fetchImpl?: typeof fetch
  storage?: Pick<Storage, 'getItem' | 'setItem'>
  signal?: AbortSignal
} = {}): Promise<{
  repos: PortfolioRepo[]
  fetchedAt: number
  fromCache: boolean
  stale: boolean
  error?: string
}> {
  const username = options.username ?? DEFAULT_GITHUB_USERNAME
  const portfolioRepoName = options.portfolioRepoName ?? DEFAULT_PORTFOLIO_REPO
  const fetchImpl = options.fetchImpl ?? fetch
  const storage =
    options.storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined)

  const cached = readCachedRepos(storage)
  if (!options.forceRefresh && cached.payload && cached.isFresh) {
    return {
      repos: cached.payload.repos,
      fetchedAt: cached.payload.fetchedAt,
      fromCache: true,
      stale: false,
    }
  }

  try {
    const raw = await fetchAllGitHubRepos(username, fetchImpl, options.signal)
    const normalized = filterAndNormalizeRepos(raw, portfolioRepoName)
    const enriched = await enrichMissingDescriptions(normalized, username, fetchImpl, options.signal)
    const now = Date.now()
    writeCachedRepos(storage, enriched, now)
    return {
      repos: enriched,
      fetchedAt: now,
      fromCache: false,
      stale: false,
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to load GitHub repositories.'
    if (cached.payload && cached.payload.repos.length > 0) {
      return {
        repos: cached.payload.repos,
        fetchedAt: cached.payload.fetchedAt,
        fromCache: true,
        stale: true,
        error: message,
      }
    }
    throw new Error(message)
  }
}

export const LANGUAGE_COLORS: Record<string, string> = {
  Python: '#3572A5',
  TypeScript: '#3178C6',
  JavaScript: '#F1E05A',
  'Jupyter Notebook': '#DA5B0B',
  'C++': '#F34B7D',
  C: '#555555',
  HTML: '#E34C26',
  CSS: '#563D7C',
  Shell: '#89E051',
  SQL: '#E38C00',
  Go: '#00ADD8',
  Rust: '#DEA584',
}

export function formatRelativeDate(isoDate: string): string {
  const date = new Date(isoDate)
  if (Number.isNaN(date.getTime())) return 'Recently'
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date)
}
