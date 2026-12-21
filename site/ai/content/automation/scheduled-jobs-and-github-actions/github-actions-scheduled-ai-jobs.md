---
title: "Scheduled AI Jobs With GitHub Actions: Cron in UTC, Secrets and Free Limits"
description: "How to run daily or hourly AI jobs on GitHub Actions: cron syntax and the IST to UTC conversion, delays and the 5-minute minimum, the 60-day inactivity rule, storing API keys as secrets, committing results and staying within free limits."
slug: github-actions-scheduled-ai-jobs
hub: ai
category: automation
subcategory: scheduled-jobs-and-github-actions
tags: [github-actions, cron, scheduled-jobs, automation, secrets, ci, ai-apis]
type: supporting
tldr: "GitHub Actions can run a script on a schedule for free on public repositories. Cron times are in UTC, so 9:00 AM IST is 30 3 * * *. The shortest interval is every 5 minutes, and runs can start late or be dropped when GitHub is busy, so never schedule exactly on the hour if timing matters. On public repositories, scheduled workflows are disabled after 60 days without repository activity. Keep API keys in repository secrets, never in code or logs, set timeouts and concurrency, validate AI output before committing it, and add workflow_dispatch so you can run the job by hand."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows
  - https://docs.github.com/en/actions/security-for-github-actions/security-guides/using-secrets-in-github-actions
  - https://docs.github.com/en/actions/writing-workflows/choosing-what-your-workflow-does/controlling-permissions-for-github_token
  - https://docs.github.com/en/billing/managing-billing-for-your-products/managing-billing-for-github-actions/about-billing-for-github-actions
  - https://docs.github.com/en/actions/using-jobs/using-concurrency
---

Many useful AI automations are just a timer and a script. Every morning, fetch yesterday's data, ask a model to summarise it, and save the summary. Every hour, check a status page and post a note if something changed. You do not need a server for this. **GitHub Actions** can run the script on GitHub's machines on a schedule.

This post shows how to do it without the usual mistakes. It belongs to the pillar guide [AI automation and workflows](../zapier-and-make/ai-automation-workflows-guide.md).

## What GitHub Actions gives you

A **workflow** is a YAML file in `.github/workflows/`. It says when to run (the trigger) and what to run (jobs and steps). For scheduled work you use the `schedule` trigger with a cron expression.

On the check date, GitHub's billing documentation says standard GitHub-hosted runners are free for public repositories. Private repositories get a monthly allowance of free minutes that depends on your plan, after which usage is billed. Check the billing page for the current allowance before you rely on private-repo minutes.

## A minimal scheduled AI job

```yaml
name: daily-summary

on:
  schedule:
    - cron: "17 3 * * *"   # 08:47 IST every day (03:17 UTC)
  workflow_dispatch:        # lets you run it by hand from the Actions tab

permissions:
  contents: write           # needed only because the job commits a file

concurrency:
  group: daily-summary
  cancel-in-progress: false

jobs:
  summarise:
    runs-on: ubuntu-latest
    timeout-minutes: 10
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - run: npm ci
      - run: node scripts/summarise.mjs
        env:
          AI_API_KEY: ${{ secrets.AI_API_KEY }}
      - name: Commit result if it changed
        run: |
          git config user.name "github-actions[bot]"
          git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
          git add data/summary.json
          git diff --cached --quiet || git commit -m "chore: daily summary"
          git push
```

Pin actions to a version you have checked, or to a commit SHA for stricter supply-chain safety.

## Cron in UTC: the IST conversion

GitHub's schedule uses **UTC**. India Standard Time is UTC plus 5 hours 30 minutes, and India has no daylight saving time, so the conversion never changes during the year.

| You want (IST) | Cron (UTC) |
| --- | --- |
| 6:00 AM daily | `30 0 * * *` |
| 9:00 AM daily | `30 3 * * *` |
| 9:00 AM Monday to Friday | `30 3 * * 1-5` |
| 6:00 PM daily | `30 12 * * *` |
| Midnight IST | `30 18 * * *` (previous day in UTC) |
| Every 15 minutes | `*/15 * * * *` |

The last midnight row trips people up. Midnight IST on 12 December is 18:30 UTC on 11 December. If your job uses "today's date", compute it in IST inside the script, not from the runner's UTC clock.

```javascript
// Today's date in India, independent of the runner's timezone
const todayIST = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit"
}).format(new Date()); // "2026-12-11"
```

## Delays, the 5-minute minimum and dropped runs

GitHub's documentation is clear on three points:

