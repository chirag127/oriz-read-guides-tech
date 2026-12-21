---
title: "Zapier vs Make vs n8n: Free Limits, Pricing Units and Real Costs in India"
description: "How Zapier tasks, Make operations and n8n executions are counted, what each free plan really covers, when self-hosting n8n wins, and worked monthly costs for a small Indian business."
slug: zapier-vs-make-vs-n8n
hub: ai
category: automation
subcategory: zapier-and-make
tags: [zapier, make, n8n, automation, pricing, self-hosting, no-code]
type: supporting
tldr: "Zapier is the easiest and has the most ready-made app connections, but its free plan covers only 100 tasks a month and each action step counts. Make has a visual flowchart editor that handles branches and loops well, and bills by operations or credits. n8n's Community Edition is free to self-host with no run limits beyond your hardware, under the Sustainable Use License. For a few simple automations, start on Zapier or Make free. Once you pass a few hundred runs a month or need private data and local AI, n8n on a spare PC is usually cheapest."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://zapier.com/pricing
  - https://help.zapier.com/hc/en-us/articles/8496196837261
  - https://www.make.com/en/pricing
  - https://www.make.com/en/help/general/pricing-and-operations
  - https://docs.n8n.io/choose-how-to-use-n8n
  - https://docs.n8n.io/n8n-community-license/community-license/license-faq
  - https://n8n.io/pricing/
---

Three tools dominate visual workflow automation: **Zapier**, **Make** and **n8n**. All three connect apps, all three now have AI steps, and all three have a free way in. The real differences are how they count usage, where they run and how much control you get.

This post compares them for an Indian freelancer, student or small business deciding where to build. It belongs to the pillar guide [AI automation and workflows](ai-automation-workflows-guide.md).

## The short answer

| If you... | Pick |
| --- | --- |
| Want the fastest start, no server, and a popular app connector for everything | Zapier |
| Need branches, loops and data mapping in a visual flowchart | Make |
| Run many workflows, handle private data or want local AI models | n8n (self-hosted) |
| Have no spare PC and need more than a few hundred runs a month | Make or n8n Cloud; compare the current prices |
| Want zero cost and can write a little code | n8n self-hosted, Google Apps Script or GitHub Actions |

## How each tool counts usage

This is where most surprises come from. The same workflow can use very different amounts of each tool's allowance.

### Zapier: tasks

A **Zap** is a trigger plus one or more actions. Zapier counts a **task** each time an action step runs successfully. The trigger itself usually does not count, and some built-in steps (such as filters and formatter steps on many plans) do not count either. Zapier's help centre lists which steps are free.

On the check date, Zapier's pricing page listed a free plan with **100 tasks a month**. A Zap with one trigger and three actions that runs 30 times uses about 90 tasks.

### Make: operations and credits

A Make **scenario** is a flowchart of modules. Historically, Make counted an **operation** every time a module ran, including the trigger module checking for new data. In 2025 Make moved its plans to **credits**, where most module runs cost one credit and some AI features cost more. Check Make's pricing and help pages for the exact current rules and free allowance.

The practical difference: a scenario that checks for new emails every 15 minutes uses credits even when there are no new emails, unless you use an instant (webhook) trigger.

### n8n: executions

n8n counts an **execution** as one full run of a workflow, however many nodes it has. On n8n Cloud, plans cap executions per month. When you **self-host the Community Edition**, there is no execution cap; your limit is your CPU, memory and disk.

That difference matters for AI workflows. A workflow with ten steps counts as one execution in n8n, but could be ten tasks in Zapier.

| | Zapier | Make | n8n |
| --- | --- | --- | --- |
| Unit | Task (per successful action) | Operation or credit (per module run) | Execution (per workflow run) |
| Trigger counted? | Usually no | Polling checks can use credits | Not separately |
| Ten-step workflow, one run | Up to about 9 tasks | About 10 credits | 1 execution |
| Free plan | 100 tasks a month (check date) | Monthly credit allowance | Self-host: no cap |

## Features that matter in practice

| | Zapier | Make | n8n |
| --- | --- | --- | --- |
| App connectors | The largest library | Large | Large, plus a generic HTTP node for any API |
| Editor | Linear steps with paths | Visual flowchart | Visual node canvas |
| Branches and loops | Paths; loops on higher plans | Strong (routers, iterators, aggregators) | Strong (IF, Switch, Loop, Merge) |
| Custom code | Code steps in JavaScript or Python | Limited custom functions | JavaScript and Python Code nodes |
| AI steps | Built-in AI actions and agents | AI modules and agents | AI Agent node, LLM nodes, vector stores, local Ollama |
| Self-hosting | No | No | Yes, Community Edition |
| Local data and models | No | No | Yes |
| Error handling | Auto-replay on some plans | Error handler routes | Error workflows, retries per node |
| Licence | Proprietary SaaS | Proprietary SaaS | Sustainable Use License (source-available) |

