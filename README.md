# Mahdi Navaei's portfolio

A static Astro site for engineering case studies, research, writing, and CVs. The site source is in `src/`. The portrait and downloadable PDFs are in `public/`.

## Run locally

Requires Node.js 24 and npm.

```bash
npm ci
npm run dev
npm run build
```

Update pages under `src/pages/` and shared profile links and publications in `src/site.ts`. After reviewing the CVs, replace the corresponding PDFs in `public/cv/` to update the downloads.

## GitHub Pages

The deploy workflow builds and publishes `dist/` on updates to `main`. In repository settings, use **GitHub Actions** as the Pages source. The workflow reads the current origin and base path from Pages, so the build supports both the default project URL and a connected custom domain.

To check the default project URL build locally, use:

```bash
PORTFOLIO_SITE_URL=https://mahdinavaei.github.io PORTFOLIO_BASE_PATH=/resume-site npm run build
```

Set the verified custom domain in **Settings → Pages**, configure its DNS records, and rebuild after Pages reports the new origin. Enable **Enforce HTTPS** when available.
