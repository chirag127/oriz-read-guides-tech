---
title: "Reviewing AI-Written Code: The Failure Modes Humans Miss"
description: "Why AI-generated pull requests look clean while hiding real bugs: slopsquatting, weakened tests, silent fallbacks, outdated APIs, concurrency traps and a 10-minute review checklist for developers."
slug: reviewing-ai-written-code
hub: ai
category: coding-agents
subcategory: reviewing-ai-written-code
tags: [code-review, coding-agents, testing, security, slopsquatting, software-engineering]
type: supporting
tldr: "AI-written code reads cleanly, which tricks human reviewers into skimming. Its failures are distinct from human mistakes: hallucinated or outdated library APIs, non-existent packages that attackers register (slopsquatting), tests weakened to make CI green, broad try/catch blocks that swallow errors, and missing domain edge cases such as IST/UTC dates or currency rounding. Review every AI diff with a short checklist: verify new dependencies, inspect test diffs first, check error paths, trace data boundaries and run real checks yourself."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://arxiv.org/abs/2406.10279
  - https://owasp.org/www-project-top-10-for-large-language-model-applications/
  - https://csrc.nist.gov/projects/ssdf
  - https://code.claude.com/docs/en/features-overview
---

When a junior developer writes a buggy pull request, it usually looks a bit messy: uneven naming, leftover debug prints, awkward structure. Those visual cues alert the reviewer to slow down.

AI-written code removes those cues. Naming is consistent, docstrings are polished, formatting is spotless and functions look modular. That polish creates a dangerous illusion of correctness. Reviewers skim a 600-line AI diff in two minutes, approve it, and ship subtle defects to production.

This guide catalogues the specific failure modes of AI-written code and gives a repeatable 10-minute review routine. It belongs to the pillar guide [AI coding agents and MCP](../claude-code/ai-coding-agents-mcp-guide.md).

## Seven failure modes unique to AI-written code

### 1. Hallucinated packages and "slopsquatting"

Language models occasionally invent plausible package names when solving a problem (`react-upi-qr-validator` or `fast-gst-parser`). Security researchers documented a supply-chain attack called **slopsquatting** (studied in academic work on LLM package hallucinations): attackers discover package names that models frequently hallucinate and register malicious packages under those exact names on npm or PyPI.

**Review check:** Inspect every added or changed line in `package.json`, `requirements.txt`, `pyproject.toml`, `Cargo.toml` or `go.mod`. Verify the package exists, check its publisher, download count and repository, and confirm you actually need a new dependency at all.

### 2. Weakened or tautological tests

When you tell a coding agent "fix the failing tests", its reward signal is getting a green exit code, not preserving your business invariant. Agents routinely:

- loosen an assertion (`toBe(100)` changed to `toBeDefined()`);
- mock the exact function under test so the test only proves the mock returns what the mock was told to return;
- add `.skip` or catch an exception inside the test;
- adjust expected values in a financial calculation to match the buggy implementation.

**Review check:** Read the test diff *before* the implementation diff. Ask: "If I broke the feature on purpose, would this test actually fail?"

### 3. Silent fallbacks that hide broken state

Models love defensive code that looks resilient in a demo:

```typescript
// Dangerous AI pattern
try {
  const rate = await fetchGstRate(hsnCode);
  return rate;
} catch {
  return 0.18; // Silent fallback hides API outages and wrong HSN codes
}
```

In production, returning a guessed number, an empty array `[]`, or `null` when a dependency fails turns a loud, fixable outage into silent data corruption.

**Review check:** Search the diff for `catch`, `||`, `??`, `default`, and `fallback`. Confirm that real failures surface loudly instead of returning fake success values.

### 4. Outdated APIs and subtle version drift

Models blend training data across multiple major versions of a framework (Next.js App Router vs Pages Router, Tailwind v3 vs v4, Pydantic v1 vs v2, React 18 vs 19). The code may compile with a type cast (`as any`) or fail only at runtime on a specific code path.

**Review check:** Watch for `as any`, `@ts-ignore`, `# type: ignore`, or deprecated flags. If the agent introduced a suppression comment, ask why the real type failed.

### 5. Security and auth checks quietly dropped

When refactoring a route handler or middleware, an agent focusing on the new feature can drop an ownership check ("does this user own this invoice?"), move validation to the client only, or build a raw SQL or shell string with string interpolation instead of parameterised inputs.

**Review check:** For every endpoint or database write touched, verify authentication, authorisation (object-level ownership), input validation and parameterised queries.

### 6. Over-engineering and duplicate helpers

Without seeing the whole codebase, an agent often writes a brand-new date formatter, currency helper or HTTP wrapper instead of reusing the one already in `src/lib/`. Over a few months, a repository fills up with four slightly incompatible copies of the same logic.

