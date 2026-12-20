---
type: Reference
description: How the AI blog hub site is built - Next.js 16 static export with Fumadocs MDX, one catch-all route, kit shell, Pagefind, assets-only Worker under /blog/ai.
tags: [architecture, nextjs, fumadocs, pagefind, cloudflare, blog]
generated:
  by: claude
  at: 2026-12-11
---

# Architecture

## Location

- Repo `chirag127/oriz-blog-ai` is a Git submodule at `hubs/oriz-blog-ai/` in the blog umbrella `chirag127/oriz-guides`. `oriz-guides` is the `guides/` submodule of the top umbrella `chirag127/oriz-root` (home site, with `apps/` = oriz-apps and `kit/` = oriz-kit).
- Locally: `C:/ws/repos/own/public/oriz-in/guides/hubs/oriz-blog-ai`.
- Shared blog assets live in `oriz-guides`: the `/blog/` index page, `/blog/rss.xml`, the redirect list builder, cross-hub checks, the migration report, taxonomy and blog rules, and the new-hub template.
- The build reads no paths outside this repo. Kit packages come from `vendor/` tarballs, so moving the folder needs no config change.

## Build

- Next.js 16.5.1 App Router, `output: 'export'`, `trailingSlash: true`, `basePath: '/blog/ai'`, webpack build.
- MDX is compiled at build time by `fumadocs-mdx` 16.1.1 with the macro API: `defineDocs` lives in `lib/source.ts` (not `source.config.ts`), and `next.config.mjs` lists it in `createMDX({ macro: { include } })`.
- `source.config.ts` only holds global MDX options: `remarkMdxMermaid`, `remarkGlossary` (build-time glossary popovers) and Shiki light/dark themes.
- No AI calls at runtime or in CI. TL;DR comes from frontmatter. Related posts are scored at build time (`lib/blog.ts`, same category, subcategory, shared tags).

## Routes

- `app/page.tsx`: hub home (categories, complete guides, newest guides).
- `app/[...path]/page.tsx`: one catch-all route for posts (`/<slug>/`), categories (`/<category>/`), subcategories (`/<category>/<subcategory>/`) and pagination (`.../page/<n>/`, 12 per page). `lib/routes.ts` parses paths; only categories and subcategories with posts get pages.
- `app/glossary/page.tsx`, `app/not-found.tsx` (exported as `404.html`), `app/sitemap.ts`. robots.txt is handled by the oriz.in root site.
- Public post URL today: `https://oriz.in/blog/ai/<slug>/`. The flat `/blog/<slug>/` URL from the content decisions needs a redirect or route in the Finalize stage.

## Links in posts

- `resolveHubHref` (`lib/blog.ts`): `/blog/<slug>/` for a slug in this hub becomes an in-hub link; `/blog/ai/...` becomes an in-hub link; any other root path becomes absolute `https://oriz.in/...` (other hubs).
- `ToolLink` resolves `app/tool` ids from `lib/tools.ts` to `https://oriz.in/<app>/<tool>/` (PDF text uses `/tools/files/pdf-to-text/`).

## UI

- Shell: `@chirag127/layout` 0.2.1 (vendored tarball; the kit keeps the header search label on one line with an ellipsis, so the hub needs no CSS workaround) - header with oriz.in sections and settings gear (`https://oriz.in/settings/`), left sidebar with this hub's categories, phone drawer, Pagefind Ctrl+K search. Nothing sticky.
- The desktop sidebar collapses to a 56 px rail (kit default `collapsible`, state kept in `localStorage`). Hover or keyboard focus on the rail peeks a 256 px overlay without moving main. Tooltips are Base UI and load in their own chunk. The hub has no AI features, so it vendors no `oz-ai` or `ai-settings`.
- Delete `.next` before a build after a kit upgrade; a stale cache keeps old kit CSS.
- Right column: on-page TOC (from 1280 px). In-content collapsible TOC (`InlineTOC`) above every post.
- Fumadocs UI supplies callouts, code blocks, tables and prose styles through `fumadocs-ui/css/shadcn.css` + `preset.css` on top of the kit theme.
- Headings are local components (`components/mdx/Heading.tsx`) so search excerpts do not include "Copy Anchor Link".
- Charts: CSS bars plus a data table in static HTML; Recharts loads by dynamic import near the viewport. Mermaid: source shown in HTML; mermaid.js loads near the viewport and re-renders on theme change.
- Glossary popovers use the native Popover API (`components/mdx/GlossaryTerm.tsx`), no JavaScript.

## SEO, analytics, ads

- `@chirag127/seo`: page metadata with canonical `https://oriz.in/blog/ai/...`, JSON-LD Article, BreadcrumbList, FAQPage (parsed from the `## Frequently asked questions` section), WebSite on the home page, sitemap.
- Analytics: Cloudflare Web Analytics only, added to every page at deploy time by oriz-site `scripts/deploy.mjs`. It is anonymous and sets no cookies. No consent banner, GA4, Clarity or PostHog (owner 2026-12-20). `tests/unit/trackers.test.ts` fails on tracker or banner code in `dist/`.
- `@chirag127/ads`: off unless `NEXT_PUBLIC_ADS_ENABLED`, a client and a slot are set. No ad slot on posts with `sensitive: true`. The hub has no AI output panels.

## Hosting

- `wrangler.jsonc`: Worker `oriz-blog-ai`, assets only (no `main`), `assets.base_path: /blog/ai`, `not_found_handling: 404-page`, `workers_dev: true`, no routes.
- `scripts/postbuild.ts` flattens RSC segment files, checks the Pagefind bundle exists, fails on unprefixed `/_next/` URLs and above 19,000 output files.
