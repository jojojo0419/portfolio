# Minjoo Portfolio

Next.js + TypeScript. A minimal English portfolio scaffold, statically exported for GitHub Pages. CSS is intentionally basic; no database, login or CMS is required.

## Current validation status

Dependencies could not be installed in the creation session because registry.npmjs.org was unreachable (ENOTFOUND). No build or runtime check has been completed. Run the local install and validation commands below before publishing.

## Local preview

Use Node.js 24 (see `.nvmrc`).

```sh
npm install
npm run dev
```

Open http://localhost:3000. Stop with Ctrl+C.

## Content

- `src/content/profile.ts`: introduction, links, experience and résumé visibility.
- `src/content/projects.ts`: project cards and case study sections. Add an object with a unique slug to create a new detail page automatically.
- `src/app/globals.css`: styles.
- `public/images/`: screenshots and other assets.
- `public/resume.pdf`: add your real PDF, then set `resumeAvailable: true` in `profile.ts`. No dummy résumé is provided.

Starter copy needs review before publication. UHAK GPS contains explicit placeholders; verify all project contributions and add demo/repository URLs. Never commit credentials, private client material or sensitive screenshots.

For public assets use `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/example.png` so images work under a repository subpath. Next.js `Link` handles the base path automatically.

## Publish to GitHub Pages

Run commands from this directory (the directory containing `package.json`).

1. On GitHub create a **public**, empty repository named `portfolio`. Do not initialise it with a README, licence or gitignore.
2. Push this directory as the repository root:

```sh
git init -b main
git add .
git commit -m "Create portfolio scaffold"
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username. Authenticate through your usual GitHub login flow if prompted.

3. In the repository open **Settings → Pages → Build and deployment → Source → GitHub Actions**.
4. Open **Actions → Deploy portfolio to GitHub Pages → Run workflow**, select `main` and run it. (The first push may have failed before Pages was enabled; running again resolves that setup sequence.)
5. After both build and deploy succeed, use the URL shown under **Settings → Pages** or the deployment summary. For repository `portfolio`, the usual URL is `https://YOUR_USERNAME.github.io/portfolio/`.

Future pushes to `main` rebuild and publish automatically. No `gh-pages` branch is needed. After your first local `npm install`, commit the generated `package-lock.json` for reproducible dependency versions. The workflow uses `npm ci` when a lockfile exists and `npm install` for the initial scaffold.

The workflow reads the correct base path from GitHub Pages, supporting repository sites, `YOUR_USERNAME.github.io` repositories and custom domains. When changing the domain in Pages settings, rerun the workflow so the site is rebuilt for its new base path.

## Validate before publishing

```sh
npm run typecheck
npm run build
```

The generated site is in `out/`. To check the repository subpath locally:

```sh
NEXT_PUBLIC_BASE_PATH=/portfolio npm run build
mkdir -p /tmp/minjoo-portfolio-preview/portfolio
cp -R out/. /tmp/minjoo-portfolio-preview/portfolio/
python3 -m http.server 8000 --directory /tmp/minjoo-portfolio-preview
```

Open http://localhost:8000/portfolio/ and check the project links and direct page reloads.

## Move to Vercel later

Import the same GitHub repository into Vercel. Do not set `NEXT_PUBLIC_BASE_PATH` there. The static export works there as-is. If you later need Next.js server features, remove `output: "export"` from `next.config.ts` and configure those features as needed. Disconnect the GitHub Pages workflow when it is no longer used. Custom domain DNS can then be pointed to Vercel.
