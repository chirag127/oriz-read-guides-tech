---
title: "Prompting That Actually Works: Clear Requests, Structured JSON Output and Checking Answers"
description: "Skip magic prompt hacks. A practical guide to writing clear AI requests, getting reliable JSON and tables, reducing hallucinations, and reusable templates for work, study and coding."
slug: prompt-engineering-practical-guide
hub: ai
category: prompts
subcategory: prompt-basics
tags: [prompting, structured-output, json, hallucinations, fact-checking, chatgpt, claude, gemini]
type: supporting
tldr: "Good prompting is clear writing, not secret tricks. Give the model five things: the goal, the context, the constraints, a short example and how to handle uncertainty. Paste the source text instead of asking the model to recall it, iterate in two or three short turns, and ask for a fixed JSON schema whenever code will read the output. Low temperature makes replies more repeatable, not more truthful — you still need to check every number, date and citation."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://platform.openai.com/docs/guides/prompt-engineering
  - https://platform.openai.com/docs/guides/structured-outputs
  - https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview
  - https://ai.google.dev/gemini-api/docs/prompting-strategies
  - https://www.promptingguide.ai/
---

Most "prompt engineering" advice on social media ages badly. Magic phrases like "take a deep breath" or "I will tip you Rs 10,000" mattered little even when models were weaker, and they matter even less on modern assistants. What still works every day is much simpler: **clear, specific instructions with the right context and a way to check the output.**

This guide gives you a repeatable method for everyday writing, research, study and developer work, plus how to get reliable structured JSON when software reads the model's answer. For choosing which assistant to use first, see the pillar guide: [AI assistants in India](../../assistants/comparisons/ai-assistants-india-guide.md).

## Why bad prompts fail

When an assistant gives a useless, generic answer, the prompt is usually missing one of four things:

1. **The reader.** An explanation of SIPs for a 22-year-old starting a first job looks nothing like one for a retired parent.
2. **The source.** If you ask about a policy, email or PDF without pasting it, the model guesses from general training data.
3. **The boundaries.** Without a length, tone or format, the model defaults to a long, padded essay with bullet points.
4. **Permission to say "I don't know."** Models are trained to be helpful, which pushes them to guess unless you tell them to flag missing facts.

## The five-part prompt structure

Treat the assistant like a capable new colleague who knows a lot about the world and nothing about your specific task.

| Part | What to include | Short example |
| --- | --- | --- |
| 1. Goal | One clear sentence stating the deliverable | "Draft a reply asking my landlord to return my security deposit." |
| 2. Context | Facts, audience and background | "Lease ended 30 November. Keys handed over, flat inspected with no damage. Deposit is Rs 50,000." |
| 3. Constraints | Length, tone, format, what to leave out | "Under 140 words. Polite and firm. Plain English. No legal threats." |
| 4. Example | One short sample of the style or format you want | "Match this tone: short sentences, direct dates." |
| 5. Uncertainty rule | What to do when a fact is missing | "List any assumptions at the end. Do not invent dates or amounts." |

You do not need all five for a simple question. For any task you care about — an email to a client, a resume bullet, a summary of a report, a piece of code — spending thirty seconds on those five parts saves ten minutes of editing.

### Before and after

**Weak prompt:**

```text
Write a cover letter for a backend developer job.
```

**Strong prompt:**

```text
Draft a cover letter for a mid-level Node.js and PostgreSQL backend role at an Indian fintech company.

My background:
- 3 years building payment webhooks and reconciliation jobs in TypeScript and Postgres
- Cut checkout API p95 latency from 480 ms to 140 ms by fixing N+1 queries and adding indexes
- Based in Bengaluru, 30-day notice period

Constraints:
- Under 220 words, three short paragraphs
- Plain, concrete wording; no cliches like "passionate self-starter" or "fast-paced environment"
- Keep every number exact; do not invent projects or metrics

At the end, list 3 questions I should answer to make this letter stronger for the specific company.
```

The second prompt leaves no room for filler, keeps the facts anchored to your real experience, and uses the model to spot what is still missing.

## Four techniques that consistently help

### 1. Paste the source and ground the answer

Whenever the answer should come from a document, paste the relevant section (or upload the file) and wrap it in clear delimiters such as triple quotes or XML-like tags (`<source>...</source>`). Tell the model: "Answer only from the text inside `<source>`. If the source does not say, reply 'Not stated in the source'."

This one habit removes most hallucinations on work documents. If you are building a product over many documents, the engineering version of this pattern is [RAG explained](../../automation/chat-with-your-docs-rag/rag-retrieval-augmented-generation-guide.md).

### 2. Few-shot examples beat long rules

Instead of writing two paragraphs explaining how you want a table formatted or how you want support tickets tagged, show two or three input-output examples. Models copy concrete patterns far more reliably than abstract descriptions.

### 3. Iterate instead of writing one giant prompt

Treat the first reply as a rough draft. Short follow-up turns work well:

- "Cut the word count in half without losing the numbers."
- "Turn section 2 into a comparison table."
- "Rewrite this for someone who has never heard of GST."
- "List every claim in your reply that needs a primary source."

When you switch to a new topic, open a **new chat** so old instructions and files do not bleed into the next task.

### 4. Separate planning from writing

For long documents or complex code, ask for the outline or plan first. Check it, fix what is wrong, and only then ask the model to write section by section. Fixing a bad outline takes ten seconds; fixing a 2,000-word draft takes twenty minutes.

## Structured output and reliable JSON

When a script or an app consumes a model's response, free-form prose breaks easily. One extra sentence like "Sure! Here is your JSON:" crashes `JSON.parse`.

