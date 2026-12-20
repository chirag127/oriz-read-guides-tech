# Oriz AI blog hub: agent instructions

The AI tools and automation blog hub at `oriz.in/blog/ai/`. Read `okf/index.md` first.

## Location

- This repo (`chirag127/oriz-blog-ai`) is a Git submodule at `hubs/oriz-blog-ai/` in the blog umbrella `chirag127/oriz-guides`.
  The umbrella is itself the `guides/` submodule of the top umbrella `chirag127/oriz-root`.
- Local path: `C:/ws/repos/own/public/oriz-in/guides/hubs/oriz-blog-ai`.
- Shared blog assets (`/blog/` index, `/blog/rss.xml`, redirects, cross-hub checks, taxonomy, new-hub template) live in `oriz-guides`, not here.
- The build uses no paths outside this repo. Kit packages come only from `vendor/` tarballs.

## Stack

- Astro 7 static site, `base: '/blog/ai'`, MDX content collection in `content/`, Tailwind v4, shell from `@chirag127/oriz-shell` and `@chirag127/oriz-design` (file: links to ../../../../../../../oriz-misc/subs/oriz-kit).
- Build with npm, not pnpm: `npm install --legacy-peer-deps && npm run build`. Output goes to `dist/`. Assets-only Cloudflare Worker `oriz-blog-ai`.

## Commands

| Job | Command | Healthy output (tail) |
| --- | --- | --- |
| Type-check | `npm run typecheck` | exit 0 |
| Lint | `npm run lint` | `No fixes applied.` |
| Unit tests | `npm run test` | `Test Files  N passed (N)` |
| Build | `npm run build` | `postbuild: N output files (limit 19000) ...` |
| JS budget | `npm run check:budget` | `Budget OK (limit 300 KB gzip per page, N pages)` |
| End-to-end | `npm run test:e2e` | `N passed` |

## Rules

- Posts go in `content/<category>/<subcategory>/<slug>.mdx` with the frontmatter in `okf/decisions.md`. Slugs are unique across all hubs.
- No AI calls at runtime or in CI. TL;DR is frontmatter; related posts and glossary popovers are built at build time.
- Keep every page at or under 300 KB gzipped first-load JS. Heavy libraries (recharts, mermaid) load only by dynamic import.
- Never add a CDN. Deploy only to `*.workers.dev`; `oriz.in` routes are added by the Finalize stage.
- No ads on posts with `sensitive: true`. No consent banner, GA4, Clarity or PostHog (owner 2026-12-20); Cloudflare Web Analytics is added at deploy time by oriz-site.
- Never create `log.md`. Update okf notes in place.
