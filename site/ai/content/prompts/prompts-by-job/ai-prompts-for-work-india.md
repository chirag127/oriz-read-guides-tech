---
title: "AI Prompts for Everyday Work in India: Templates for Email, Excel, Meetings, Job Search and Small Business"
description: "Copy-ready prompt templates for common jobs in Indian offices and small businesses: emails and replies, Excel formulas, meeting notes, reports, resumes and interviews, customer messages in Hindi, and the checks to run on every answer."
slug: ai-prompts-for-work-india
hub: ai
category: prompts
subcategory: prompts-by-job
tags: [prompts, prompt-templates, productivity, excel, email, resume, small-business, hindi]
type: supporting
tldr: "Good work prompts follow one pattern: goal, context, constraints, an example, and a request to flag assumptions. Use templates for emails, Excel formulas, meeting notes, reports, resumes, interview practice and customer replies in Hindi or English. Paste the source material instead of asking from memory, keep numbers in calculators and formulas, never paste client data or ID numbers into personal AI accounts, and read every answer before you send it."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://platform.openai.com/docs/guides/prompt-engineering
  - https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview
  - https://ai.google.dev/gemini-api/docs/prompting-strategies
  - https://www.meity.gov.in/data-protection-framework
---

Most people use AI at work the same way: they type a vague request, get a generic answer, and decide AI is overrated. The fix is not a secret formula. It is giving the assistant what a capable new colleague would need: what you want, for whom, with what limits, and an example of good.

This post is a set of templates for jobs that come up every week in Indian offices, freelance work and small businesses. Copy them, fill in the brackets, and adjust. The principles behind them are in [Prompt engineering: a practical guide](../prompt-basics/prompt-engineering-practical-guide.md), and the pillar is [AI assistants in India](../../assistants/comparisons/ai-assistants-india-guide.md).

## The pattern behind every template

1. **Goal**: one sentence.
2. **Context**: who it is for and what matters.
3. **Constraints**: length, tone, format, what to avoid.
4. **Material**: paste the source (email thread, notes, data).
5. **Check**: ask the assistant to list assumptions or unsure points.

> [!WARNING]
> **Before you paste anything**
>
> Check your employer's AI policy. Do not paste client data, source code, salaries, customer phone numbers, Aadhaar, PAN or bank details into a personal AI account. Replace them with placeholders such as [CLIENT], [AMOUNT] or [PAN].

## Email

### Reply to a difficult email

```text
Draft a reply to the email below.
I am: [your role]. They are: [their role, relationship].
Goal: [e.g. decline the extra scope politely and offer a paid change request].
Tone: polite, firm, no apologies for things that are not our fault.
Length: under 150 words. Indian business English, no slang.
Keep these facts exactly: [dates, amounts].
List any assumptions you made at the end.

Email:
[paste]
```

### Follow-up after no reply

```text
Write a short follow-up to my email below, sent 5 working days ago with no reply.
Friendly, one clear question, easy to answer in one line. Under 80 words.

My earlier email:
[paste]
```

## Excel and Google Sheets

Ask AI to write the **formula**, then let the formula do the work on every row.

```text
I have a sheet with columns: A = Invoice date (DD/MM/YYYY), B = Customer, C = Amount in rupees, D = GST rate (5, 12, 18).
Write a formula for column E that gives the GST amount, rounded to 2 decimals.
Then a formula for F that shows the financial year (April to March) as "FY 2026-27".
Explain each formula in one line. Assume Google Sheets.
```

Check the formula on three rows you calculate by hand, including one in March and one in April. Money maths belongs in formulas, not in the chat. The [fact-checking guide](../fact-checking-and-hallucinations/ai-hallucinations-fact-checking.md) explains why.

## Meetings

### Notes into actions

```text
Turn these meeting notes into:
1. Decisions (one line each)
2. Action items as a table: owner, task, due date (write "not stated" if missing)
3. Open questions
Do not add anything that is not in the notes.

Notes:
[paste notes or transcript]
```

For recordings, transcribe privately first with [Whisper on your own PC](../../local-ai/local-speech-to-text/whisper-local-speech-to-text.md), then paste the text.

### Agenda for a meeting

