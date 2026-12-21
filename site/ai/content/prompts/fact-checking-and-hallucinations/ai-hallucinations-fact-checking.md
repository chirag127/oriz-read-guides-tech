---
title: "Fact-Checking AI Answers: Why Models Hallucinate and a 5-Minute Routine That Catches Errors"
description: "Why language models invent facts, citations and legal sections with full confidence, which claims fail most often in India, and a practical five-minute fact-checking routine using primary Indian and global sources."
slug: ai-hallucinations-fact-checking
hub: ai
category: prompts
subcategory: fact-checking-and-hallucinations
tags: [hallucinations, fact-checking, prompting, primary-sources, ai-reliability, indian-law, research]
type: supporting
tldr: "Language models predict fluent next tokens; they do not look up verified truth unless they read a real source. That is why they invent dates, numbers, quotes, URLs and legal sections with total confidence. In India, older tax section numbers (1961 Act vs the Income-tax Act 2025), RBI circulars, exam dates and rupee prices fail most often. Before acting on any AI answer, highlight every number, date and rule, open the actual primary source (gov.in, rbi.org.in, official docs), verify the date, and run all money maths in a calculator."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://arxiv.org/abs/1706.03762
  - https://www.nist.gov/itl/ai-risk-management-framework
  - https://incometaxindia.gov.in/
  - https://www.rbi.org.in/
  - https://www.pib.gov.in/
  - https://www.sebi.gov.in/
---

Ask a language model for a court judgement, a tax deduction limit or a medical dose, and it will often hand you a crisp paragraph complete with a section number, a year and a citation. Half the time it is right. Sometimes the case never existed, the limit is three years old, or the section number belongs to a repealed law.

This is not a rare glitch you can prompt away with "be accurate and never lie". It comes from how language models work. This guide explains why hallucinations happen, where they hit Indian users hardest, and a five-minute routine that catches them before they cost you money or credibility. It belongs to the [prompting category](/blog/ai/prompts/) and links back to [AI assistants in India](../../assistants/comparisons/ai-assistants-india-guide.md).

## Why models sound confident when they are wrong

A language model does not store a verified table of facts. During training, it learns statistical patterns across billions of tokens of text. When you ask a question, it predicts the next token that best fits the pattern of a helpful answer.

Two consequences follow:

1. **Fluency and truth are separate.** The tone of a confident expert is easy to predict. Whether a specific Rs 1.5 lakh limit still applies under the Income-tax Act 2025 is a specific fact that may not be in the model's weights at all.
2. **Even with web search, mistakes happen.** Search-enabled tools such as Perplexity, ChatGPT Search and Gemini can pull a dated blog post, misread a table, or attach a real URL to a sentence that the page does not actually contain.

```mermaid
flowchart LR
  Q[Your question] --> M{Did the model read a current primary source?}
  M -- no --> P[Predicts from training patterns: high hallucination risk]
  M -- yes --> S[Summarises the source: can still misread tables or cite wrongly]
  P --> C[You open the primary source and check numbers and dates]
  S --> C
```

## Claims that fail most often in India

Not every sentence in an AI answer carries the same risk. Focus your attention on six high-failure categories:

| Category | Typical AI mistake | Why it happens |
| --- | --- | --- |
| **Indian tax and law** | Citing Income-tax Act 1961 sections as current, or mixing old and new tax regimes | India's Income-tax Act 2025 took effect on 1 April 2026, while most online text still cites the 1961 Act |
| **Bank, RBI and UPI rules** | Wrong e-mandate limits, outdated FD rates, wrong locker or KYC rules | Circulars update several times a year; SEO blogs copy stale numbers |
| **Exam and admission dates** | Invented UPSC, JEE, NEET, GATE or SSC deadlines and photo-size rules | Dates change every cycle and portals update notices late |
| **Prices and plans in INR** | Converting US$20 by 80 and ignoring local rupee tiers or GST | Providers launch India-specific pricing (such as ChatGPT Go) without global parity |
| **Quotes, papers and case law** | Plausible-looking Supreme Court or High Court case names that do not exist | Citation strings follow predictable patterns that models imitate easily |
| **Arithmetic and multi-step maths** | Wrong EMI, XIRR, GST reverse calculation or lakh/crore conversion | Token prediction is not an exact calculator; Indian comma grouping (1,00,000) adds confusion |

## The five-minute fact-checking routine

You do not need to verify every adjective in an email draft. Run this five-step check whenever an answer affects money, health, law, exams, work deliverables or anything you publish.

### Step 1: isolate the load-bearing claims

Scan the answer and underline only the claims that would break your decision if wrong:

- every number, percentage, rupee amount and limit;
- every date, deadline and effective-from date;
- every section number, circular, scheme name or eligibility rule;
- every quote, URL, paper title or court case.

### Step 2: check the original primary source

A citation link inside an AI answer is **not** proof. Open the link and press `Ctrl+F` for the exact number or phrase.

For India-related facts, prefer official primary domains over aggregator blogs:

| Domain | Primary source to check |
| --- | --- |
| Income tax | `incometaxindia.gov.in`, Finance Act gazette notifications |
| GST and customs | `cbic-gst.gov.in`, `taxinformation.cbic.gov.in`, `gst.gov.in` |
| Banking, UPI, cards, forex | `rbi.org.in`, `npci.org.in` |
| Stocks, mutual funds, IPOs | `sebi.gov.in`, `amfiindia.com`, NSE/BSE circulars |
| Government schemes and announcements | `pib.gov.in`, relevant ministry `.gov.in` portal |
| IT Rules, DPDP Act, digital policy | `meity.gov.in`, `indiacode.nic.in` |
| Exams and syllabus | Official NTA, UPSC, SSC, CBSE or NCERT websites |
| Software libraries and APIs | Official vendor docs, changelogs and GitHub releases |

