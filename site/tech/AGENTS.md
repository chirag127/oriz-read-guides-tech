# Oriz Tech blog hub: agent instructions

Static Next.js 16 blog hub served at `https://oriz.in/blog/tech/` from its own assets-only Cloudflare Worker. Read `okf/index.md` first.

## Location

- Repository `chirag127/oriz-blog-tech`, a Git submodule at `hubs/oriz-blog-tech/` inside the blog umbrella `chirag127/oriz-guides`.
- `oriz-guides` is itself the `guides/` submodule of the top umbrella `chirag127/oriz-root` (home site, with `apps/` = oriz-apps and `kit/` = oriz-kit).
- Shared blog assets (`/blog/` index, `/blog/rss.xml`, redirect list builder, cross-hub checks, taxonomy and blog rules) live in `oriz-guides`, not here.
- The hub builds on its own. It has no relative paths to sibling repos; kit packages come from `vendor/` tarballs.
- Commit and push here first, then bump the `hubs/oriz-blog-tech` pointer in `oriz-guides`.

## Stack

- Next.js 16.5.1 App Router with `output: 'export'`, `trailingSlash: true`, `basePath: '/blog/tech'`.
- Build runs through webpack (`next build --webpack`), followed by Pagefind (`pagefind --site out --output-subdir pagefind`).
- MDX compiled at build time (`@mdx-js/mdx`, `fumadocs-core/mdx-plugins` for GFM and Mermaid, `remark-math` plus `rehype-katex` for math, custom remark plugins for TOC, FAQ JSON-LD and glossary popovers). No MDX runtime ships to the browser.
- Posts may use `Callout` (`note`, `info`, `tip`, `warning`), `NotAdvice`, `ToolLink` (label optional), `Chart` (`label`/`value` rows plus `unit`, or `xKey`/`series`), Mermaid blocks, GFM tables and `$...$` math. `$` before a digit in prose is treated as currency (`escapeCurrencyDollars` in `lib/mdx-config.ts`).
- Kit: `@chirag127/layout` 0.2.1 (collapsible sidebar rail with hover and focus peek, Base UI tooltips). `vendor/` mirrors oriz-kit `.tarballs` at kit commit 4c246dd.
- Shell, SEO and ads come from vendored `@chirag127/*` tarballs in `vendor/`.
- No consent banner, GA4, Clarity or PostHog (owner 2026-12-20). Cloudflare Web Analytics is added at deploy
  time by oriz-site `scripts/deploy.mjs`. `node scripts/check-trackers.ts` fails the build output on tracker or banner code.
- Charts (`recharts`) and diagrams (`mermaid`) load lazily when near the viewport.
- TypeScript strict, Biome, Vitest, Wrangler 4.173.1 (assets-only Worker, `assets.base_path: '/blog/tech'`, `not_found_handling: '404-page'`, `run_worker_first: false`).

## Commands

Each command exits non-zero on failure.

| Job | Command | Healthy output (tail) |
| --- | --- | --- |
| Validate content | `pnpm content` | `Content OK: N posts (...), M FAQ items.` |
| Type-check | `pnpm typecheck` | no output, exit 0 |
| Lint and format check | `pnpm lint` | `Checked N files in ...ms. No fixes applied.` |
| Unit tests | `pnpm test` | `Test Files  1 passed (1)` |
| End to end | `pnpm test:e2e` (set `E2E_PORT` for a free port) | `N passed` |
| Build | `pnpm build` | `Finished in ... seconds` (Pagefind) |
| JS budget (300 KB) | `pnpm check:budget` | `Budget OK (max ... KB on ...; limit 300 KB gzip, N pages)` |
| File count (< 19,000) | `pnpm check:files` | `File count OK: N files in out (limit 19000)` |
| Local preview | `pnpm preview` | `Serving .../out at http://127.0.0.1:4335/blog/tech/` |
| Deploy | `pnpm deploy` | `Deployed oriz-blog-tech triggers` |

## Rules

- Keep every page at or under 300 KB gzipped first-load JS (`pnpm check:budget`).
- Keep `out/` under 19,000 files (`pnpm check:files`).
- Posts live at `content/<category>/<subcategory>/<slug>.mdx` and follow `lib/schema.ts`.
- Never show ads on posts with `sensitive: true` or on any AI output panel.
- Never add `oriz.in` routes in `wrangler.jsonc` until the Finalize stage; previews deploy to `workers.dev`.
- Keep `basePath` in `next.config.mjs`, `BASE_PATH` in `lib/site.ts`, `assets.base_path` in `wrangler.jsonc`, and `/blog/tech/` in `public/_headers` identical.

## Knowledge

- OKF v0.3 bundle in `okf/`. Update notes in place. Never create `CLAUDE.md` or `log.md`.
