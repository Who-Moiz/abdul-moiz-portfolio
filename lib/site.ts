export const SITE_URL = 'https://who-moiz.github.io/abdul-moiz-portfolio'
export const GITHUB_USERNAME = 'Who-Moiz'
export const PORTFOLIO_REPO_NAME = 'abdul-moiz-portfolio'
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '/abdul-moiz-portfolio'

export function withBasePath(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`
  if (!BASE_PATH || BASE_PATH === '/') return normalized
  return `${BASE_PATH}${normalized}`
}
