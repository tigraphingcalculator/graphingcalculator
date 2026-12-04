# Build rules

- Use Astro static output, strict TypeScript, npm, and the committed lockfile. Prefer Astro components and CSS for shared UI. Add client JavaScript where interaction requires it.
- Keep the reusable calculator component independent of page content. Each instance needs independent state and an isolated mount so calculators can appear on multiple pages or more than once on a page. Preserve published embed URLs.
- Use 15px as the default space between new controls and content groups. Preserve the existing page spacing recorded in DESIGN.md. Keep controls usable with touch and keyboard. Respect reduced-motion preferences and keep any carousel user-controlled, with visible controls and no autoplay.
- Preserve published content, link destinations, headings, media, and routes. Make small SEO edits where there is a clear benefit. Keep contextual links relevant and verify redirects and internal targets.
- Render page titles, descriptions, canonicals, social metadata, and readable content in HTML. Preserve URL conventions. Keep the sitemap limited to indexable canonical URLs and verify robots and response headers before launch.
- Keep public calculators accessible without accounts. Protect any future private endpoints at the server. Keep credentials and WordPress private data outside Git and the static build. Grant embed permissions to the embed route and apply clickjacking protection to ordinary pages.
- Keep critical UI lightweight. Reserve image and calculator space, lazy-load below-the-fold media, load tool scripts only where used, and validate desktop and mobile behavior.
- Run npm run check, npm run build, and npm test before a release. Use the local visual preview at port 4321. Run read-only production smoke tests with PLAYWRIGHT_BASE_URL set to the deployed origin.
- Fetch or pull before integrating remote changes. Use small verified commits and inspect staged content before pushing. Keep backups, database dumps, caches, previews, and third-party calculator distributions out of the public repository pending permission to redistribute them.