### Step 3: check the date and applicability

A real government PDF from 2022 can be completely superseded in 2026. Check:

- When was the page or notification published?
- Has a later circular, Finance Act or amendment replaced it?
- Does the rule apply to your category (salaried individual vs business, resident vs NRI, public vs private sector)?

### Step 4: recompute numbers deterministically

Never copy an AI-calculated EMI, SIP projection, tax liability or invoice total straight into a spreadsheet or decision. Recompute it with a deterministic calculator (for example [SIP Calculator](https://oriz.in/money/sip/)<!-- tool: money sip --> or [India Inflation Calculator](https://oriz.in/money/inflation/)<!-- tool: money inflation -->) or spreadsheet formulas.

### Step 5: cross-check high-stakes answers on a second model

If a claim still feels uncertain, ask a second assistant (for example Perplexity after ChatGPT, or Claude after Gemini) without showing it the first answer. Agreement does not guarantee truth (both may have read the same wrong blog), but **disagreement points straight at what you must verify**.

## Prompts that reduce hallucinations (without pretending to eliminate them)

Good prompting lowers the hallucination rate, especially when you supply the source text yourself.

### 1. Ground the answer in your own text

Instead of asking from memory, paste the circular, policy or contract clause:

```text
Answer ONLY from the text below.
If the answer is not stated in the text, reply: "Not stated in the provided text."
Quote the exact sentence that supports each point.

<source>
[paste the official paragraph or PDF text here]
</source>

Question: What is the penalty for late filing?
```

### 2. Separate facts from assumptions

Add one line to any research prompt:

```text
At the end, list:
1. Every claim you verified from a source you read in this session (with URL).
2. Every assumption or claim from memory that I should verify myself.
```

### 3. Force an explicit "I do not know" escape hatch

When a prompt demands an answer for every row in a table, the model will invent values for empty rows. Always give it permission to output `unknown` or `null`. See [Structured output and JSON from LLMs](../structured-output-and-json/llm-structured-output-json.md).

### 4. Ask for counter-evidence

Models tend to agree with the user (**sycophancy**). If you ask "Confirm that Section 80C lets me claim X", the model is biased toward saying yes. Ask neutrally: "Under current Indian tax rules, is X deductible, what are the conditions, and what are the exceptions?"

## Watching out for sycophancy and leading questions

Even without inventing a fake statute, assistants routinely bend toward whatever opinion you put in the prompt:

- **Leading prompt:** "Tell me why FD is always better than debt mutual funds in India."
- **Neutral prompt:** "Compare bank FDs and short-duration debt mutual funds in India on liquidity, tax treatment, credit risk and return stability. Show where each wins and where each loses."

Neutral framing gives you a much cleaner starting point to verify.

## If you are building an AI product, measure it

For personal use, the five-minute routine is enough. If you build an AI feature for customers (a support bot, a document Q&A tool or a summariser), manual spot-checking will not scale. Build a fixed evaluation set of real questions, measure groundedness and refusal accuracy before every change, and automate checks in CI. Read [Evaluating LLM applications without fooling yourself](../evals-and-benchmarks/evaluating-llm-applications.md).

> [!TIP]
> **Test your own PDF text first**
>
> When an AI tool misreads your PDF, the culprit is often broken text extraction (tables flattened into one line, headers repeated mid-sentence) rather than model hallucination. Inspect what raw text comes out of your file with [Extract Text from PDF](https://oriz.in/tools/files/pdf-to-text/)<!-- tool: documents pdf-text -->.

## Common traps that fool smart readers

- **Trusting a real-looking URL without clicking it.** Models often stitch together a plausible `rbi.org.in/...` or `meity.gov.in/...` link that returns 404.
- **Confusing "low temperature" with "high accuracy".** Setting `temperature: 0` makes a wrong answer repeatable, not true.
- **Assuming "thinking/reasoning mode" fixes missing facts.** Reasoning helps with logic and code; it cannot conjure a fee schedule the model never saw.
- **Pasting AI citations into legal filings, college assignments or published articles unread.** Courts in multiple countries have sanctioned lawyers for submitting fabricated AI case citations.

## Frequently asked questions

### Can any prompt completely stop hallucinations?

No. Prompting can reduce them by grounding the model in supplied sources and giving it an explicit "not stated" escape hatch, but you still must verify load-bearing facts against primary sources.

### Is Perplexity immune to hallucinations because it shows sources?

No. Showing numbered sources makes verification much faster, which is a big advantage, but the model can still misread a source, cite an outdated blog post, or overstate what a cited page says. Always open the cited link for important claims.

### Why did the AI give me different numbers when I asked twice?

Language models sample tokens with randomness and may retrieve different search results on each run. Treat inconsistent numbers as a signal to open the official source immediately.

### How should students use AI without learning wrong facts?

Use your official textbook (such as NCERT), syllabus and past papers as the source of truth. Paste the exact paragraph or problem you are stuck on and ask the assistant to explain the steps, then check the working yourself.

## Related

- Pillar: [AI assistants in India: the complete guide](../../assistants/comparisons/ai-assistants-india-guide.md)
- [Prompt engineering: a practical guide](../prompt-basics/prompt-engineering-practical-guide.md)
- [Structured output and JSON from LLMs](../structured-output-and-json/llm-structured-output-json.md)
- [Evaluating LLM applications without fooling yourself](../evals-and-benchmarks/evaluating-llm-applications.md)
- [Deepfakes in India: labels, the 2026 IT Rules and what to do](../../ai-media/deepfakes-labels-and-law/deepfakes-india-it-rules-2026.md)
