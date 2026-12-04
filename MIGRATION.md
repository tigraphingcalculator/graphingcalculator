# TI Graphing Calculator

Astro and TypeScript migration from the September 25, 2026 WordPress backup.

```sh
npm ci
npm run dev
npm run check
npm run build
npm test
```

Open the local preview at http://127.0.0.1:4321/. Playwright uses installed Chrome for  desktop and mobile smoke checks. Set `PLAYWRIGHT_BASE_URL` to a deployed origin to run smoke checks there. The deployed checks expect the calculators and their vendor assets to be available.

The migration script reads the local `../wordpress-extracted/` and `../.wp-restore/home-reference.html` references. Run `node scripts/import-backup.mjs` to regenerate the migrated content and copy the calculator vendor files into the ignored local directory. Keep the archive, database, and vendor distribution out of public Git. Supply an authorized Desmos browser key in `.env` or the build environment.

Cloudflare Workers Static Assets serves `dist/` using `wrangler.jsonc`. For Cloudflare Pages, set the build command to `npm run build` and the output directory to `dist`. Verify the external embed headers and configure a working contact form endpoint before a domain cutover.
