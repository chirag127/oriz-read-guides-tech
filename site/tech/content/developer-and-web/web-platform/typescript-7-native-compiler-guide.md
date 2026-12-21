---
title: "TypeScript 7 and the native Go compiler: what changed, what speeds up and how to upgrade"
description: "TypeScript 7.0 shipped in July 2026 with a Go port of the compiler (Project Corsa / tsgo). Learn why type-checking got up to 10x faster, why tsc still matters even with Bun or Node native TypeScript, what breaks on upgrade, and how to migrate safely."
slug: typescript-7-native-compiler-guide
hub: tech
category: developer-and-web
subcategory: web-platform
tags: [typescript, typescript-7, tsc, tsgo, golang, compilers, developer-tools, performance, migration]
type: supporting
tldr: "TypeScript 7.0 reached general availability on 8 July 2026, replacing the JavaScript-based compiler with a native Go port (Project Corsa, previewed as tsgo). Real-world projects see roughly 5x to 10x faster cold type-checks and much faster editor feedback, because Go runs type-checking across CPU cores with native structs instead of single-threaded JavaScript on V8. Runtimes like Node and Bun strip types to run code, but they do not type-check it, so tsc remains essential. Upgrade through TypeScript 6 first if you are on 5.x, fix deprecated options, and measure with --extendedDiagnostics."
author: "Chirag Singhal"
published: 2026-07-02
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/
  - https://devblogs.microsoft.com/typescript/announcing-typescript-7-0-beta/
  - https://devblogs.microsoft.com/typescript/typescript-native-port/
  - https://www.typescriptlang.org/docs/handbook/release-notes/
---

## In short

- **TypeScript 7.0 is stable** as of 8 July 2026 (following the June 2026 release candidate, with 7.1 following later in 2026).
- **It is a port to Go, not a clean-sheet rewrite.** Project Corsa ported the existing compiler semantics and test suite from TypeScript-on-Node (Strada) to native Go binaries (previewed as `tsgo`).
- **Typical speedup is roughly 5x to 10x** on cold builds and large monorepos, with lower memory use and snappier language-server responses in editors.
- **Runtimes do not replace `tsc`.** Node's type stripping, Bun and esbuild execute TypeScript by erasing types. Only the compiler actually checks them.
- **Upgrade in two steps if you are on 5.x.** Move to TypeScript 6 first to clear stricter defaults and deprecation warnings before jumping to 7.

## 1. Why the old compiler hit a ceiling

For over a decade, TypeScript was written in TypeScript and ran on Node.js (V8). Type-checking is heavy, CPU-bound work: parse thousands of files into syntax trees, resolve imports, bind symbols, check types and expand complex generics.

JavaScript runtimes have worker threads, but sharing large, interconnected type graphs across threads in V8 is awkward and costly. As monorepos grew to tens of thousands of files, type-checking stayed mostly single-threaded, memory-hungry and slow to start up in CI.

Porting the same compiler design to **Go** fixed three bottlenecks at once:

1. **True multi-core parallelism.** Go schedules goroutines across all CPU cores with shared memory, so parsing and type-checking fan out naturally.
2. **Ahead-of-time native binaries.** No V8 startup or JIT warmup cost on short CI runs.
3. **Compact memory layout.** Go structs avoid the object-shape and garbage-collection overhead that large ASTs create in JavaScript.

```mermaid
flowchart LR
  A["Source .ts files"] --> B["Old tsc (TypeScript on Node/V8): single-threaded graph + GC overhead"]
  A --> C["TypeScript 7 (Go native binary): parallel goroutines + compact structs"]
  B --> D["Slow CI check, lagging editor squiggles on large repos"]
  C --> E["5x to 10x faster cold check, near-instant editor diagnostics"]
```

## 2. Why `tsc` still matters if you use Bun, Node or Vite

A common reaction is: "I already run TypeScript directly in Node or Bun, or bundle it with esbuild or Vite. Why do I care about `tsc`?"

Because those tools **strip** types; they do not **check** them. Look at this snippet:

```typescript
const amountInPaise: number = 1000;
const label: string = 250 as unknown as string;
console.log(amountInPaise + label);
```