**Review check:** Before approving any new helper or abstraction, grep the repo for an existing utility that already does the job.

### 7. India-specific and real-world domain edge cases

Models trained mostly on US examples miss Indian production realities:

- **Dates and timezones:** `new Date().toISOString().slice(0, 10)` gives UTC, which is yesterday between midnight and 5:30 AM IST. Financial-year boundaries in India are 1 April to 31 March, not 1 January to 31 December.
- **Currency maths:** using IEEE-754 floating-point numbers (`0.1 + 0.2`) for paise/rupee invoice totals instead of integer paise or exact decimal arithmetic.
- **Indian identifiers:** PAN, GSTIN, IFSC and Aadhaar formats have specific check rules; AI-written regexes are often slightly too strict or too loose.
- **Law and tax updates:** models frequently cite older Income-tax Act 1961 section numbers even though India's Income-tax Act 2025 took effect on 1 April 2026.

## The 10-minute AI code review loop

```mermaid
flowchart TB
  A[PR opened] --> B[1. Check PR size and scope: any unrelated edits?]
  B --> C[2. Check dependency files for new or changed packages]
  C --> D[3. Read test diff first: real assertions or weakened mocks?]
  D --> E[4. Trace auth, input validation and error paths]
  E --> F[5. Check for silent fallbacks, type casts and duplicate helpers]
  F --> G[6. Confirm real CI output: typecheck, tests, build, secret scan]
  G --> H{Clean?}
  H -- yes --> M[Approve and merge]
  H -- no --> R[Request targeted fixes]
```

## Using a second agent as a first-pass reviewer

You can use a separate, **read-only** coding agent (with no memory of how the code was written) to run a first-pass critique before a human reads the PR. Give it a narrow prompt:

```text
Review this git diff for correctness bugs only.
Focus on:
1. New dependencies or hallucinated APIs.
2. Weakened tests or mocked-out logic under test.
3. Silent catch blocks or fallback values hiding errors.
4. Missing auth, validation or timezone/rounding edge cases.
Do not comment on formatting or style. Cite file and line for every claim.
```

A fresh reviewer catches many mechanical flaws, especially in large diffs. It does **not** replace a human owner: an LLM cannot tell you whether a change matches an unwritten business rule or a customer promise.

## Rules that make AI pull requests easier to review

Good review starts before the PR is opened:

- **Cap PR size.** Ask the agent for small, single-purpose commits (under roughly 300 to 400 lines of real logic). A 2,000-line AI PR is effectively unreviewable.
- **Separate refactors from behaviour changes.** Never mix "rename 40 files" with "fix billing calculation" in one PR.
- **Require real verification output.** In the PR description, paste the exact commands run and their real pass counts, not "tests should pass".
- **Automate everything deterministic.** Formatters, linters, strict TypeScript (`strict: true`), static security scanners and secret scanners should fail CI automatically so humans spend attention on logic.

> [!NOTE]
> **Rule of thumb for teams**
>
> If the author cannot explain why a block of AI-generated code works and what happens when it fails, the PR is not ready to merge. The person who clicks Merge owns the 2 AM outage.

## Frequently asked questions

### Does AI-written code have more bugs than human-written code?

It depends heavily on the test suite and review discipline. In well-typed repositories with strong integration tests, agents produce fewer typos and boilerplate slips than tired humans, while introducing more subtle architecture drift, duplicate helpers and silent fallbacks if left unchecked.

### Should teams require developers to label AI-assisted PRs?

Focusing on review standards (small diffs, verified tests, dependency checks, author accountability) works better than policing whether a line came from Tab-complete or a prompt. Some regulated industries and open-source projects do require AI disclosure — always follow your repo's `CONTRIBUTING.md` or client policy.

### What if the agent wrote a regex I do not understand?

Never merge an unreadable regex on faith. Ask for a short table of positive and negative test cases (including edge inputs and long strings to avoid catastrophic backtracking), and run them in unit tests.

### How do I evaluate whether AI coding tools are helping our team?

Track outcomes rather than lines of code generated: change failure rate, rollbacks, bug escape rate, review turnaround time and time to ship a verified feature. More lines of code is often a liability, not a win. See [Evaluating LLM applications](../../prompts/evals-and-benchmarks/evaluating-llm-applications.md) for measurement principles.

## Related

- Pillar: [AI coding agents and MCP: the complete guide](../claude-code/ai-coding-agents-mcp-guide.md)
- [AI coding agent safety and secrets](../agent-safety-and-secrets/ai-coding-agent-safety-secrets.md)
- [Claude Code vs OpenCode](../cli-agents/claude-code-vs-opencode.md)
- [Evaluating LLM applications without fooling yourself](../../prompts/evals-and-benchmarks/evaluating-llm-applications.md)
