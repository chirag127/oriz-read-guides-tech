---
title: "AI APIs With Your Own Keys: Providers, Gateways, Streaming and Safe Key Handling"
description: "How to call AI models with your own API key: the OpenAI-compatible request shape, direct providers vs gateways like OpenRouter, free tiers and their data terms, streaming with server-sent events, retries and rate limits, and where to keep keys."
slug: ai-apis-own-keys-guide
hub: ai
category: automation
subcategory: ai-apis-and-own-keys
tags: [ai-apis, byok, openai-compatible, openrouter, gemini-api, groq, streaming, sse, api-keys]
type: supporting
tldr: "Most AI providers accept the same OpenAI-style chat request: a base URL, a key, a model ID and a list of messages. That lets one small client switch between Gemini, Groq, OpenRouter, Sarvam or a local Ollama server by changing two settings. Free tiers are good for learning but have tight rate limits and, on some providers, different data-use terms from paid use. Stream with server-sent events for chat; wait for the full response for automations. Retry 429 and 5xx errors with backoff, set max_tokens, and keep keys in a secret store or on the user's device, never in front-end code you ship to everyone."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://platform.openai.com/docs/api-reference/chat
  - https://developers.openai.com/api/docs/pricing
  - https://ai.google.dev/gemini-api/docs/openai
  - https://ai.google.dev/gemini-api/terms
  - https://console.groq.com/docs/openai
  - https://openrouter.ai/docs/quickstart
  - https://docs.sarvam.ai/api/getting-started/models
  - https://github.com/ollama/ollama/blob/main/docs/openai.md
  - https://html.spec.whatwg.org/multipage/server-sent-events.html
  - https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events
---

Chat apps are one way to use AI. The other is calling a model directly from your own code, spreadsheet or workflow, with your own API key. That is how automations, bots and tools are built. It is also how you avoid paying for three subscriptions: you pay only for what you use, and often nothing at all on free tiers.

This post explains the moving parts. It belongs to the pillar guide [AI automation and workflows](../zapier-and-make/ai-automation-workflows-guide.md). An old oriz.in career guide covered the streaming API briefly; this post expands that part.

## The OpenAI-compatible request

OpenAI's Chat Completions API made one request shape popular. Many providers now accept it, either natively or through a compatibility endpoint: Google's Gemini API, Groq, OpenRouter, several Indian providers, and local servers such as Ollama and LM Studio.

```bash
curl "$BASE_URL/chat/completions" \
  -H "Authorization: Bearer $API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "MODEL_ID",
    "messages": [
      {"role": "system", "content": "You answer in one short paragraph."},
      {"role": "user", "content": "What is GST in simple words?"}
    ],
    "max_tokens": 300,
    "temperature": 0.3
  }'
```

The parts:

- **Base URL**: the provider's endpoint, such as a cloud URL or `http://127.0.0.1:11434/v1` for local Ollama.
- **API key**: proves who you are and who pays. Local servers usually ignore it.
- **Model ID**: each provider has its own names. Copy them from the provider's model list.
- **Messages**: a `system` message with instructions, then `user` and `assistant` turns.
- **max_tokens**: a hard cap on the reply length, which also caps the cost.

The reply contains the text in `choices[0].message.content`, and a `usage` object with input and output token counts. Log the usage; it is how you track cost.

Anthropic's Messages API uses a different shape (the system prompt is a separate field, and the version is set in a header). Most SDKs and gateways hide that difference.

## Direct providers vs gateways

| | Direct provider (OpenAI, Google, Anthropic, Groq, Sarvam) | Gateway (OpenRouter and similar) |
| --- | --- | --- |
| Models | That provider's models | Many providers behind one key |
| Billing | One account per provider | One account, one balance |
| Features | Newest features first | Common features; some provider-specific options may be missing |
| Data path | You to the provider | You to the gateway to the provider |
| Free options | Some offer free tiers | Lists free models from several providers |

Gateways are convenient for trying many models and for falling back when one provider is down. A direct account is better when you need a provider's newest features, its enterprise data terms, or one less company handling your data.

## Free tiers: useful, with two catches

Several providers let you call models for free within limits: Google AI Studio for Gemini models, Groq, OpenRouter's `:free` models and others. Limits and model lists change often, so check each provider's page.

**Catch 1: rate limits.** Free tiers cap requests per minute, tokens per minute and requests per day. A script that sends 300 rows at once will see `429 Too Many Requests`. Add a delay between calls and handle 429 properly (see below).

**Catch 2: data terms.** Some providers treat free use differently. Google's Gemini API terms, for example, describe different data handling for unpaid services than for paid services, including possible human review to improve products. Read the terms before you send customer messages, personal documents or work code through a free tier.

## Streaming with server-sent events

