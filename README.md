# Abdul Moiz — Portfolio

Personal portfolio website for **Abdul Moiz** (`@Who-Moiz`), BS Artificial Intelligence student at UMT Lahore.

- **Live URL (GitHub Pages):** https://who-moiz.github.io/abdul-moiz-portfolio/
- **Repository:** https://github.com/Who-Moiz/abdul-moiz-portfolio

## Highlights

- **Balanced Hybrid Design:** Combines warm off-white surfaces (`#F5F6F8`), crisp white cards (`#FFFFFF`), deep navy hero/research/contact sections (`#17263A`), blue (`#4388E8`), and teal (`#42B6A7`) accents.
- **Dynamic GitHub Repository Discovery:** Fetches public repositories owned by `Who-Moiz` directly from the GitHub REST API with pagination, search, language filtering, sorting, README excerpt fallback, and 30-minute client-side caching.
  - Automatically excludes forks, `abdul-moiz-portfolio`, and repositories tagged with `portfolio-hide`.
  - Highlights repositories tagged with `portfolio-featured`.
  - New public repositories appear automatically without code edits.
- **GitHub Pages Ready:** Configured with Next.js static export (`output: 'export'`), `trailingSlash: true`, and `basePath: '/abdul-moiz-portfolio'`.
- **Automatic Deployment:** Deployed via `.github/workflows/deploy.yml` on pushes to `main` and manual dispatch.
- **Accessibility & Motion:** Semantic HTML, skip link, keyboard focus styles, and `prefers-reduced-motion` support.

## Local Development

```bash
npm install
npm run dev
```

Visit `http://localhost:3000/abdul-moiz-portfolio/`.

## Build & Test

```bash
npm run typecheck
npm test
npm run build
```

Production static assets are exported to `out/`.

## GitHub Pages Deployment

Deployment is handled exclusively by GitHub Actions (`.github/workflows/deploy.yml`).
In repository **Settings → Pages**, set **Source** to **GitHub Actions**.