1. **The shortest interval is every 5 minutes.**
2. **Scheduled runs can be delayed during periods of high load.** The start of every hour is the busiest time. Delays of several minutes or more are common, and under very high load some queued runs can be dropped.
3. **Schedules run on the latest commit of the default branch.**

So:

- Pick an odd minute, such as `17` or `43`, instead of `0`.
- Never build something that must run at an exact second. For that, use a real server or a service built for it.
- Make jobs **idempotent**: running twice, or late, must not double-post or corrupt data. Check whether today's output already exists before writing it.

## The 60-day inactivity rule

On public repositories, GitHub disables scheduled workflows after **60 days without repository activity**. A data refresh that runs quietly for two months can simply stop. GitHub sends an email, and you can re-enable the workflow from the Actions tab.

Ways to cope:

- Watch for the email and re-enable.
- If the job commits its output to the repository, those commits count as activity in practice for many users, but do not rely on that alone; check the workflow status monthly.
- Add an alert step to a monitoring check you already have.

## Secrets: keeping API keys safe

- Store keys under **Settings, Secrets and variables, Actions**, and read them as `${{ secrets.NAME }}`.
- GitHub masks secret values in logs, but masking is not perfect. Never `echo` a key, print request headers, or write the key into a file that gets committed.
- Secrets are **not passed to workflows triggered by pull requests from forks**. That is a protection. Do not work around it with `pull_request_target` unless you understand the risk of running untrusted code with secrets.
- Give the workflow token only the permissions it needs with a `permissions:` block. A job that only reads data needs `contents: read`.
- Use a **separate API key** for the workflow, with a spending limit at the provider, so a leak or a loop cannot run up a large bill.

## Making the AI step reliable

A scheduled job runs while you sleep. Treat the AI output as untrusted until it passes checks.

1. **Ask for structured output** in a fixed JSON shape. See [Structured output and JSON from LLMs](../../prompts/structured-output-and-json/llm-structured-output-json.md).
2. **Validate** it with a schema library. If validation fails, retry once, then fail the job loudly.
3. **Fail loudly, not silently.** A job that writes an empty summary and exits with success is worse than a red X. GitHub emails you when a scheduled workflow fails.
4. **Cap the cost.** Set `max_tokens`, limit how many items one run processes, and set `timeout-minutes`.
5. **Keep facts out of the model.** If the summary includes numbers, compute them in code and give them to the model to phrase.
6. **Respect copyright and terms** when the job reads other sites. Store headlines and links, not full articles, unless you have permission.

```mermaid
flowchart LR
  C[Cron in UTC fires, maybe late] --> F[Fetch data]
  F --> N[Compute numbers in code]
  N --> A[AI writes summary in JSON]
  A --> V{Schema valid?}
  V -- yes --> W[Write file if changed, commit]
  V -- no --> R[Retry once, then fail the job]
```

## Where the free option stops

GitHub Actions is great for jobs that run every 15 minutes to once a day, on public data, in a public repository. Choose something else when:

- the data is private and the repository must be private, and your minutes allowance is small;
- you need exact timing or a run more often than every 5 minutes;
- the job needs a local model or a machine on your home network (use n8n or Task Scheduler on that machine; see [Self-host n8n on Windows](../n8n/self-host-n8n-windows.md));
- you need a long-running process, such as a chat bot that listens all day.

## Frequently asked questions

### Why did my 9 AM job run at 2:30 PM?

GitHub cron is UTC. `0 9 * * *` is 9:00 UTC, which is 2:30 PM IST. Use `30 3 * * *` for 9 AM IST.

### Why did my scheduled workflow stop running?

Common causes: the repository had no activity for 60 days (public repos), the workflow file is not on the default branch, the YAML has an error, or the job failed and you missed the email. Check the Actions tab.

### Can I run a job every minute?

No. The minimum is every 5 minutes, and even that can be delayed.

### Is it safe to put my API key in the workflow file?

No. Put it in repository secrets. Anything in the file is visible to everyone on a public repository and stays in Git history.

## Related

- Pillar: [AI automation and workflows: the complete guide](../zapier-and-make/ai-automation-workflows-guide.md)
- [AI APIs with your own keys](../ai-apis-and-own-keys/ai-apis-own-keys-guide.md)
- [Structured output and JSON from LLMs](../../prompts/structured-output-and-json/llm-structured-output-json.md)
- [AI coding agent safety and secrets](../../coding-agents/agent-safety-and-secrets/ai-coding-agent-safety-secrets.md)