```text
Create a 30-minute agenda for a meeting about [topic] with [who].
We must decide: [decision]. Include time per item and what to prepare beforehand.
```

## Reports and documents

### Summarise for a busy manager

```text
Summarise the document below for my manager, who has two minutes.
Format: 3 bullets on what matters, 1 bullet on the risk, 1 bullet on what we need from them.
Quote numbers exactly as written. If something important is unclear, say so.

Document:
[paste]
```

### Rewrite in plain English

```text
Rewrite this paragraph in plain English for readers who are not experts.
Keep every number and name. Short sentences. No jargon.

Paragraph:
[paste]
```

You can test rewrites and summaries with no account: [Text Rewriter](https://oriz.in/tools/ai/rewrite/)<!-- tool: text rewrite --> and [Text Summariser](https://oriz.in/tools/ai/summarize/)<!-- tool: text summarize -->.

## Job search

### Tailor resume bullets to a job

```text
Here is a job description and my current resume bullets.
Rewrite my bullets to match the job's needs, using only facts in my bullets.
Do not invent numbers, tools or achievements. Mark any bullet where a number would help with [ADD NUMBER].
Keep each bullet under 25 words, starting with a strong verb.

Job description:
[paste]

My bullets:
[paste]
```

The "do not invent" line matters. Recruiters check, and an invented metric in an interview is worse than none.

### Interview practice

```text
Act as an interviewer for a [role] at a [type of company] in India.
Ask me one question at a time: 3 technical, 2 behavioural, 1 about salary expectations.
After each of my answers, give two lines of feedback and a better version of my answer.
```

## Small business and customers

### Customer reply in Hindi

```text
Write a WhatsApp reply in simple Hindi (Devanagari) to the customer message below.
We are a [type of shop] in [city]. Polite "aap" form. Under 60 words.
Facts to use: [delivery date, price, policy]. Do not promise anything else.

Customer message:
[paste]
```

Check numbers and names before sending. For many customers, automate this safely as in [WhatsApp and Telegram AI bots](../../automation/whatsapp-and-telegram-bots/whatsapp-telegram-ai-bots.md). Translation pitfalls are in [AI translation for Indian languages](../../indian-language-ai/translation-and-transliteration/ai-translation-transliteration-indian-languages.md).

### Product description

```text
Write a product description for [product] for an online listing.
Audience: [who buys it]. Highlight: [3 real features]. Material and size: [facts].
120 words, then 5 short bullet points. No claims I have not given you (no "best", no health claims).
```

### Social post with an image idea

```text
Write 3 options for an Instagram caption for [occasion/offer], under 40 words each, with 3 hashtags.
Then describe one simple image idea for the post. No text inside the image.
```

For the image itself, see [AI images, video and voice](../../ai-media/image-generation/ai-images-video-voice-guide.md).

## Checks before you use any answer

- **Read it fully.** Never send an AI draft unread.
- **Check every number, date and name** against your source.
- **Look for invented facts**, especially in resumes and product descriptions.
- **Match the tone** to the relationship. AI drafts can sound stiff or over-polite.
- **Keep accountability.** You send it, so you own it.

## Frequently asked questions

### Which assistant is best for office work?

Any of the big ones work well with these templates. If your company uses Microsoft 365 or Google Workspace with AI, the built-in assistant is convenient and may be the approved choice.

### Can I use these prompts in Hindi?

Yes. Write the instructions in Hindi or Hinglish if you prefer. For important facts, it can help to work in English and then translate.

### Is it okay to use AI for my resume?

Yes, to improve wording and structure. Do not let it invent experience, numbers or skills.

### How do I stop AI from making things up in emails?

Paste the source material, list the facts it may use, and tell it not to add anything else. Then read the draft.

## Related

- [Prompt engineering: a practical guide](../prompt-basics/prompt-engineering-practical-guide.md)
- [Fact-checking AI answers](../fact-checking-and-hallucinations/ai-hallucinations-fact-checking.md)
- [Structured output and JSON from LLMs](../structured-output-and-json/llm-structured-output-json.md)
- Pillar: [AI assistants in India](../../assistants/comparisons/ai-assistants-india-guide.md)