For a chat interface, waiting ten seconds for a full answer feels broken. **Streaming** sends the answer in small pieces as the model generates it. Set `"stream": true` and the API responds with **server-sent events** (SSE): a long HTTP response where each event is a line starting with `data:`.

```text
data: {"choices":[{"delta":{"content":"GST "}}]}

data: {"choices":[{"delta":{"content":"is a tax"}}]}

data: [DONE]
```

Your client reads the stream, appends each `delta.content` to the screen, and stops at `[DONE]`. In the browser, `fetch` with a `ReadableStream` reader handles this; the built-in `EventSource` API only supports GET requests, so it is not used for POST chat calls.

When to stream:

- **Yes** for chat and anything a person watches.
- **No** for automations that parse JSON, write to a sheet or a database. Wait for the full response, then validate it. Partial JSON is useless.

## Errors, retries and timeouts

| Status | Meaning | What to do |
| --- | --- | --- |
| 400 | Bad request (wrong model ID, bad JSON, too long) | Fix the request; do not retry |
| 401 or 403 | Bad or missing key, or no access to that model | Check the key and permissions; do not retry |
| 429 | Rate limit or quota | Wait and retry with backoff; respect any `Retry-After` header |
| 500, 502, 503 | Provider error or overload | Retry a few times with backoff, then fall back or fail |
| Timeout | No answer in time | Retry once; consider a faster model |

Exponential backoff means waiting longer each time, for example 1, 2, then 4 seconds, plus a little random jitter so many clients do not retry at the same moment. Cap the number of retries. A loop that retries forever can burn your free quota or your money.

### Falling back between providers

A simple chain makes a tool resilient: try provider A; on 429, 5xx or timeout, try provider B; then C. The oriz.in tools work this way in the browser, with an order you can change in settings. Two rules for a fallback chain:

- Never fall back from a private, local tier to a cloud tier for personal data without the user's consent.
- Detect obviously wrong replies (empty text, a reply that ignores the question, or a cached answer from an earlier request) and treat them as failures.

## Where to keep keys

| Where the code runs | Where the key goes |
| --- | --- |
| Your own script or server | Environment variable or the platform's secret store; never in the repository |
| GitHub Actions | Repository secrets. See [Scheduled AI jobs with GitHub Actions](../scheduled-jobs-and-github-actions/github-actions-scheduled-ai-jobs.md) |
| n8n, Zapier, Make | The tool's credential store |
| A browser tool used by one person with their own key | On that person's device only, sent only to the provider they chose |
| A public website calling a paid API with your key | Not in front-end code. Anyone can read it. Use a server-side proxy with limits, or let users bring their own key |

Shipping your own paid key inside a public web page is the most common and most expensive mistake. Bots scrape public JavaScript and GitHub for keys within minutes.

Some providers explicitly support calls straight from the browser with the user's own key (Anthropic, for example, requires a special opt-in header for direct browser access). That pattern is fine when the key belongs to the person using the page.

## Choosing a model for an API task

- **Classification, extraction, short rewrites:** a small, fast, cheap model. It is usually good enough and many times cheaper.
- **Long documents, careful writing, code:** a larger model.
- **Indian languages:** test the actual languages you need; quality varies. Sarvam's models are built for Indian languages. See [Indian-language AI](../../indian-language-ai/bhashini-and-government-ai/indian-language-ai-bhashini-sarvam-guide.md).
- **Private data:** a local model with Ollama. See [Run an LLM locally on a 16 GB laptop](../../local-ai/hardware-ram-gpu-and-quantization/run-llm-locally-16gb-laptop.md).

Cost per call is worked out in [AI API and token costs in India](../../pricing/api-and-token-costs/ai-api-token-costs-india.md).

## Frequently asked questions

### Can I use the OpenAI SDK with Gemini or Groq?

Yes, for the features those providers support through their OpenAI-compatible endpoints. Set the SDK's base URL and key to the provider's values and use the provider's model IDs.

### Is an API cheaper than a ChatGPT or Claude subscription?

For light or automated use, usually yes, and free tiers may cover it. For heavy daily chat and coding, a subscription can be cheaper and simpler. Track your token usage for two weeks to compare.

### Why do I get 429 errors on a free tier?

You passed a per-minute or per-day limit. Slow down, add backoff, batch less, or move that workload to a paid tier.

### Do I need a credit card for an API key?

Not always. Several providers issue free-tier keys without a card. Paid tiers need a payment method; set a spending limit when you add one.

## Related

- Pillar: [AI automation and workflows: the complete guide](../zapier-and-make/ai-automation-workflows-guide.md)
- [AI API and token costs in India](../../pricing/api-and-token-costs/ai-api-token-costs-india.md)
- [Structured output and JSON from LLMs](../../prompts/structured-output-and-json/llm-structured-output-json.md)
- [Free AI tools you can use without logging in](../../assistants/free-and-no-login-ai/free-ai-tools-no-login.md)
