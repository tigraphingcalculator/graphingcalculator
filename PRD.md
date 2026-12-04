# TI Graphing Calculator migration PRD

**Status:** Draft for review
**Production domain:** `tigraphingcalculator.com`
**Hosting target:** Cloudflare Pages

## Objective

Move the WordPress/Kadence site to a static build on Cloudflare Pages. Students should be able to find the same calculator pages, use the same tools on desktop and mobile, and continue using existing calculator embeds. Site editors should have a documented way to publish content.

## Proposed stack

| Area | Choice |
| --- | --- |
| Pages and shared layouts | Astro in static output mode |
| Calculators | Reuse the existing browser JavaScript and assets where compatible. Use TypeScript for new integration code. |
| Styling | Plain CSS with shared variables for typography, color, and spacing |
| Content | Markdown in Git by default. If editors need the WordPress dashboard, evaluate fetching content from WordPress at build time and triggering rebuilds on publish. |
| Deployment | Cloudflare Pages with Git previews, `npm run build`, and output directory `dist` |

## Requirements

1. **Calculator parity.** Inventory the TI-84 homepage tool, standalone graphing calculator, and other published calculator routes, including the TI-30 if active. Record their scripts, fonts, images, iframes, storage, and network dependencies. Check for WordPress AJAX or REST requests, external services, and assets that need permission to be carried over. Preserve supported calculation, graphing, keyboard, and touch behavior.
2. **Embed compatibility.** Preserve the copy-embed flow and keep existing iframe URLs working. Verify the embed in an external test page and check the frame headers on the deployed preview.
3. **Content and navigation.** Migrate published pages, articles, media, and internal links. Rebuild the Kadence header, footer, and page templates as Astro layouts. Inventory active forms, analytics, ads, and consent features before deciding how each carries over.
4. **URL and search continuity.** Inventory production URLs from the sitemap and available traffic data. Preserve live paths and trailing-slash behavior where possible. Map any changed paths to single-hop permanent redirects. Carry over titles, descriptions, canonicals, and applicable structured data. Generate the production sitemap and robots file and keep staging URLs out of search results.
5. **Deployment and rollback.** Publish a preview for verification before changing the production domain. Record the existing origin and DNS configuration, preserve unrelated DNS records, and keep the WordPress host available through the cutover. If a key calculator, embed, or major route fails during cutover, restore the prior production routing and recheck those URLs.

## Milestones and acceptance criteria

| Milestone | Acceptance criteria |
| --- | --- |
| Inventory and baseline | Document public routes, embed URLs, calculator dependencies, and representative inputs with expected outputs from production. Inspect the local `.wpress` backup separately to determine what can be recovered from it. |
| Calculator preview | The existing TI-84 runs on a Pages preview and its embed works from another origin. The standalone graphing calculator passes its baseline cases. Include a representative graph, an invalid input, and mobile touch checks for each applicable tool. |
| Content preview | Every inventoried URL resolves to the intended page or one permanent redirect to it. Representative pages match production metadata, and migrated images, internal links, sitemap entries, and applicable integrations pass verification. |
| Production cutover | HTTPS, canonical domain routing, calculator and embed smoke tests, and sitemap access pass on the live domain. Monitor crawl errors and key routes after launch. |

## Implementation conventions

- `src/pages/` holds Astro routes, `src/layouts/` holds shared page templates, `src/content/` holds Markdown when Git is the publishing workflow, and `src/calculators/` holds browser code. Use `public/` for assets that require stable URLs.
- Use descriptive TypeScript names and keep calculator logic independent of page templates where the existing implementation permits it. For example, define a calculator's browser entry point as `mountGraphingCalculator(container: HTMLElement): void`.
- Once scaffolded, run `npm run dev` for local development, `npm run build` for the static build, and `npm run preview` to check the built output. Run browser parity checks on the actual Cloudflare preview as well, since headers and routing affect embeds.
- Use production behavior as the test baseline. Check calculator outputs and graph behavior, and verify responsive layouts and interactions in desktop and mobile browsers. Add focused regression tests if migrating calculation or expression-parsing logic.
- Treat redesigns, new calculator features, and unrelated infrastructure changes as separate scope. Keep secrets and the WordPress backup out of the repository and deployment artifact. Switch production routing only after the preview satisfies the acceptance criteria.

## Decisions to confirm before implementation

- Whether editors want to keep publishing through WordPress or move to Markdown in Git.
- Which existing WordPress plugins or external services support live site features.
- Whether the available `.wpress` backup includes usable calculator source and is recent enough for content migration. Compare it with the live site before relying on it.

## References

- [Current site](https://tigraphingcalculator.com/)
- [Cloudflare Pages build configuration](https://developers.cloudflare.com/pages/configuration/build-configuration/)
- [Cloudflare framework guidance](https://developers.cloudflare.com/pages/framework-guides/)
