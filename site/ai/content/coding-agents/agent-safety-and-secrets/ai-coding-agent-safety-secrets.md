---
title: "AI Coding Agent Safety and Secrets: Hardening Your Workspace"
description: "How to stop AI coding agents from leaking API keys, obeying prompt injections in GitHub issues or running destructive shell commands: permission rules, hooks, secret scanning, MCP isolation and Indian employer policies."
slug: ai-coding-agent-safety-secrets
hub: ai
category: coding-agents
subcategory: agent-safety-and-secrets
tags: [security, coding-agents, secrets, prompt-injection, hooks, betterleaks, gitleaks, mcp]
type: supporting
tldr: "A coding agent combines untrusted text from the internet with shell access on your machine. Five controls block almost all real incidents: deny reads of .env, SSH keys and cloud credentials in agent permissions; require human approval for pushes, deploys, deletes and network uploads; treat web pages, issues, READMEs and MCP outputs as untrusted data; run a secret scanner such as Gitleaks or Betterleaks before every push to a public repo; and never open employer or client repositories with an unapproved personal AI account."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://owasp.org/www-project-top-10-for-large-language-model-applications/
  - https://code.claude.com/docs/en/hooks
  - https://code.claude.com/docs/en/settings
  - https://opencode.ai/docs/
  - https://github.com/gitleaks/gitleaks
  - https://www.meity.gov.in/data-protection-framework
---

Giving a coding agent terminal access feels magical until it runs `git push --force`, reads `.env` to "help debug" an error, or follows a hidden prompt tucked inside a GitHub issue comment.

None of these are theoretical attacks. Every one of them happens in real developer workspaces. You do not need to stop using coding agents to stay safe — you need a few deterministic guardrails that do not rely on the model "remembering" to behave.

This post lays out a practical hardening setup for solo developers and teams in India. It belongs to the pillar guide [AI coding agents and MCP](../claude-code/ai-coding-agents-mcp-guide.md).

## The threat model in plain words

A coding agent has what security researchers call the **lethal trifecta** when all three are present at once:

1. **Access to private data** (your `.env` files, SSH keys, browser cookies, client source code).
2. **Exposure to untrusted content** (web search results, third-party npm READMEs, GitHub issues, error logs from users, external MCP responses).
3. **Ability to act outside the sandbox** (running shell commands, making outbound HTTP requests, pushing to Git, sending emails or messages).

```mermaid
flowchart LR
  U[Untrusted input: web page, GitHub issue, npm README] --> M[Coding agent model]
  S[Private local files: .env, ~/.ssh, AWS creds] --> M
  M --> X[Outbound action: curl, git push, MCP write]
  G1[Control 1: Deny secret paths] -.blocks.-> S
  G2[Control 2: Approval gate on push and network] -.blocks.-> X
  G3[Control 3: Pre-push secret scanner] -.catches leaks.-> X
```

Security is about breaking that chain so a single tricked model turn cannot read a secret and ship it out.

## Control 1: lock secrets out of the agent's reach

Instructions in `AGENTS.md` ("please do not read `.env`") are weak, because prompt injection or a debugging loop can override them. Enforce path denials in the agent's **permission configuration**, which runs outside the model.

Paths you should deny read and edit access to by default:

- `.env`, `.env.*` (keep `.env.example` readable, with fake placeholder values only);
- `.secrets/`, `*.pem`, `*.key`, `*.p12`, `id_rsa`, `id_ed25519`;
- cloud and package manager credential files (`~/.aws/credentials`, `~/.npmrc`, `~/.pypirc`, `~/.config/gh/hosts.yml`, `~/.docker/config.json`).

In Claude Code, permission deny rules live in `.claude/settings.json` (project) or `~/.claude/settings.json` (user). In OpenCode and IDE agents, configure equivalent tool permission and ignore files (such as `.cursorignore`).

> [!WARNING]
> **Ignore files do not block shell commands**
>
> An editor ignore file often hides `.env` from the built-in file reader, but if the agent is allowed to run `cat .env` or `Get-Content .env` in the terminal without asking, it can bypass the ignore file. Block secret reads in both file tools and shell command hooks.

## Control 2: gate destructive and outbound commands

Never turn on blanket "auto-approve everything" ("YOLO mode") on your daily laptop. Split commands into three tiers:

| Tier | Examples | Policy |
| --- | --- | --- |
| **Safe read and local test** | `git status`, `git diff`, `npm test`, `pytest`, `astro check` | Safe to allow inside the project folder |
| **Local file edits** | Editing source and test files inside the current repo | Allow with clean Git status so `git diff` is easy to inspect |
| **High-impact or outbound** | `git push`, `git reset --hard`, `rm -rf`, `curl`/`Invoke-WebRequest` posting data, deploys, `npm publish`, editing `~/.bashrc` or hooks | Always require explicit human approval |

If you genuinely need unattended autonomous loops (for example, running a long migration or fuzzing suite), run the agent inside an **isolated container or disposable VM** with zero personal credentials and a scoped Git token.

## Control 3: use hooks for deterministic checks

Hooks run shell scripts before or after tool calls, completely outside the LLM's control. Three high-value hooks take ten minutes to set up:

