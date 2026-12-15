# NullShard (`nullsh4ard.github.io`)

Official portfolio, project hub, and community idea portal for **NullShard** (`https://nullsh4ard.github.io/`).

## Structure

- `index.html` — Home page, featured projects preview, interactive Ideas Forge (GitHub Issue + `nullsh4rd@gmail.com`), TikTok/GitHub/Email contact cards, and copyright.
- `projects/index.html` — Dedicated Projects page with interactive screenshot galleries, lightbox viewer, step-by-step architecture breakdowns, and direct links to live apps & GitHub repos (`NullBG`, `ShardLock`).
- `404.html` — Styled fallback page.
- `css/styles.css` — Custom Obsidian Shard design system with cursor-reactive facets and blended `NS` emblem.
- `js/` — ES modules (`i18n.js` SK/EN switcher, `fx.js`, `ideas.js`, `projects.js`).
- `.github/workflows/deploy.yml` — Automatic GitHub Pages deployment workflow.

## Publish to `https://nullsh4ard.github.io/`

1. Create a public GitHub repository named **`nullsh4ard.github.io`** under **`https://github.com/nullsh4ard`**.
2. Push this folder to the `main` branch:

   ```powershell
   git init -b main
   git add .
   git commit -m "Initial NullShard website"
   git remote add origin https://github.com/nullsh4ard/nullsh4ard.github.io.git
   git push -u origin main
   ```

3. In GitHub **Settings → Pages → Build and deployment → Source**, choose **GitHub Actions** (or **Deploy from a branch** → `main` / `(root)`).

## Copyright

© 2026 NullShard (`nullsh4ard`). **All Rights Reserved** — see [LICENSE](./LICENSE). Copying, modifying, or redistributing this website's code or design without prior written permission is prohibited.
