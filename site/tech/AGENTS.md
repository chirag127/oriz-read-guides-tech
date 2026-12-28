# Oriz Tech blog hub: agent instructions

## Commands

Run in `.`; commands come from `package.json`.

- Install: `pnpm install`.
- dev: `pnpm run dev`.
- build: `pnpm run build`.
- typecheck: `pnpm run typecheck`.
- check: `pnpm run check`.
- lint: `pnpm run lint`.
- test: `pnpm run test`.
- check:budget: `pnpm run check:budget`.
- preview: `pnpm run preview`.

## Ownership

- This scope is `subs/oriz-read/subs/oriz-read-guides/subs/oriz-read-guides-tech/site/tech` inside the ORIZ family.
- Repository knowledge: [okf/index.md](../../okf/index.md).
- Family instructions: [oriz-site AGENTS.md](../../../../../../../../AGENTS.md).
- Workspace standards: [C:/ws/AGENTS.md](../../../../../../../../../../../../AGENTS.md).
- Parent bundle: [okf/index.md](../../okf/index.md).
- Parent instructions: [AGENTS.md](../../../../AGENTS.md).
- Put implementation details and review lessons in the owning repository bundle. Work in the child first, then update parent Git pointers bottom-up.
- This checkout still uses Next.js according to its manifest. That is a retained implementation, not the family's current Astro direction.

## Rules

- Keep content in the owning area or site package. Family-wide feeds, taxonomy, and cross-hub rules belong to oriz-read-guides.
- Cite dated primary sources for money, health, government, and legal claims. Do not fabricate authors, checks, or data.
- Use the shared shell. Keep URL prefixes, canonicals, sitemaps, and redirects consistent with the umbrella route table.
- Keep credentials out of tracked files. Preserve existing child work. Do not create CLAUDE.md or log.md.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
