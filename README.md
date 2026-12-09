# Minjoo Kim — Portfolio

Personal portfolio website built with Next.js (App Router) and TypeScript, statically exported and automatically deployed to GitHub Pages via GitHub Actions.

**Live site:** https://jojojo0419.github.io/portfolio/

## Tech Stack

- **Framework:** Next.js 16 (Static Export) & React 19
- **Language:** TypeScript
- **Styling:** Vanilla CSS (`src/app/globals.css`)
- **Deployment:** GitHub Actions → GitHub Pages

## Project Structure

```text
.
├── .github/workflows/deploy.yml  # CI/CD workflow for GitHub Pages
├── public/                       # Static assets (images/, optional resume.pdf)
└── src/
    ├── app/                      # App Router pages, layout, and global styles
    │   └── projects/[slug]/      # Statically generated project case study pages
    ├── components/               # Header, Footer, and ProjectCard
    └── content/                  # Typed portfolio data (profile.ts, projects.ts)
```

## Deployment

Every push to `main` (or manual run via **Actions → Deploy portfolio to GitHub Pages**) triggers `.github/workflows/deploy.yml`, which:

1. Installs dependencies using Node.js 24 (`.nvmrc`).
2. Runs `npm run typecheck`.
3. Builds the static export into `out/` with `NEXT_PUBLIC_BASE_PATH` configured automatically for GitHub Pages.
4. Uploads and deploys the build artifact to GitHub Pages.

## Local Development

Requires Node.js 24 (see `.nvmrc`).

```sh
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

### Validation & Subpath Build Preview

```sh
npm run typecheck
npm run build
```

To verify the repository subpath (`/portfolio`) locally before pushing:

```sh
NEXT_PUBLIC_BASE_PATH=/portfolio npm run build
mkdir -p /tmp/minjoo-portfolio-preview/portfolio
cp -R out/. /tmp/minjoo-portfolio-preview/portfolio/
python3 -m http.server 8000 --directory /tmp/minjoo-portfolio-preview
```

Open http://localhost:8000/portfolio/ to check links and direct page reloads.

> Note: When referencing files in `public/`, prefix paths with `${process.env.NEXT_PUBLIC_BASE_PATH || ""}` (for example, `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/example.png`) so assets resolve correctly under the GitHub Pages subpath.