Even more simply, if you pass a `string` where a function expects a `number`, Node's type-stripping, Bun's loader and esbuild will happily erase the annotations and run the broken JavaScript.

Only the TypeScript type-checker catches type errors before code ships. And every major editor — VS Code, Cursor, Zed, JetBrains IDEs — runs the TypeScript language server under the hood for autocomplete, go-to-definition and red squiggles. Making the compiler an order of magnitude faster improves both your CI bill and every minute you spend in an editor.

## 3. Where the speedup shows up — and where it does not

| Workload | Impact in TypeScript 7 | Why |
| --- | --- | --- |
| Cold CI `tsc --noEmit` or `tsc --build` | **Huge (often 5x to 10x)** | Parallel parsing and checking across all CI cores |
| Opening a large monorepo in an editor | **Huge** | Project load and initial diagnostics finish much faster |
| Incremental watch mode on a small 50-file app | Modest | Small incremental checks were already fast |
| Transpile-only bundlers (esbuild, SWC, Oxc) | None on bundle time | They were not calling `tsc` anyway; your separate type-check step still wins |
| Framework SFCs (Vue, Svelte, Astro) | Check plugin support first | Framework language tools had to adapt to the new compiler API (progressing through 7.0 and 7.1) |

## 4. What changed in defaults and migration

TypeScript 7 tightened several defaults and removed legacy options that were already deprecated in TypeScript 6:

- **Stricter defaults** (including `strict: true` and modern `module` / `target` settings) match how modern projects are already configured.
- **Removed legacy flags** such as targeting `ES5`, `downlevelIteration` and older module-resolution paths. Check the official TypeScript 6 and 7 release notes for the exact flag list affecting your `tsconfig.json`.
- **Compiler API plugins.** Custom transformers and tooling that hooked into the old JavaScript compiler API need updates as the native API stabilizes across the 7.x line.

### A safe four-step upgrade plan

1. **If you are on TypeScript 5.x, upgrade to 6.x first.** Fix every deprecation warning while it is still a warning, not a hard error.
2. **Test TypeScript 7 on a branch.** Install `typescript@7` and run `tsc --noEmit --extendedDiagnostics` on both the old and new versions. Compare `Check time`, `Total time` and `Memory used`.
3. **Check your editor and framework plugins.** Verify that your IDE, ESLint/Biome setup and any Vue, Svelte or Astro language plugins support the version you pick.
4. **Re-balance your CI pipeline.** Once type-checking drops from minutes to seconds, linting, tests or Docker builds become the new bottleneck.

[Validate and format your tsconfig.json on your device](https://oriz.in/dev-tools/json/)<!-- tool: dev-tools json label -->

## 5. The wider shift in web tooling

TypeScript 7 is the last major piece of a multi-year move away from JavaScript-in-JavaScript build tools:

| Tool | Role | Implementation language |
| --- | --- | --- |
| `tsc` (TypeScript 7) | Type-checking and emit | Go |
| `esbuild` | Bundling and minification | Go |
| `SWC` / `Turbopack` | Transpiling and bundling | Rust |
| `Biome` | Linting and formatting | Rust |
| `Oxc` / `Rolldown` | Parsing, linting, Vite bundler core | Rust |

JavaScript and TypeScript remain the languages we write applications in, while the tools that parse, lint, check and bundle that code have moved to systems languages (Go, Rust, Zig). The shared recipe is **port, do not reinvent**: keep the semantics and test suite intact, and replace the execution engine.

## Related guides

- [The TypeScript type system, explained through a payments workflow](typescript-type-system.md)
- [JSON formatting and validation: a practical field guide](../apis-and-data-formats/json-formatting-and-validation.md)
- [Git merge vs rebase](../git-and-github/git-merge-vs-rebase.md)

## What changed from the old posts

- Rewrote `oriz-site/content/blog/2026-07-02-typescript-7-rc-10x-faster/index.mdx` to reflect that **TypeScript 7.0 reached stable GA on 8 July 2026** (not just RC), with 7.1 following later in the year.
- Removed unverified claims from the draft (such as "Bun runtime: Zig -> Rust" and an informal synthetic benchmark) and pointed to the official Microsoft DevBlog announcements for exact deprecated flags.