```mermaid
flowchart LR
  A[Messy input text] --> B[Prompt with strict JSON schema]
  B --> C[Provider structured-output mode]
  C --> D[JSON response]
  D --> E[Validate with Valibot or Zod in code]
  E -- valid --> F[Deterministic app logic]
  E -- invalid --> G[Retry once or fall back to human]
```

To make structured output dependable:

1. **Use the provider's native structured-output feature** where available (OpenAI Structured Outputs, Gemini `responseSchema`, Anthropic tool use with a JSON Schema). These constrain decoding so the output matches your schema.
2. **Keep the schema flat and small.** Deeply nested optional objects invite mistakes. Use enums for fixed categories (`"high" | "medium" | "low"`).
3. **Allow null or `"unknown"` for every extracted field.** If a field is required and the input does not contain it, the model will invent a value to satisfy the schema.
4. **Always validate in code** with a schema library before saving to a database or calling another API.
5. **Never let the model do the final arithmetic.** Have the model extract the line items and numbers, then sum totals and taxes in deterministic JavaScript or Python.

Example extraction prompt:

```text
Extract invoice fields from the text inside <invoice>.
Return ONLY a JSON object matching this schema:
{
  "vendor": string | null,
  "invoice_number": string | null,
  "invoice_date_iso": string | null,
  "gstin": string | null,
  "subtotal_inr": number | null,
  "tax_inr": number | null,
  "total_inr": number | null,
  "missing_fields": string[]
}
Rules:
- Use null if a field is not explicitly present. Never guess.
- Convert Indian dates (DD/MM/YYYY) to YYYY-MM-DD.
- Do not recalculate totals; copy the exact numbers printed.
```

You can inspect and format JSON outputs right in the browser with [JSON Formatter & Validator](https://oriz.in/dev-tools/json/)<!-- tool: dev-tools json -->.

## Settings that people misunderstand

- **Temperature** controls randomness. Set it low (0 to 0.2) for extraction, classification and code, and higher (0.7 to 1.0) for brainstorming. **Low temperature does not prevent hallucinations.** It only makes the model repeat the same guess more consistently.
- **Reasoning or thinking modes** help on multi-step logic, maths, debugging and planning. They are overkill for simple rewrites and translations, where they only add wait time and cost.
- **System instructions vs user messages.** System prompts set durable rules (role, tone, format, safety boundaries). User messages carry the specific input. Never assume a system prompt alone stops prompt injection if untrusted web or file text is pasted into the user message.

## Prompting in Hindi and other Indian languages

You can write prompts in any language the model reads well, including Hinglish. Three habits help:

- **Name the output script.** Write "reply in Devanagari" or "reply in romanised Hindi". Otherwise the model may switch scripts partway through.
- **Keep fixed terms in English.** Words such as PAN, GSTIN, UPI and IFSC should not be translated. List them in the prompt.
- **Separate facts from translation.** For anything factual, ask for the answer in English first, check it, then ask for the translation.

The full guide is [Indian-language AI](../../indian-language-ai/bhashini-and-government-ai/indian-language-ai-bhashini-sarvam-guide.md).

## Reusable templates for everyday India tasks

### 1. Simplify a confusing notice or policy

```text
Read the text inside <notice>.
1. Summarise what it is asking me to do, in plain English, under 120 words.
2. List every deadline, amount and reference number in a table.
3. List 3 questions I should verify on the official website or with a qualified person.
Do not give legal or tax advice, and do not invent details not in <notice>.
```

### 2. Study tutor (without cheating)

```text
I am preparing for [exam or subject]. Explain [topic] in plain words with one worked example.
Then ask me 3 short questions one at a time to check my understanding.
Wait for my answer before showing the solution. If I make a mistake, show which step went wrong.
```

### 3. Code review before opening a pull request

```text
Review the git diff inside <diff>.
Focus only on:
1. Bugs and edge cases (nulls, timezone/date handling, off-by-one, error paths)
2. Security issues (secrets, injection, missing auth checks)
3. Missing tests for changed behaviour
Skip style nitpicks. For each finding, give the file, the exact problem and a concrete failure case.
```

## Five habits that cut hallucinations

1. **Ask for sources, then open them.** Never cite a URL or section number you did not read yourself.
2. **Force a refusal path.** Explicitly tell the model what to say when evidence is missing.
3. **Watch Indian formats.** Double-check lakhs vs millions, DD/MM/YYYY dates and post-April 2026 Income-tax Act 2025 section numbers.
4. **Use deterministic tools for maths and conversions.** Run numbers through a calculator such as [SIP Calculator](https://oriz.in/money/sip/)<!-- tool: money sip -->, and test regexes in code rather than trusting an explanation.
5. **Measure before shipping.** If a prompt powers a real product, test it on 40 to 100 real user questions rather than three cherry-picked examples. See [Evaluating LLM applications](../evals-and-benchmarks/evaluating-llm-applications.md).

> [!TIP]
> **Try rewriting and summarising right now**
>
> You can test short prompts and compare rewrites with no account using [Text Rewriter](https://oriz.in/tools/ai/rewrite/)<!-- tool: text rewrite --> and [Text Summariser](https://oriz.in/tools/ai/summarize/)<!-- tool: text summarize -->.

## Related

- Pillar: [AI assistants in India](../../assistants/comparisons/ai-assistants-india-guide.md)
- [Evaluating LLM applications without fooling yourself](../evals-and-benchmarks/evaluating-llm-applications.md)
- [RAG explained](../../automation/chat-with-your-docs-rag/rag-retrieval-augmented-generation-guide.md)
- [Indian-language AI: BHASHINI, Sarvam and getting good results](../../indian-language-ai/bhashini-and-government-ai/indian-language-ai-bhashini-sarvam-guide.md)
