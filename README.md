# UA Developer Portfolio Pro

A bilingual React and TypeScript portfolio for open-source learning projects. Public GitHub repositories are fetched at runtime without credentials. If GitHub is unavailable, a small selected catalog appears and live metrics are hidden. Archived projects, forks and profile repositories are excluded.

## Features
- Search, language filters, sorting, repository statistics
- English / Uzbek UI, light / dark theme, responsive design
- Printable technical profile (not a formal CV)
- GitHub Pages build and deployment workflow

## Setup
Copy the provided `assets/ua-logo.png` and `assets/ua-banner.png` into `public/assets/`. The project archive includes these assets. Node 22.12+ or 24 is recommended.

```sh
npm install
npm test
npm run build
npm run dev
```

The workflow uses `npm ci` if a lockfile is committed. On Termux, native npm dependencies may not be available; GitHub Actions performs the Linux build independently. Enable GitHub Pages with GitHub Actions as the source.

## Scope
This is a static public website, not a server-side application. No private repositories, tokens, personal contact details, or analytics are included. GitHub API rate limits apply. Statistics cover the visible original, non-archived projects only and stars on them. The site includes AI-assisted code and is intended for learning and technical review.