## Worked example: a small shop in Pune

The shop gets about 40 orders a day through its website and WhatsApp. It wants each order to:

1. trigger on a new order (webhook);
2. look up the product in a Google Sheet;
3. ask an AI model to write a one-line packing note from the customer's message;
4. add a row to an orders sheet;
5. send a Telegram message to the packing staff.

That is a trigger plus four actions, run about 1,200 times a month.

| | Zapier | Make | n8n self-hosted |
| --- | --- | --- | --- |
| Usage per month | About 4,800 tasks | About 6,000 credits (five modules per run, more for AI) | 1,200 executions |
| Fits the free plan? | No (100 tasks) | No, at typical free allowances | Yes |
| Extra running cost | A paid plan in USD | A paid plan in USD or EUR | Power for a spare PC; AI API calls |

The AI calls cost the same whichever tool sends them, because you pay the model provider. With a small model and a short prompt, 1,200 calls a month is often within a free API tier or costs very little. See [AI API and token costs in India](../../pricing/api-and-token-costs/ai-api-token-costs-india.md).

> [!NOTE]
> **Check prices on the day you buy**
>
> Zapier, Make and n8n Cloud all bill in foreign currency for most Indian users and change plans often. Look at the official pricing page, choose monthly billing first, and remember your bank's foreign currency markup and GST on that markup. The rules are explained in [AI subscription prices in India](../../pricing/plan-prices-india-vs-world/ai-subscription-prices-india.md).

## When to self-host n8n, and when not to

Self-hosting is not free in effort. It is worth it when:

- you run more than a few hundred workflow runs a month;
- your data is private (customer details, invoices, health or HR records) and you do not want it in a third-party cloud;
- you want to call a local model with Ollama;
- you already keep a PC or small server running.

It is not worth it when:

- you need two or three small automations and the free plans cover them;
- nobody on the team will apply updates and take backups;
- the PC at home goes off every night and the workflow must run 24 hours a day.

The setup guide, including the Windows file permission fix, is [Self-host n8n on Windows without Docker](../n8n/self-host-n8n-windows.md).

## Moving between tools

Workflows do not export cleanly from one tool to another. Each has its own format. To keep moving cheap:

- **Keep business logic in data, not in the workflow.** Product lists, price rules and message templates in a sheet or database can be read by any tool.
- **Keep prompts in one place.** Store your AI prompts as text in a sheet or a file, and read them in the workflow. Then the prompt survives a tool change.
- **Use webhooks at the edges.** If your website sends orders to a webhook URL, you can point that URL at a different tool later.
- **Document each workflow in five lines:** trigger, steps, check, action, owner.

## The licence question for n8n

n8n is source-available under its Sustainable Use License, not an OSI open-source licence. According to n8n's licence FAQ, you may self-host it free for your own business and for building workflows for clients. You may not sell n8n itself as a hosted service where your customers run their own workflows on your instance, without a commercial agreement. If you are an agency, read the FAQ before you design your offer.

## Frequently asked questions

### Which is cheapest for 1,000 runs a month?

Self-hosted n8n, if you have a PC that stays on. It has no run limit. Among cloud tools, compare Make and Zapier's current entry plans for your exact step count, because their units differ.

### Does Zapier count failed steps as tasks?

Zapier counts tasks for successful actions. Its help centre explains the exceptions. Filters that stop a Zap usually do not use tasks.

### Can I use AI in the free plans?

Yes. All three let you call AI models, either through built-in AI steps or through an HTTP step with your own API key. Built-in AI features on cloud plans may use extra credits.

### Is Make easier than n8n?

Make is easier for non-developers because there is nothing to install. n8n's editor is similar in difficulty once it is running, and its Code node is more flexible.

## Related

- Pillar: [AI automation and workflows: the complete guide](ai-automation-workflows-guide.md)
- [Self-host n8n on Windows without Docker](../n8n/self-host-n8n-windows.md)
- [WhatsApp and Telegram AI bots](../whatsapp-and-telegram-bots/whatsapp-telegram-ai-bots.md)
- [AI API and token costs in India](../../pricing/api-and-token-costs/ai-api-token-costs-india.md)
