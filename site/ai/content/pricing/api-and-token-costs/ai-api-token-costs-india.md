---
title: "AI API and Token Costs in India: How to Work Out What a Request Really Costs in Rupees"
description: "How AI API pricing per million tokens works, how to estimate the cost of one request and a month of use in rupees, why Indian-language text can cost more, GST and card markup on dollar billing, and how to cap spending."
slug: ai-api-token-costs-india
hub: ai
category: pricing
subcategory: api-and-token-costs
tags: [ai-pricing, api-costs, tokens, openai-api, gemini-api, gst, oidar, budgeting]
type: supporting
tldr: "AI APIs charge per million tokens, with output tokens usually several times dearer than input tokens. Cost per request = input tokens x input price + output tokens x output price, divided by one million. Small models cost a tiny fraction of a rupee per short request; large models can cost a few rupees for long documents. Indian-language text often uses more tokens than the same meaning in English. Dollar-billed APIs add your bank's foreign currency markup, and GST applies to these online services. Read the usage numbers the API returns, set a hard spending limit, use small models for simple steps and cap max_tokens."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: true
sensitive: false
sources:
  - https://developers.openai.com/api/docs/pricing
  - https://ai.google.dev/gemini-api/docs/pricing
  - https://www.anthropic.com/pricing
  - https://openrouter.ai/models
  - https://platform.openai.com/tokenizer
  - https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/documents/Integrated_Goods_And_Services_Tax_Act,_2017_27-March-2020.html
  - https://www.rbi.org.in/
---

> [!WARNING]
> **Not financial or tax advice**
>
> This post explains how API pricing works and how to estimate costs. It is not tax or financial advice. Prices change often and differ by model, region and account. Always check the provider's pricing page and your bill. Last checked: 11 December 2026.

A ChatGPT or Claude subscription has a fixed monthly price. An API does not. You pay for exactly what you use, measured in **tokens**. That can be far cheaper than a subscription, or a nasty surprise if a loop runs all night. This post shows how to estimate costs in rupees before you build. It sits in the [pricing category](/blog/ai/pricing/) next to [AI subscription prices in India](../plan-prices-india-vs-world/ai-subscription-prices-india.md), and supports the [AI automation pillar](../../automation/zapier-and-make/ai-automation-workflows-guide.md).

## How API pricing is quoted

Providers quote prices **per million tokens**, separately for:

- **Input tokens**: everything you send (system prompt, conversation history, documents, tool definitions).
- **Output tokens**: everything the model writes back. Output is usually several times more expensive than input.

Some providers also charge less for **cached input** (a repeated prefix such as a long system prompt) and offer **batch** discounts for jobs that can wait hours.

For example, on the check date OpenAI's pricing page listed a mid-sized model at US$2 per million input tokens and US$10 per million output tokens, and a small model at US$0.10 input and US$0.50 output. Model names and prices change; use these only to understand the method.

## What a token is

A token is a chunk of text. In English, one token is roughly three quarters of a word, so 1,000 words is about 1,300 tokens. You can paste text into a provider's tokenizer tool to count exactly.

**Indian languages often cost more tokens.** Tokenizers were historically trained mostly on English, so Hindi, Tamil or Odia text can split into more tokens for the same meaning. Newer tokenizers are better, but test your real text. If a Hindi message takes twice the tokens of its English version, it costs about twice as much. The [Indian-language AI guide](../../indian-language-ai/bhashini-and-government-ai/indian-language-ai-bhashini-sarvam-guide.md) explains why.

## The formula

```text
cost per request (US$) = (input tokens x input price + output tokens x output price) / 1,000,000
cost in rupees ≈ cost in US$ x exchange rate x (1 + card markup) , plus GST where it applies
```

### Worked example 1: classifying a support message

- Prompt plus message: about 400 input tokens.
- Reply (a short JSON label and summary): about 80 output tokens.

| Model (prices on check date) | Calculation | Cost per request |
| --- | --- | --- |
| Small model, US$0.10 / US$0.50 | (400 x 0.10 + 80 x 0.50) / 1,000,000 | US$0.00008 |
| Mid model, US$2 / US$10 | (400 x 2 + 80 x 10) / 1,000,000 | US$0.0016 |

At an assumed Rs 85 to the dollar (an illustration, not a live rate), the small model costs under one paisa per message and the mid model about 14 paise. For 1,800 messages a month, that is about Rs 12 on the small model and about Rs 245 on the mid model, before markup and tax.

### Worked example 2: summarising a long PDF

- A 30-page document: about 15,000 input tokens.
- A one-page summary: about 700 output tokens.

