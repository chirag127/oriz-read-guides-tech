---
title: "Claude Code vs OpenCode: Which Terminal Coding Agent Fits Your Work"
description: "A practical comparison of Claude Code and OpenCode: licence, model choice, project instructions, extension points, subagents, Windows support, cost in India and five side-by-side tasks."
slug: claude-code-vs-opencode
hub: ai
category: coding-agents
subcategory: cli-agents
tags: [claude-code, opencode, coding-agents, mcp, agents-md, developer-tools, terminal]
type: supporting
tldr: "Claude Code is Anthropic's managed coding agent: polished, tied to Claude models, strong on hooks, skills, subagents and plugins, and paid through a Claude plan or API. OpenCode is MIT-licensed, works with many model providers including local ones, and suits people who want to self-host or mix free and paid models. Both read AGENTS.md, both support MCP and both run subagents. Pick by your model stack and licence needs, not by feature count."
author: "Chirag Singhal"
published: 2026-07-02
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://code.claude.com/docs/en/features-overview
  - https://code.claude.com/docs/en/memory
  - https://code.claude.com/docs/en/hooks
  - https://code.claude.com/docs/en/plugins/overview
  - https://claude.com/changelog/claude-code-reads-agents-md
  - https://claude.com/pricing
  - https://opencode.ai/docs/
  - https://dev.opencode.ai/changelog
  - https://github.com/anomalyco/opencode
  - https://modelcontextprotocol.io/
---

Terminal coding agents changed how many developers work in 2026. You describe a change, the agent reads the repository, edits files, runs the tests and reports what it did. Two tools lead the open terminal space: **Claude Code** from Anthropic and **OpenCode**, an MIT-licensed project now at `anomalyco/opencode` (it was `sst/opencode`).

This post compares them for a developer deciding which one to install. It is a rewrite of a July 2026 hands-on comparison, updated with the changes since then. Version-specific details can move quickly, so the "last checked" date above matters. For the wider picture of agents, read [AI agents explained](../multi-agent-workflows/ai-agents-explained.md).

## The short answer

| If you... | Pick |
| --- | --- |
| Already pay for a Claude plan and want the smoothest experience | Claude Code |
| Want to use OpenAI, Google, DeepSeek or local Ollama models | OpenCode |
| Need an open-source tool you can fork and audit | OpenCode |
| Want ready-made skills, hooks and a plugin marketplace | Claude Code |
| Work on Windows without WSL | Claude Code has the more mature native install |
| Want to mix free and paid models per task | OpenCode |

Most heavy users end up with both. They read the same instruction file, they both speak MCP, and switching costs almost nothing.

## Core differences

| | Claude Code | OpenCode |
| --- | --- | --- |
| Maker and licence | Anthropic; the CLI is proprietary, the Claude Agent SDK is open source | Open source under the MIT licence |
| Models | Claude models, through a Claude plan, the Anthropic API, AWS Bedrock or Google Vertex AI | Many providers through your own keys, plus local models; optional curated hub |
| Project instructions | `CLAUDE.md`; since September 2026 it also reads `AGENTS.md` when a project has no `CLAUDE.md` | `AGENTS.md`, with a `CLAUDE.md` fallback |
| Extension points | Hooks, skills, subagents, MCP servers and plugins that bundle them | Plugins written in JavaScript or TypeScript, custom commands, agents, MCP |
| Subagents | Built-in and user-defined, can run in parallel and in the background | Built-in primary and subagents, user-defined |
| MCP | Yes, local and remote servers, per-tool permissions | Yes, local and remote servers, per-tool permissions |
| Language servers | Through MCP servers | LSP integration; check your version's docs, as newer config versions changed how servers start |
| Surfaces | Terminal, VS Code, JetBrains, desktop app, web | Terminal, VS Code, desktop, headless server mode |
| Cost | Included in Claude Pro and Max plans, or pay per token | Free software; you pay your model provider, or nothing for local models |

## Project instructions: one file for both

The most useful convergence in 2026 is the shared instruction file. `AGENTS.md` is a plain Markdown file at the repository root that tells any agent how to build, test and behave in that project.

Claude Code's memory documentation now says a repository can use `AGENTS.md` without adding a `CLAUDE.md`, an import or a setting. OpenCode treats `AGENTS.md` as its primary file. So one file serves both tools.

A good `AGENTS.md` is short and concrete:

- the commands to install, type-check, test and build, with what a healthy result looks like;
- hard rules, such as "never commit `.env`" or "do not change deployment config";
- where things live in the repository;
- what to run before saying the work is done.

