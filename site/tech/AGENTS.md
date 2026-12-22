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
