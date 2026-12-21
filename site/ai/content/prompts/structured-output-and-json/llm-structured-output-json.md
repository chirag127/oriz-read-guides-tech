---
title: "Structured Output and JSON From LLMs: Schemas, Validation and Retries That Work"
description: "How to get reliable JSON from language models: JSON mode vs schema-constrained output, writing good schemas, validating with zod or Pydantic, handling failures, Indian data formats and the mistakes that break automations."
slug: llm-structured-output-json
hub: ai
category: prompts
subcategory: structured-output-and-json
tags: [structured-output, json, json-schema, zod, pydantic, prompting, automation, validation]
type: supporting
tldr: "Ask for JSON, but never trust it without checking. JSON mode only promises valid JSON; schema-constrained structured outputs (such as OpenAI's strict mode or Gemini's response schema) also enforce the fields and types. Keep schemas small and flat, use enums for categories, allow null for unknown values instead of letting the model guess, and validate every response in code with zod or Pydantic. On failure, retry once with the error, then route to a human. Keep money, dates and IDs in deterministic code: let the model extract, then let code check formats such as PAN, GSTIN and IFSC."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://platform.openai.com/docs/guides/structured-outputs
  - https://ai.google.dev/gemini-api/docs/structured-output
  - https://json-schema.org/
  - https://zod.dev/
  - https://docs.pydantic.dev/
  - https://www.rfc-editor.org/rfc/rfc8259
---

A friendly paragraph is a fine answer for a person. A program cannot use it. If your automation needs to put a category into a sheet, an amount into an invoice or a label onto a support ticket, it needs **structured output**: data in a fixed shape that code can read.

Language models can produce JSON, but not perfectly. They add a sentence before the JSON, miss a field, invent a category, or return a number as text. This guide shows how to get structured output that holds up in production. It belongs to the [prompting category](/blog/ai/prompts/), with the basics in [Prompt engineering: a practical guide](../prompt-basics/prompt-engineering-practical-guide.md).

## Three levels of "give me JSON"

| Level | How | What it guarantees | What it does not |
| --- | --- | --- | --- |
| Ask in the prompt | "Reply with JSON only, with these keys" | Nothing | The model may add text, miss keys or break syntax |
| JSON mode | Provider option such as `response_format: {"type": "json_object"}` | Syntactically valid JSON | Correct keys, types or allowed values |
| Schema-constrained output | Provider option with a JSON Schema (OpenAI structured outputs with `strict`, Gemini `responseSchema`) | Output matches the schema's shape | That the values are true |

Use the highest level your provider supports. Even then, **validate**. A schema guarantees shape, not truth: the model can still put the wrong date in a perfectly valid date field.

## Designing a good schema

Here is a schema for classifying customer messages:

```json
{
  "type": "object",
  "properties": {
    "category": {
      "type": "string",
      "enum": ["order_status", "refund", "product_question", "complaint", "other"]
    },
    "summary": { "type": "string", "maxLength": 200 },
    "language": { "type": "string", "description": "ISO 639-1 code such as hi, en, ta" },
    "order_id": { "type": ["string", "null"] },
    "needs_human": { "type": "boolean" }
  },
  "required": ["category", "summary", "language", "order_id", "needs_human"],
  "additionalProperties": false
}
```

The design choices that matter:

- **Enums for categories.** The model must pick one of your values, not invent \"shipping_query\".
- **Null for unknown.** `order_id` can be `null`. Without that option the model is pushed to invent an ID when there is none.
- **Flat and small.** Five fields beat twenty nested ones. Split big jobs into several calls.
- **Descriptions help.** A short `description` on a field works like an instruction.
- **No free-form fields you do not need.** Every extra string is a place for the model to ramble.

Some providers support only a subset of JSON Schema in strict mode (for example, requiring every property to be listed in `required` and `additionalProperties: false`). Check the provider's structured-output page.

## Validating in code

Never pass model output straight to the next step. Parse and validate it.

### TypeScript with zod

```typescript
import { z } from "zod";

const Message = z.object({
  category: z.enum(["order_status", "refund", "product_question", "complaint", "other"]),
  summary: z.string().max(200),
  language: z.string().length(2),
  order_id: z.string().regex(/^ORD-\d{6}$/).nullable(),
  needs_human: z.boolean(),
});

export function parseModelReply(text: string) {
  const data = JSON.parse(text);           // throws on invalid JSON
  return Message.parse(data);              // throws with a clear error on wrong shape
}
```

### Python with Pydantic