1. **Pre-command guard:** reject any shell command matching destructive patterns (`rm -rf /`, `git push --force`, `git reset --hard`, reading `.env` or `~/.ssh`).
2. **Pre-push secret scan:** before any `git push`, run a secret scanner across staged commits.
3. **Audit log:** append timestamped tool calls to a local log file (excluding stdin/secrets) so you can trace what an agent did if something breaks.

## Control 4: scan before every push to a public repo

Developers in India frequently maintain public portfolio repos, open-source packages or blogs on the same Windows or Mac laptop they use for work. Three kinds of leaks happen constantly:

- **Live credentials:** OpenAI, Gemini, Firebase, Cloudflare, AWS or GitHub tokens pasted during debugging.
- **Internal corporate details:** employer email addresses (`@company.com`), internal hostnames, Jira ticket text, or customer names.
- **Local machine paths:** your user-profile folder path (which often contains a work ID) baked into generated logs, configs or test snapshots.

Run a fast scanner such as **Gitleaks** or **Betterleaks** before pushing to any public repository, plus a simple grep for your work username, work email domain and local `Users/` paths. Also enable GitHub's built-in **Secret Scanning and Push Protection** (free for public repositories).

If a key *does* leak to a public GitHub repo:
1. **Revoke and rotate the key immediately.** Assume bots scraped it within seconds.
2. Removing the line in a later commit does **not** remove it from Git history. Rotating the credential is what actually closes the hole.

## Control 5: harden MCP servers and untrusted inputs

- **Audit every MCP server** before installing it. Read its source code or stick to official servers from vendors you already trust.
- **Pin exact versions** in your MCP config instead of floating `@latest`.
- **Use read-only credentials** for database and analytics MCP servers. Never connect an agent to a production write database.
- **Never give an agent full email or chat send permissions** without per-message human confirmation, especially if the same agent reads incoming messages from strangers.
- **Separate untrusted downloads.** If you ask an agent to inspect a downloaded archive or unknown repo, put it in a separate empty directory and never run `npm install` (which runs arbitrary `postinstall` scripts) without checking `package.json` first.

## Indian workplace, client NDA and DPDP Act rules

If you work for an Indian IT services company, a bank, a fintech or a startup handling customer data:

1. **Check your written AI policy first.** Many employers explicitly prohibit pasting client code, tickets, logs or customer details into personal AI tools, even paid personal accounts.
2. **Keep personal and corporate Git identities separate.** Use your GitHub noreply email (`<id>+<user>@users.noreply.github.com`) for personal public repos, and configure corporate repos separately so you never leak a work email into public commits.
3. **Never paste real customer PII into prompts.** Under India's Digital Personal Data Protection Act, 2023, businesses face obligations around personal data processing. Anonymise logs and database dumps (replace real names, phone numbers, PANs and Aadhaar numbers with synthetic fixtures) before debugging with any cloud model.
4. **Use approved enterprise tiers for work.** Where work requires AI coding help, ask for an employer-provisioned seat with zero-data-retention terms (or Bedrock/Vertex AI in an approved region) rather than sneaking work code into a personal free account.

## A five-minute workspace hardening checklist

- [ ] Add `.env`, `.env.*`, `.secrets/`, `*.pem`, `*.key` and `~/.ssh` to your agent's permission deny list.
- [ ] Keep human approval enabled on `git push`, `rm`, deploys and outbound network calls.
- [ ] Enable GitHub Push Protection on all public repositories.
- [ ] Install a local secret scanner (Gitleaks or Betterleaks) and run it before every public push.
- [ ] Pin versions on every MCP server and strip write permissions from staging/DB connectors.
- [ ] Confirm your Git `user.email` in personal repos is not your employer's email.
- [ ] Never run `npm install` or Python scripts inside an untrusted repo without inspecting lifecycle scripts first.

## Frequently asked questions

### Is running a local model like Ollama completely safe from prompt injection?

No. A local model keeps your data from leaving your network via the model API, which is a huge privacy win. However, if that local model has shell tools and reads a malicious web page or README, it can still be tricked into running a destructive local command or `curl`-ing a file out. Keep the same permission rules for local agents.

### Is turning off "model training" in settings enough for work code?

Usually not by itself. Even with training turned off, consumer plans may retain logs for abuse monitoring for weeks and lack the data-processing agreements, audit logs and regional controls that employers and clients require. Follow your employer's approved tool list.

### What if I accidentally committed an API key to a public repo?

Revoke the key in the provider's console first — before you even touch Git. Then check the provider's usage logs for unauthorised calls, remove the key from your code and history, and add a pre-push scanner so it cannot happen again.

### Can an agent edit its own permission file?

If you allow the agent to edit `.claude/settings.json`, `AGENTS.md` or hook scripts without asking, a prompt injection could tell it to weaken its own rules. Keep permission and hook config files behind explicit human approval.

## Related

- Pillar: [AI coding agents and MCP: the complete guide](../claude-code/ai-coding-agents-mcp-guide.md)
- [Model Context Protocol (MCP) explained](../mcp/model-context-protocol-mcp-guide.md)
- [Reviewing AI-written code](../reviewing-ai-written-code/reviewing-ai-written-code.md)
- [Claude Code vs OpenCode](../cli-agents/claude-code-vs-opencode.md)
