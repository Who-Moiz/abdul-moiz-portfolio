'use client'

import { motion } from 'framer-motion'
import {
  AlertCircle,
  Archive,
  ArrowUpRight,
  Clock,
  ExternalLink,
  FolderGit2,
  RefreshCw,
  Search,
  Sparkles,
  Star,
} from 'lucide-react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { GithubIcon } from '@/components/brand-icons'
import { SectionHeading } from '@/components/reveal'
import {
  DEFAULT_GITHUB_USERNAME,
  LANGUAGE_COLORS,
  filterAndSortRepos,
  formatRelativeDate,
  getAvailableLanguages,
  loadPortfolioRepos,
  type PortfolioRepo,
  type SortMode,
} from '@/lib/github'
import { cn } from '@/lib/utils'

function ProjectCard({
  repo,
  index,
  featured = false,
}: {
  repo: PortfolioRepo
  index: number
  featured?: boolean
}) {
  const langColor = repo.language
    ? LANGUAGE_COLORS[repo.language] ?? '#657286'
    : null
  const visibleTopics = repo.topics.slice(0, 4)
  const remainingTopics = Math.max(0, repo.topics.length - visibleTopics.length)

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.42,
        delay: Math.min(index * 0.05, 0.25),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn(
        'card-lift group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border bg-card p-6 shadow-xs',
        featured
          ? 'border-accent-blue/35 ring-1 ring-accent-blue/12'
          : 'border-border',
      )}
    >
      {featured && (
        <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-brand-gradient" />
      )}

      <div>
        {/* Top metadata row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className={cn(
                'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors',
                featured
                  ? 'bg-brand-gradient text-white'
                  : 'bg-accent-blue/10 text-accent-blue group-hover:bg-accent-blue group-hover:text-white',
              )}
            >
              <FolderGit2 className="h-4.5 w-4.5" />
            </span>

            <div className="min-w-0">
              {repo.language && (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: langColor ?? '#657286' }}
                  />
                  {repo.language}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {featured && (
              <span className="inline-flex items-center gap-1 rounded-full bg-accent-blue/10 px-2.5 py-0.5 text-[11px] font-semibold text-accent-blue">
                <Sparkles className="h-3 w-3" />
                Featured
              </span>
            )}
            {repo.archived && (
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
                <Archive className="h-3 w-3" />
                Archived
              </span>
            )}
            <span
              className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-2.5 py-0.5 text-xs font-medium text-muted-foreground"
              aria-label={`${repo.stars} stars`}
            >
              <Star className="h-3 w-3 text-amber-500" />
              {repo.stars}
            </span>
          </div>
        </div>

        {/* Title & slug */}
        <h3 className="mt-4 text-lg font-bold leading-snug text-foreground transition-colors group-hover:text-accent-blue">
          <a
            href={repo.htmlUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-start gap-1"
          >
            <span>{repo.displayName}</span>
          </a>
        </h3>
        <p className="mt-0.5 truncate font-mono text-[11px] text-muted-foreground">
          {repo.name}
        </p>

        {/* Description */}
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {repo.description || 'No description provided on GitHub yet.'}
        </p>

        {repo.descriptionSource === 'readme' && (
          <p className="mt-1.5 text-[11px] font-medium text-accent-teal">
            Excerpt from repository README
          </p>
        )}

        {/* Topics */}
        {visibleTopics.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {visibleTopics.map((topic) => (
              <span
                key={topic}
                className="rounded-md border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-foreground/80"
              >
                {topic}
              </span>
            ))}
            {remainingTopics > 0 && (
              <span className="rounded-md border border-border bg-secondary px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
                +{remainingTopics}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Footer row */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
        <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
          <Clock className="h-3.5 w-3.5" />
          Updated {formatRelativeDate(repo.updatedAt)}
        </span>

        <div className="flex items-center gap-2">
          {repo.homepageUrl && (
            <a
              href={repo.homepageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg bg-accent-teal/12 px-2.5 py-1.5 text-xs font-semibold text-teal-800 transition-colors hover:bg-accent-teal hover:text-white"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Live Demo
            </a>
          )}
          <a
            href={repo.htmlUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-accent-blue/50 hover:text-accent-blue"
          >
            <GithubIcon className="h-3.5 w-3.5" />
            Code
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>
      </div>
    </motion.article>
  )
}

function ProjectSkeleton() {
  return (
    <div className="flex h-64 flex-col justify-between rounded-2xl border border-border bg-card p-6">
      <div>
        <div className="flex items-center justify-between">
          <div className="h-9 w-9 animate-pulse rounded-xl bg-secondary" />
          <div className="h-6 w-14 animate-pulse rounded-full bg-secondary" />
        </div>
        <div className="mt-4 h-5 w-3/4 animate-pulse rounded bg-secondary" />
        <div className="mt-2 h-3 w-1/3 animate-pulse rounded bg-secondary" />
        <div className="mt-4 space-y-2">
          <div className="h-3.5 w-full animate-pulse rounded bg-secondary" />
          <div className="h-3.5 w-5/6 animate-pulse rounded bg-secondary" />
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-border pt-4">
        <div className="h-3.5 w-28 animate-pulse rounded bg-secondary" />
        <div className="h-7 w-16 animate-pulse rounded-lg bg-secondary" />
      </div>
    </div>
  )
}

export function Projects() {
  const [repos, setRepos] = useState<PortfolioRepo[]>([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [warning, setWarning] = useState<string | null>(null)
  const [fetchedAt, setFetchedAt] = useState<number | null>(null)

  const [search, setSearch] = useState('')
  const [language, setLanguage] = useState('all')
  const [sort, setSort] = useState<SortMode>('updated')

  const loadRepos = useCallback(async (forceRefresh = false) => {
    if (forceRefresh) {
      setRefreshing(true)
    } else {
      setLoading(true)
    }
    setError(null)
    setWarning(null)

    try {
      const result = await loadPortfolioRepos({
        username: DEFAULT_GITHUB_USERNAME,
        forceRefresh,
      })
      setRepos(result.repos)
      setFetchedAt(result.fetchedAt)
      if (result.stale && result.error) {
        setWarning(result.error)
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not load repositories from GitHub.',
      )
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }, [])

  useEffect(() => {
    void loadRepos(false)
  }, [loadRepos])

  const languages = useMemo(() => getAvailableLanguages(repos), [repos])

  const featuredRepos = useMemo(
    () =>
      filterAndSortRepos(
        repos.filter((r) => r.featured),
        { sort },
      ),
    [repos, sort],
  )

  const filteredRepos = useMemo(
    () => filterAndSortRepos(repos, { search, language, sort }),
    [repos, search, language, sort],
  )

  const hasActiveFilters = search.trim() !== '' || language !== 'all'

  return (
    <section id="projects" className="relative bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Dynamic GitHub Projects"
          title="Live from my GitHub"
          description={`Automatically discovered from github.com/${DEFAULT_GITHUB_USERNAME}. New public repositories appear here without code changes.`}
        />

        {/* Control Bar */}
        <div className="mb-8 rounded-2xl border border-border bg-card p-4 shadow-xs sm:p-5">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            {/* Search */}
            <div className="relative flex-1 md:max-w-sm">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search repositories, topics, or tech..."
                aria-label="Search repositories"
                className="h-10 w-full rounded-xl border border-border bg-background pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent-blue focus:outline-none focus:ring-2 focus:ring-accent-blue/20"
              />
            </div>

            {/* Sort + Refresh */}
            <div className="flex flex-wrap items-center gap-2">
              <div
                role="group"
                aria-label="Sort repositories"
                className="inline-flex rounded-xl border border-border bg-background p-1"
              >
                <button
                  type="button"
                  onClick={() => setSort('updated')}
                  className={cn(
                    'rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors',
                    sort === 'updated'
                      ? 'bg-navy text-white shadow-xs'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  Recently Updated
                </button>
                <button
                  type="button"
                  onClick={() => setSort('stars')}
                  className={cn(
                    'rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors',
                    sort === 'stars'
                      ? 'bg-navy text-white shadow-xs'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  Most Stars
                </button>
              </div>

              <button
                type="button"
                onClick={() => void loadRepos(true)}
                disabled={loading || refreshing}
                aria-label="Refresh repositories from GitHub"
                className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-border bg-background px-3 text-xs font-semibold text-foreground transition-colors hover:border-accent-blue/50 hover:text-accent-blue disabled:opacity-50"
              >
                <RefreshCw
                  className={cn('h-3.5 w-3.5', refreshing && 'animate-spin')}
                />
                <span className="hidden sm:inline">Refresh</span>
              </button>
            </div>
          </div>

          {/* Language filter pills & sync status */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3.5">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setLanguage('all')}
                className={cn(
                  'rounded-full border px-3 py-1 text-xs font-semibold transition-colors',
                  language === 'all'
                    ? 'border-accent-blue bg-accent-blue text-white'
                    : 'border-border bg-background text-muted-foreground hover:border-accent-blue/40 hover:text-foreground',
                )}
              >
                All ({repos.length})
              </button>
              {languages.map((lang) => {
                const count = repos.filter((r) => r.language === lang).length
                return (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setLanguage(lang)}
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors',
                      language.toLowerCase() === lang.toLowerCase()
                        ? 'border-accent-blue bg-accent-blue text-white'
                        : 'border-border bg-background text-muted-foreground hover:border-accent-blue/40 hover:text-foreground',
                    )}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{
                        backgroundColor:
                          language.toLowerCase() === lang.toLowerCase()
                            ? '#FFFFFF'
                            : LANGUAGE_COLORS[lang] ?? '#657286',
                      }}
                    />
                    {lang} ({count})
                  </button>
                )
              })}
            </div>

            {fetchedAt && (
              <p className="text-[11px] text-muted-foreground">
                Showing {filteredRepos.length} of {repos.length} public repos · Cached 30m
              </p>
            )}
          </div>
        </div>

        {/* Stale cache warning */}
        {warning && (
          <div
            role="status"
            className="mb-6 flex items-center gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900"
          >
            <AlertCircle className="h-4 w-4 shrink-0 text-amber-600" />
            <span>{warning}</span>
          </div>
        )}

        {/* Loading state */}
        {loading && (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, idx) => (
              <ProjectSkeleton key={idx} />
            ))}
          </div>
        )}

        {/* Error state */}
        {!loading && error && (
          <div
            role="alert"
            className="rounded-2xl border border-red-200 bg-white p-10 text-center shadow-xs"
          >
            <AlertCircle className="mx-auto h-10 w-10 text-red-500" />
            <h3 className="mt-4 text-lg font-bold text-foreground">
              Unable to load GitHub repositories
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
              {error}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => void loadRepos(true)}
                className="inline-flex items-center gap-2 rounded-xl bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-elevated"
              >
                <RefreshCw className="h-4 w-4" />
                Try Again
              </button>
              <a
                href={`https://github.com/${DEFAULT_GITHUB_USERNAME}?tab=repositories`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-accent-blue/50"
              >
                <GithubIcon className="h-4 w-4" />
                View on GitHub
              </a>
            </div>
          </div>
        )}

        {/* Featured Repositories (only if repos have portfolio-featured topic) */}
        {!loading && !error && featuredRepos.length > 0 && !hasActiveFilters && (
          <div className="mb-10">
            <div className="mb-4 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-accent-blue" />
              <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
                Featured Repositories
              </h3>
            </div>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {featuredRepos.map((repo, idx) => (
                <ProjectCard key={`feat-${repo.id}`} repo={repo} index={idx} featured />
              ))}
            </div>
          </div>
        )}

        {/* Full Filtered Projects Grid */}
        {!loading && !error && filteredRepos.length > 0 && (
          <div>
            {featuredRepos.length > 0 && !hasActiveFilters && (
              <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-muted-foreground">
                All Public Repositories
              </h3>
            )}
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filteredRepos.map((repo, idx) => (
                <ProjectCard
                  key={repo.id}
                  repo={repo}
                  index={idx}
                  featured={repo.featured}
                />
              ))}
            </div>
          </div>
        )}

        {/* Empty filter state */}
        {!loading && !error && filteredRepos.length === 0 && (
          <div className="rounded-2xl border border-dashed border-border bg-card p-12 text-center">
            <FolderGit2 className="mx-auto h-10 w-10 text-muted-foreground/70" />
            <h3 className="mt-4 text-lg font-bold text-foreground">
              No matching repositories found
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              {hasActiveFilters
                ? 'Try clearing your search or switching the language filter.'
                : 'No eligible public repositories are currently available.'}
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={() => {
                  setSearch('')
                  setLanguage('all')
                }}
                className="mt-5 inline-flex items-center rounded-xl border border-border bg-background px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-accent-blue/50 hover:text-accent-blue"
              >
                Reset Filters
              </button>
            )}
          </div>
        )}

        {/* GitHub profile link footer */}
        <div className="mt-10 flex justify-center">
          <a
            href={`https://github.com/${DEFAULT_GITHUB_USERNAME}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground shadow-xs transition-all hover:-translate-y-0.5 hover:border-accent-blue/50 hover:text-accent-blue"
          >
            <GithubIcon className="h-4 w-4" />
            Browse all repositories on GitHub
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