Long prose about style matters less than exact commands. Agents follow commands well and vague advice badly.

## Extending each tool

### Claude Code

Claude Code has five distinct extension mechanisms:

- **Hooks** run your own scripts or HTTP calls on events such as a tool call or the end of a turn. They can block a command, add context or log activity.
- **Skills** package instructions and supporting files for a type of task. Claude can load a skill on its own when the task matches its description, or you can call it as a slash command.
- **Subagents** are separate assistants with their own instructions and tools. The main agent delegates work to them, often several at once.
- **MCP servers** connect the agent to outside tools: a browser, a database, documentation search, an issue tracker.
- **Plugins** bundle skills, hooks, subagents and MCP servers so a team can install them in one step.

### OpenCode

OpenCode puts most of its extension power into **plugins** written in JavaScript or TypeScript. A plugin exports functions that run on events such as a tool call or a session change, and it can use any npm package. Custom commands are Markdown files with front matter, and you can define your own agents with their own model and permissions.

The trade-off is clear. Claude Code gives you more ready-made pieces. OpenCode gives you a programmable runtime and leaves the pieces to you.

## Five tasks, side by side

These were run in July 2026 on the same Windows 11 workspace with both tools installed. Details may differ in current versions.

1. **Read the instruction file and list the top rules.** Both picked up `AGENTS.md` with no extra setup and gave correct answers. OpenCode took about 25 seconds from a cold start on a free model.
2. **Find a symbol and rename it.** Both handled text-level renames well. For symbol-aware renames, OpenCode used its language-server integration, while Claude Code used an MCP server for code navigation.
3. **Spawn a research subagent.** Both support it. In OpenCode, subagents could only be started from inside a session, not from the shell command that runs a one-off task.
4. **Run a hook on every prompt.** Claude Code needed a short JSON block in settings. OpenCode needed a small TypeScript plugin, which took longer to set up but could use any npm package.
5. **Call an MCP tool.** Both worked. Claude Code's deferred tool loading kept large tool lists out of the prompt until needed, which matters when you connect dozens of servers.

## Cost in India

- **Claude Code** comes with Claude Pro and Max plans. Reported India prices in December 2026 are Rs 2,399 a month for Pro (Rs 1,999 a month billed yearly) and about Rs 11,999 or Rs 23,999 a month for the Max tiers. Heavy agent use hits Pro limits quickly; Max is aimed at all-day use. You can also pay per token through the API.
- **OpenCode** costs nothing itself. You pay your model provider, or nothing if you run local models with Ollama or use free API tiers. Quality on free and local models is lower, especially for large refactors.

The full price picture, including GST on foreign subscriptions, is in [AI subscription prices in India](../../pricing/plan-prices-india-vs-world/ai-subscription-prices-india.md).

## Safety rules that apply to both

An agent that can run shell commands can also delete files, leak secrets or push broken code. Whichever tool you use:

- Start new projects with read-only or ask-before-edit permissions.
- Keep secrets out of the repository and out of the agent's reach. Deny reads of `.env` files in the permission settings.
- Treat web pages, issues, READMEs and logs the agent reads as untrusted input. Prompt injection through those files is a real attack.
- Review every diff before you commit. Run the tests yourself before you merge.
- Never let an agent deploy to production or force-push without a human step.

## Verdict

The two tools are closer than the online debate suggests. The real differences are three:

1. **Managed vs open.** Claude Code is a polished product tied to Anthropic's models. OpenCode is MIT-licensed and works with almost any model.
2. **Ready-made vs programmable.** Claude Code ships more built-in skills and a marketplace. OpenCode offers a JavaScript plugin runtime.
3. **Where your models come from.** If Claude is your main model, Claude Code is the shortest path. If you mix providers or run local models, OpenCode fits better.

## Related

- [AI agents explained: tool loops, MCP and multi-agent workflows](../multi-agent-workflows/ai-agents-explained.md)
- [Run an LLM locally on a 16 GB laptop](../../local-ai/hardware-ram-gpu-and-quantization/run-llm-locally-16gb-laptop.md): local models for OpenCode
- Pillar: [AI coding agents and MCP: the complete guide](../claude-code/ai-coding-agents-mcp-guide.md)
- [Cursor vs GitHub Copilot vs Claude Code](../ide-agents-cursor-copilot/cursor-vs-github-copilot-vs-claude-code.md)
- [AI assistants in India](../../assistants/comparisons/ai-assistants-india-guide.md)
