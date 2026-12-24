---
okf_version: "0.3"
title: Oriz blog tech knowledge
description: Content layout, frontmatter, migration state and decisions for the tech, gadgets and digital safety blog hub (oriz.in/blog/tech/).
license: "MIT"
---

# Oriz blog tech knowledge

- [Decisions](decisions.md): taxonomy, layout, frontmatter, YMYL rules, migration choices and facts corrected from the old posts.

## Layout

- Repository location (2026-12-11): `chirag127/oriz-blog-tech` is the submodule `hubs/oriz-blog-tech/` of the blog umbrella `chirag127/oriz-guides`, which is the `guides/` submodule of the top umbrella `chirag127/oriz-root`. Shared blog assets (`/blog/` index, RSS, redirects, cross-hub checks, taxonomy rules) live in `oriz-guides`. The hub has no relative paths to sibling repos.
- `content/<category>/<subcategory>/<slug>.mdx`: posts. Post URLs stay flat at `/blog/<slug>/` through the frontmatter `slug`.
- `migration.json`: every old item that belongs to this hub, with `old_path`, `old_url_guess`, `new_slug` and `status` (`migrated`, `merged` or `pending`). Pending items carry a `note` with the target.
- Site shell: Next.js 16 static export, `basePath: '/blog/tech'`, served by the assets-only Worker `oriz-blog-tech` (`wrangler.jsonc`, `assets.base_path: '/blog/tech'`). Same structure as the other hubs (copied from oriz-blog-travel), on `@chirag127/layout` 0.2.1.
- It renders `<NotAdvice />`, `<Callout type title>` (`note` and `warning` used), `<ToolLink app tool label? />`, `<Chart type title unit data />` (`label`/`value` rows), Mermaid code blocks, GFM tables (focusable scroll regions) and KaTeX math, rendered at build time.
- Two posts use `$` as a currency sign (`$50`, `$0.17/kWh`). `escapeCurrencyDollars` escapes a `$` before a digit unless it opens a formula-like pair, so content files stay unchanged.
- FAQ JSON-LD reads `## Common questions` sections whose questions are bold lines (`**Question?**` then the answer).
- YAML reads bare numeric tags such as `1930` as numbers; `lib/schema.ts` turns them into strings.
- Taxonomy in `lib/taxonomy.ts`: 8 categories, 56 subcategories.

## Checks

- `pnpm content` (also the first step of `pnpm build`) checks frontmatter, taxonomy, folder, slug and MDX compile for every post. `pnpm test`, `pnpm test:e2e` (axe, sidebar rail and peek, 390 px overflow, Pagefind), `pnpm check:budget` (300 KB) and `pnpm check:files` run in CI.