```python
from typing import Literal, Optional
from pydantic import BaseModel, Field, constr

class Message(BaseModel):
    category: Literal["order_status", "refund", "product_question", "complaint", "other"]
    summary: str = Field(max_length=200)
    language: constr(min_length=2, max_length=2)
    order_id: Optional[constr(pattern=r"^ORD-\d{6}$")]
    needs_human: bool

msg = Message.model_validate_json(reply_text)
```

The validator is also documentation. Anyone reading the code knows exactly what the AI step returns.

## Handling failures

Plan for failure from the start.

```mermaid
flowchart LR
  R[Model reply] --> P{Parses and validates?}
  P -- yes --> N[Next step]
  P -- no --> T[Retry once with the validation error in the prompt]
  T --> Q{Valid now?}
  Q -- yes --> N
  Q -- no --> H[Human review queue; log the input and error]
```

Rules:

- **Retry once, with the error.** "Your previous reply failed validation: category 'shipping' is not allowed." Models usually fix it.
- **Do not fill in defaults silently.** Setting `category = "other"` when validation fails hides problems. Route to a person and count the failures.
- **Log failures.** A rising failure rate tells you a prompt, model or input format changed.

## Indian data: extract with AI, check with code

Models are good at finding a value in messy text. Code is better at checking it. For Indian formats:

| Field | Check in code |
| --- | --- |
| PAN | Ten characters: five letters, four digits, one letter |
| GSTIN | Fifteen characters starting with a two-digit state code, containing the PAN, with a check character at the end |
| IFSC | Eleven characters: four letters, a zero, then six letters or digits |
| PIN code | Six digits, not starting with zero |
| Indian mobile | Ten digits starting 6 to 9, optional +91 |
| Dates | Parse DD-MM-YYYY explicitly; do not let a library guess MM-DD |
| Amounts | Strip Rs, ₹ and commas (including lakh-style 1,00,000); store as integer paise |

Use the format checks above as a first filter, not as proof that an ID is real. For GSTIN, also verify the check character, and use the official GST portal search for business-critical checks.

Never let the model **calculate** totals, GST or interest. Extract the numbers, then compute in code. The assistants guide explains why: models are fluent, not reliable calculators.

## Prompting tips for structured output

- Put the schema or field list in the system message, and the untrusted input clearly marked as data.
- Give one or two short examples of correct output, including one where a field is `null`.
- Tell the model what to do when the input is not what you expected: "If the message is not a customer query, set category to other and needs_human to true."
- Keep temperature low (for example 0 to 0.3). It does not make answers true, but it makes the format more consistent.
- Ask for the answer fields only. Reasoning text inside the JSON wastes tokens and breaks parsers; if you want reasoning, use a separate field or a separate call.

You can paste a sample reply into [JSON Formatter & Validator](https://oriz.in/dev-tools/json/)<!-- tool: dev-tools json --> to check and format it while you design the schema.

## Common mistakes

- **Parsing with a regex** instead of a JSON parser.
- **Trusting JSON mode** to give the right keys.
- **Huge nested schemas** that the model fills inconsistently.
- **No `null` option**, which forces invented values.
- **Letting the model do arithmetic** on money.
- **Ignoring Unicode.** Hindi and Tamil text is valid JSON; make sure your files and databases use UTF-8.

## Frequently asked questions

### What is the difference between JSON mode and structured outputs?

JSON mode guarantees the reply is valid JSON. Structured outputs with a schema also make the reply follow your schema's keys and types.

### Do local models support structured output?

Many local runtimes support JSON output or grammar-constrained generation. Ollama, for example, accepts a JSON format option and schemas. Small models make more content mistakes, so validation matters even more.

### Should I ask the model to explain its reasoning inside the JSON?

Usually not. It makes outputs longer and harder to validate. If you need reasoning for review, add one short optional field.

### Can structured output stop prompt injection?

It helps, because the output can only contain allowed values. It does not stop a malicious input from steering the values. Keep human approval on risky actions.

## Related

- [Prompt engineering: a practical guide](../prompt-basics/prompt-engineering-practical-guide.md)
- [AI automation and workflows: the complete guide](../../automation/zapier-and-make/ai-automation-workflows-guide.md)
- [AI APIs with your own keys](../../automation/ai-apis-and-own-keys/ai-apis-own-keys-guide.md)
- [Fact-checking AI answers](../fact-checking-and-hallucinations/ai-hallucinations-fact-checking.md)
- Pillar: [AI assistants in India](../../assistants/comparisons/ai-assistants-india-guide.md)
