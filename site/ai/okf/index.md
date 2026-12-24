---
okf_version: "0.3"
title: Oriz AI blog hub knowledge
description: Content layout, frontmatter, migration and editorial decisions for the AI blog hub (oriz.in/blog/ai/).
license: "MIT"
---

# Oriz AI blog hub knowledge

- [Decisions](decisions.md): layout, frontmatter, taxonomy, migration and sourcing rules for the AI hub.
- [Architecture](architecture.md): Next.js + Fumadocs static export, routes, links, UI, SEO, hosting.
- [Commands](commands.md): build, checks, budget, e2e, preview and deploy with healthy output.

## Quick facts

- Repo `chirag127/oriz-blog-ai` is the `hubs/oriz-blog-ai/` submodule of the blog umbrella `chirag127/oriz-guides`, which is the `guides/` submodule of the top umbrella `chirag127/oriz-root`. Shared blog assets (`/blog/` index, RSS, redirects, cross-hub checks, taxonomy) live in `oriz-guides`.
- Content lives in `content/<category>/<subcategory>/<slug>.mdx`.
- The site serves posts at `/blog/ai/<slug>/` (Worker base path `/blog/ai`). The flat `/blog/<slug>/` URL needs a Finalize-stage redirect.
- `migration.json` maps every old oriz-site item that belongs to this hub to a new slug.
