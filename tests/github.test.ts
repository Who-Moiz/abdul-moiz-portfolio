import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  CACHE_KEY,
  cleanReadmeExcerpt,
  extractNextPageUrl,
  fetchAllGitHubRepos,
  filterAndNormalizeRepos,
  filterAndSortRepos,
  getAvailableLanguages,
  humanizeRepoName,
  loadPortfolioRepos,
  readCachedRepos,
  sanitizeHomepageUrl,
  writeCachedRepos,
  type RawGitHubRepo,
} from '../lib/github.ts'

function createRepo(overrides: Partial<RawGitHubRepo> = {}): RawGitHubRepo {
  return {
    id: Math.floor(Math.random() * 1_000_000),
    name: 'sample-ai-project',
    full_name: 'Who-Moiz/sample-ai-project',
    description: 'A sample AI project.',
    html_url: 'https://github.com/Who-Moiz/sample-ai-project',
    homepage: null,
    language: 'Python',
    topics: ['machine-learning'],
    stargazers_count: 2,
    forks_count: 0,
    archived: false,
    fork: false,
    updated_at: '2026-10-01T12:00:00Z',
    pushed_at: '2026-10-01T12:00:00Z',
    default_branch: 'main',
    private: false,
    ...overrides,
  }
}

function createMemoryStorage() {
  const map = new Map<string, string>()
  return {
    getItem: (key: string) => map.get(key) ?? null,
    setItem: (key: string, value: string) => {
      map.set(key, value)
    },
    dump: () => map,
  }
}

describe('GitHub repo helpers', () => {
  it('humanizes repository names cleanly', () => {
    assert.equal(humanizeRepoName('ai375-visdrone-yolov8'), 'Ai375 Visdrone YOLOv8')
    assert.equal(humanizeRepoName('AI-Handwriting-text-Scribe'), 'AI Handwriting Text Scribe')
    assert.equal(humanizeRepoName('my_nlp_api_tool'), 'My NLP API Tool')
  })

  it('validates homepage URLs safely', () => {
    assert.equal(sanitizeHomepageUrl('https://demo.example.com'), 'https://demo.example.com/')
    assert.equal(sanitizeHomepageUrl('demo.example.com/app'), 'https://demo.example.com/app')
    assert.equal(sanitizeHomepageUrl(''), null)
    assert.equal(sanitizeHomepageUrl('   '), null)
    assert.equal(sanitizeHomepageUrl('javascript:alert(1)'), null)
    assert.equal(sanitizeHomepageUrl('not-a-domain'), null)
  })

  it('extracts rel="next" URL from Link header', () => {
    const header =
      '<https://api.github.com/user/123/repos?page=2>; rel="next", <https://api.github.com/user/123/repos?page=5>; rel="last"'
    assert.equal(
      extractNextPageUrl(header),
      'https://api.github.com/user/123/repos?page=2',
    )
    assert.equal(
      extractNextPageUrl('<https://api.github.com/user/123/repos?page=1>; rel="prev"'),
      null,
    )
    assert.equal(extractNextPageUrl(null), null)
  })

  it('cleans markdown README excerpts', () => {
    const md = [
      '# My Project',
      '![badge](https://img.shields.io/badge/test)',
      '',
      'An **awesome** [computer vision](https://example.com) pipeline using `YOLOv8`.',
      '```bash',
      'python run.py',
      '```',
      'Designed for drone imagery.',
    ].join('\n')

    const excerpt = cleanReadmeExcerpt(md)
    assert.equal(
      excerpt,
      'An awesome computer vision pipeline using YOLOv8. Designed for drone imagery.',
    )
  })
})