| Model | Calculation | Cost per summary |
| --- | --- | --- |
| Small | (15,000 x 0.10 + 700 x 0.50) / 1,000,000 | US$0.00185 (about 16 paise) |
| Mid | (15,000 x 2 + 700 x 10) / 1,000,000 | US$0.037 (about Rs 3) |

<!-- chart: {"type":"bar","title":"Illustrative cost per long-PDF summary (paise, assumed Rs 85 per US$)","unit":"paise per summary","data":"table","$table":{"text":[0]}} -->
**Illustrative cost per long-PDF summary (paise, assumed Rs 85 per US$)**

| label | value |
| --- | ---: |
| Small model | 16 |
| Mid model | 315 |

The lesson: **model choice matters more than prompt polishing.** A small model is often 20 times cheaper and good enough for classification and extraction.

## The hidden token costs

- **Conversation history.** In a chat, every turn re-sends the earlier messages. Turn 20 of a long chat can cost many times more than turn 1.
- **Tool definitions.** Each tool or MCP server you attach adds its schema to every request. See [Model Context Protocol (MCP) explained](../../coding-agents/mcp/model-context-protocol-mcp-guide.md).
- **Reasoning tokens.** "Thinking" models write internal reasoning that is billed as output, even when you do not see it.
- **Retries.** A failed validation and retry doubles the cost of that item.
- **Images and audio.** These are converted to tokens too, often many per image.

## Dollar billing, card markup and GST

Most AI APIs bill Indian developers in US dollars.

- **Foreign currency markup.** Your bank adds a markup on card payments in foreign currency, often in the range of 2 to 3.5 percent, plus GST on that markup. Some cards have low or zero markup. [LIKELY; check your card's schedule of charges]
- **GST on online services.** Under the IGST Act, online information and database access or retrieval (OIDAR) services supplied from abroad to people in India are taxable, and the foreign provider is expected to charge GST to unregistered customers. Businesses registered for GST may instead pay under reverse charge. Ask a tax professional how this applies to your business.
- **Prepaid credits.** Some providers sell prepaid credits; others bill monthly in arrears. Prepaid credit is a natural spending cap.

The [subscription prices post](../plan-prices-india-vs-world/ai-subscription-prices-india.md) explains OIDAR and rupee billing in more detail.

## Free tiers

Google AI Studio (Gemini), Groq and OpenRouter's free models let you build and test without paying. They have rate limits and, on some providers, different data-use terms for free use. For learning and light automations they are often enough. See [AI APIs with your own keys](../../automation/ai-apis-and-own-keys/ai-apis-own-keys-guide.md).

## How to keep costs under control

1. **Set a hard spending limit** in the provider's billing settings before you write any loop.
2. **Use a separate key per project**, so one runaway job is easy to find and stop.
3. **Cap `max_tokens`** on every request.
4. **Log the `usage` field** from each response and add it up daily.
5. **Use small models for simple steps**, and large models only where quality clearly improves.
6. **Trim context**: send the relevant paragraph, not the whole document; start new chats.
7. **Cache repeated prefixes** where the provider supports it.
8. **Use batch APIs** for overnight jobs if a discount is offered.
9. **Consider local models** for high-volume private work. See [Run an LLM locally on a 16 GB laptop](../../local-ai/hardware-ram-gpu-and-quantization/run-llm-locally-16gb-laptop.md).

## API or subscription?

| Your use | Usually cheaper |
| --- | --- |
| A few automations, a few thousand short calls a month | API (often free tier) |
| Heavy daily chat, coding and file work by one person | Subscription |
| A product used by many customers | API, with careful budgeting |
| Private documents at high volume | Local models |

Track your actual token usage for two weeks before deciding. Estimates are often off by a factor of two in either direction.

## Frequently asked questions

### How much does one ChatGPT-style API request cost in rupees?

A short request on a small model costs a fraction of a paisa. A long document on a mid-sized model can cost a few rupees. Use the formula above with the current prices.

### Why is my bill higher than my estimate?

Usually conversation history, tool schemas, reasoning tokens or retries. Check the usage numbers per request.

### Do I pay GST on AI API bills?

GST applies to online services supplied from abroad to people in India, under the IGST Act's OIDAR rules. How it is collected depends on whether you are a registered business. Confirm with a tax professional.

### Is Hindi more expensive than English on AI APIs?

Often yes, because Hindi text can split into more tokens. Measure with the provider's tokenizer on your real text.

## Related

- [AI subscription prices in India](../plan-prices-india-vs-world/ai-subscription-prices-india.md)
- [AI APIs with your own keys](../../automation/ai-apis-and-own-keys/ai-apis-own-keys-guide.md)
- Pillar: [AI automation and workflows](../../automation/zapier-and-make/ai-automation-workflows-guide.md)
- Pillar: [AI assistants in India](../../assistants/comparisons/ai-assistants-india-guide.md)
