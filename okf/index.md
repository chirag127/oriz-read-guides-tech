---
okf_version: "0.3"
title: "oriz-read-guides-tech knowledge"
description: "Repository scope, commands, and navigation for oriz-read-guides-tech within the ORIZ site family."
license: AGPL-3.0-or-later
---

# oriz-read-guides-tech knowledge

AI tools and automation blog hub on oriz.in (/blog/ai/).

## Scope and ownership

- Checkout: `subs/oriz-read/subs/oriz-read-guides/subs/oriz-read-guides-tech` inside `oriz-site`.
- This repository owns its local source, commands, architecture, decisions, and review lessons. Family policy and routing belong to the [ORIZ umbrella](../../../../../../../okf/index.md).
- This checkout has no checked-out child repositories declared in its root `.gitmodules`.
- Parent bundle: [oriz-read-guides](../../../okf/index.md).

## Commands

Commands below are taken from the checked-out package manifests. Run them in the listed directory; deploy and publishing commands are not implied by a build.

### `site/ai`

Source: [site/ai/package.json](../site/ai/package.json).

`pnpm install` installs this package.

| Command | Script |
| --- | --- |
| `pnpm run dev` | `node ../../scripts/oriz-md.mjs mdx && astro dev` |
| `pnpm run build` | `node ../../scripts/oriz-md.mjs mdx && astro build` |
| `pnpm run preview` | `astro preview --port 4324` |
| `pnpm run typecheck` | `node ../../scripts/oriz-md.mjs mdx && astro check` |
| `pnpm run lint` | `biome check .` |
| `pnpm run format` | `biome check --write .` |
| `pnpm run test` | `node ../../scripts/oriz-md.mjs mdx && vitest run` |
| `pnpm run test:e2e` | `playwright test` |
| `pnpm run check:budget` | `node scripts/check-budget.ts` |
| `pnpm run check` | `npm run typecheck && npm run lint && npm test` |
| `pnpm run deploy` | `wrangler deploy` |

### `site/tech`

Source: [site/tech/package.json](../site/tech/package.json).

`pnpm install` installs this package.

| Command | Script |
| --- | --- |
| `pnpm run dev` | `node ../../scripts/oriz-md.mjs mdx && node scripts/build-content.ts && next dev --webpack` |
| `pnpm run build` | `node ../../scripts/oriz-md.mjs mdx && node scripts/build-content.ts && next build --webpack && node scripts/postbuild.ts && pagefind --site out --output-subdir pagefind` |
| `pnpm run preview` | `node scripts/serve-out.ts` |
| `pnpm run typecheck` | `node ../../scripts/oriz-md.mjs mdx && tsc --noEmit` |
| `pnpm run lint` | `biome check .` |
| `pnpm run format` | `biome check --write .` |
| `pnpm run test` | `node ../../scripts/oriz-md.mjs mdx && vitest run` |
| `pnpm run test:e2e` | `playwright test` |
| `pnpm run check:budget` | `node scripts/check-budget.ts` |
| `pnpm run check:files` | `node scripts/check-files.ts` |
| `pnpm run check` | `pnpm typecheck && pnpm lint && pnpm test` |
| `pnpm run deploy` | `wrangler deploy` |
| `pnpm run content` | `node ../../scripts/oriz-md.mjs mdx && node scripts/build-content.ts` |

## Local sources

- [README.md](../README.md)

Package scripts and `.gitmodules` describe this checkout. Older README names and URLs may describe a retired deployment; use the umbrella route table before deploying.