describe('Filtering, featured topics, and sorting', () => {
  it('excludes forks, portfolio repo, private repos, and portfolio-hide topic while keeping archived repos', () => {
    const raw: RawGitHubRepo[] = [
      createRepo({ id: 1, name: 'public-ml-app', topics: ['portfolio-featured', 'pytorch'] }),
      createRepo({ id: 2, name: 'forked-repo', fork: true }),
      createRepo({ id: 3, name: 'abdul-moiz-portfolio' }),
      createRepo({ id: 4, name: 'hidden-experiment', topics: ['portfolio-hide'] }),
      createRepo({ id: 5, name: 'private-notes', private: true }),
      createRepo({ id: 6, name: 'legacy-cv', archived: true, topics: ['opencv'] }),
    ]

    const result = filterAndNormalizeRepos(raw)
    assert.deepEqual(
      result.map((r) => r.name),
      ['public-ml-app', 'legacy-cv'],
    )
    assert.equal(result[0].featured, true)
    assert.deepEqual(result[0].topics, ['pytorch'])
    assert.equal(result[1].archived, true)
    assert.equal(result[1].featured, false)
  })

  it('filters by search and language and sorts by stars or updated date', () => {
    const repos = filterAndNormalizeRepos([
      createRepo({
        id: 1,
        name: 'alpha-vision',
        language: 'Python',
        stargazers_count: 10,
        pushed_at: '2026-08-01T00:00:00Z',
        topics: ['yolov8'],
      }),
      createRepo({
        id: 2,
        name: 'beta-dashboard',
        language: 'TypeScript',
        stargazers_count: 2,
        pushed_at: '2026-12-01T00:00:00Z',
        topics: ['nextjs'],
      }),
      createRepo({
        id: 3,
        name: 'gamma-nlp',
        language: 'Python',
        stargazers_count: 5,
        pushed_at: '2026-11-01T00:00:00Z',
        topics: ['transformers'],
      }),
    ])

    assert.deepEqual(getAvailableLanguages(repos), ['Python', 'TypeScript'])
    assert.deepEqual(
      filterAndSortRepos(repos, { sort: 'updated' }).map((r) => r.name),
      ['beta-dashboard', 'gamma-nlp', 'alpha-vision'],
    )
    assert.deepEqual(
      filterAndSortRepos(repos, { sort: 'stars' }).map((r) => r.name),
      ['alpha-vision', 'gamma-nlp', 'beta-dashboard'],
    )
    assert.deepEqual(
      filterAndSortRepos(repos, { language: 'Python', sort: 'stars' }).map((r) => r.name),
      ['alpha-vision', 'gamma-nlp'],
    )
    assert.deepEqual(
      filterAndSortRepos(repos, { search: 'yolov8' }).map((r) => r.name),
      ['alpha-vision'],
    )
  })
})

describe('Pagination, caching, and error handling', () => {
  it('fetches multiple pages when GitHub returns a Link rel="next" header', async () => {
    const calls: string[] = []
    const mockFetch: typeof fetch = async (input) => {
      const url = String(input)
      calls.push(url)
      if (calls.length === 1) {
        return new Response(JSON.stringify([createRepo({ id: 1, name: 'repo-one' })]), {
          status: 200,
          headers: {
            link: '<https://api.github.com/users/Who-Moiz/repos?page=2>; rel="next"',
          },
        })
      }
      return new Response(JSON.stringify([createRepo({ id: 2, name: 'repo-two' })]), {
        status: 200,
      })
    }

    const repos = await fetchAllGitHubRepos('Who-Moiz', mockFetch)
    assert.equal(calls.length, 2)
    assert.deepEqual(
      repos.map((r) => r.name),
      ['repo-one', 'repo-two'],
    )
  })

  it('uses fresh cache, refreshes when expired, and falls back to stale cache on API failure', async () => {
    const storage = createMemoryStorage()
    const cachedRepos = filterAndNormalizeRepos([createRepo({ id: 10, name: 'cached-repo' })])

    writeCachedRepos(storage, cachedRepos, Date.now())
    const freshCheck = readCachedRepos(storage, Date.now())
    assert.equal(freshCheck.isFresh, true)

    let fetchCount = 0
    const failFetch: typeof fetch = async () => {
      fetchCount += 1
      return new Response('rate limited', {
        status: 403,
        headers: { 'x-ratelimit-remaining': '0' },
      })
    }

    // Fresh cache returns without calling fetch
    const fromFresh = await loadPortfolioRepos({ storage, fetchImpl: failFetch })
    assert.equal(fromFresh.fromCache, true)
    assert.equal(fromFresh.stale, false)
    assert.equal(fetchCount, 0)

    // Expired cache triggers fetch and falls back to stale cache on 403 rate limit
    storage.setItem(
      CACHE_KEY,
      JSON.stringify({ fetchedAt: Date.now() - 60 * 60 * 1000, repos: cachedRepos }),
    )
    const fallback = await loadPortfolioRepos({ storage, fetchImpl: failFetch })
    assert.equal(fetchCount, 1)
    assert.equal(fallback.fromCache, true)
    assert.equal(fallback.stale, true)
    assert.equal(fallback.repos[0].name, 'cached-repo')
    assert.match(fallback.error ?? '', /rate limit/i)
  })

  it('throws a clear error when API fails and no cache exists', async () => {
    const storage = createMemoryStorage()
    const failFetch: typeof fetch = async () => new Response('Server Error', { status: 500 })

    await assert.rejects(
      () => loadPortfolioRepos({ storage, fetchImpl: failFetch }),
      /500/,
    )
  })

  it('enriches missing descriptions with README excerpts', async () => {
    const storage = createMemoryStorage()
    const mockFetch: typeof fetch = async (input) => {
      const url = String(input)
      if (url.endsWith('/readme')) {
        return new Response('# Title\n\nBuilt an LSTM model for text generation.', { status: 200 })
      }
      return new Response(
        JSON.stringify([createRepo({ id: 99, name: 'no-desc-repo', description: null })]),
        { status: 200 },
      )
    }

    const result = await loadPortfolioRepos({
      storage,
      fetchImpl: mockFetch,
      forceRefresh: true,
    })
    assert.equal(result.repos[0].descriptionSource, 'readme')
    assert.equal(result.repos[0].description, 'Built an LSTM model for text generation.')
  })
})
