---
title: "AI Assistants in India: The Complete Guide to ChatGPT, Gemini, Claude and Perplexity"
description: "What AI assistants can and cannot do, how they work, what each costs in rupees, the free ways to use them, Indian-language support, privacy settings and a simple way to pick one."
slug: ai-assistants-india-guide
hub: ai
category: assistants
subcategory: comparisons
tags: [chatgpt, gemini, claude, perplexity, free-ai, ai-pricing, indian-languages, privacy, prompting]
type: pillar
tldr: "For most people in India, a free tier of one assistant plus careful fact-checking is enough. ChatGPT is the broadest all-rounder, Gemini fits best if you live in Google apps and has the Jio offer, Claude is strongest for long documents and careful writing, and Perplexity is built for searching with sources. Paid plans start at about Rs 399 a month (ChatGPT Go, Google AI Plus) and the full plans cost about Rs 1,950 to Rs 2,400 a month. Turn off model training in settings, never paste passwords, Aadhaar or bank details, and check every number against the original source."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://openai.com/chatgpt/pricing/
  - https://help.openai.com/en/articles/20001631-chatgpt-go-india-trial-renewals-and-continuation-offers
  - https://one.google.com/intl/en_in/about/google-ai-plans/
  - https://blog.google/intl/en-in/company-news/partnering-with-reliance-to-bring-the-best-of-google-ai-to-more-people-across-india
  - https://blog.google/intl/en-in/products/start-the-academic-year-with-one-year-of-gemini-on-us/
  - https://claude.com/pricing
  - https://techcrunch.com/2026/07/13/anthropic-starts-localizing-claude-pricing-for-india-its-biggest-market-after-the-us/
  - https://www.perplexity.ai/help-center/en/articles/11842322-perplexity-pro-airtel-promo
  - https://www.perplexity.ai/help-center/en/articles/11564572-data-collection-at-perplexity
  - https://support.google.com/gemini/answer/13594961
  - https://bhashini.gov.in/
  - https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2345227
  - https://docs.sarvam.ai/api/getting-started/models
  - https://www.education.gov.in/node/2256
  - https://developer.chrome.com/docs/ai/prompt-api
  - https://www.meity.gov.in/data-protection-framework
  - https://arxiv.org/abs/1706.03762
  - https://www.meity.gov.in/static/uploads/2026/02/49d4c4b42fc2d3dce00e0fdcf7ed1389.pdf
---

AI assistants went from a novelty to a daily tool in India in about three years. Google's Year in Search for India in 2025 put Gemini at number two among all trending searches, and named ChatGPT, Perplexity and DeepSeek in the same lists. Telecom companies gave away paid AI plans to hundreds of millions of customers. Rupee pricing arrived for almost every big assistant.

That speed left a lot of confusion behind. Which assistant is best? Is the paid plan worth it? Is the free year still running? Can it answer in Odia or Tamil? Does it read my chats? Can I trust the numbers it gives me?

This guide answers those questions in one place. It is written for India first, with comparisons to other countries where the rules or prices differ. It covers what these tools can really do, how they work under the hood, what each one costs, the free ways to use them, Indian-language support, privacy settings and a simple way to choose. Each section links to a deeper post when one exists.

> [!NOTE]
> **How this guide is kept honest**
>
> Prices and offers change often. Every price here is the India price reported on the date in the "last checked" line above, with the source in the list at the end. Prices marked "reported" come from news reports and price trackers rather than from the provider's own page, so check the checkout page before you pay. No company paid for a mention, and there are no affiliate links.

## 1. What AI assistants can do well, and where they fail

The useful question is no longer "can AI do X?" It is "can X be broken into steps, checked and repeated?" Tasks that pass that test go well. Tasks that fail it go badly, however good the model is.

### Tasks that go well

- **Drafting and rewriting.** Emails, cover letters, product descriptions, social posts, summaries of your own notes. You know what good looks like, so you can judge the result in seconds.
- **Explaining.** A concept from a textbook, a clause in a rental agreement, an error message, a chart. The assistant gives you a first explanation, and you check it against the source.
- **Turning messy input into structure.** Meeting notes into a task list, a long WhatsApp thread into decisions, a pasted table into clean columns, a transcript into an outline.
- **Coding.** Writing small scripts, explaining code, finding bugs from an error log, writing tests. Coding agents can now edit whole projects and run the tests themselves. See [Claude Code vs OpenCode](../../coding-agents/cli-agents/claude-code-vs-opencode.md).
- **Research with sources.** Comparing options, reading documentation, collecting viewpoints. This works when the tool searches the web and shows its sources, and when you open those sources.
- **Language work.** Translation between English and Indian languages, transliteration, simplifying English, checking grammar.
- **Brainstorming.** Names, outlines, quiz questions, story ideas, interview practice questions. Quantity is the point, and you pick the good ones.

### Tasks that go badly

- **Exact facts it cannot look up.** A model without web search answers from patterns in its training data. It can state a wrong date, fee, section number or phone number with full confidence.
- **Arithmetic and money maths.** Models are much better than they were, but a calculator is still more reliable. For EMIs, SIPs and tax, use a deterministic calculator such as [SIP Calculator](https://oriz.in/money/sip/)<!-- tool: money sip --> and ask the assistant only to explain the result.
- **Anything with a high, irreversible cost.** Medical decisions, legal filings, tax returns, large purchases, deleting data, sending money. The assistant can help you prepare questions. It should not make the decision.
- **Vague goals.** "Make my blog better" produces generic output. "Rewrite this 300-word intro for first-time investors, keep every number, remove jargon" produces something useful.
- **Hidden context.** The assistant only knows what you tell it or what it can search. It does not know your company's policy, your exam's rules or your family situation unless you say so.

The rule that covers all of this: **delegate the work, not the responsibility.** You stay accountable for anything you send, publish, submit or pay for.

### The layers behind a modern assistant

A modern assistant is a stack, not one program. Knowing the layers helps you understand why the same model behaves differently in different apps.

| Layer | What it does | Example |
| --- | --- | --- |
| Model | Predicts text, reasons, writes | GPT, Gemini, Claude models |
| App or agent | Wraps the model in a chat, an editor or a terminal | ChatGPT app, Gemini in Gmail, Claude Code |
| Context | What the model can see right now | Your message, uploaded files, memory, project instructions |
| Tools | What the model can do | Web search, code runner, file editing, image generation |
| Checks | How you know the result is right | Sources, tests, your own review |

When an answer is wrong, the cause can sit in any layer. The model may not know the fact. The app may not have searched. The context may be missing your file. A tool may have failed silently. Good assistants show you which tools they used and which sources they read, which makes the failure easier to find.

## 2. How these tools work in five minutes

You do not need maths to use an assistant well, but a rough picture of how it works explains most of its strange behaviour.

### Tokens

A model reads and writes **tokens**, not words. A token is a chunk of text, often a word piece. In English one token is roughly three quarters of a word. Indian-language scripts often take more tokens per word, because tokenizers were historically trained mostly on English text. Newer models have improved this, but Hindi, Tamil or Odia text can still cost more tokens than the same meaning in English. That matters when you pay per token through an API, and it affects how much fits in one conversation.

### The context window

The **context window** is how many tokens the model can consider at once: your messages, its replies, any files and any search results. Modern models have large windows, often hundreds of thousands of tokens, which is several books. But a large window does not mean equal attention to everything in it. Facts buried in the middle of a very long document are more likely to be missed. If one detail matters, quote it or point to the page.

### Prediction, not lookup

At its core, a language model predicts the next token based on everything before it. The transformer design behind these models, introduced in the 2017 paper "Attention Is All You Need", lets each token weigh every other token in the context. Training on huge amounts of text teaches the model grammar, facts, styles and reasoning patterns.

This is why a model can be fluent and wrong at the same time. Fluency comes from patterns. Correctness needs either a fact the model learned well or a source it can read now. When neither exists, the model still produces fluent text. That is what people call a **hallucination**.

### Temperature and randomness

Assistants add a little randomness when they pick each token. That is why asking the same question twice gives different wording. A setting called **temperature** controls this in APIs: lower is more repeatable, higher is more varied. Low temperature does not make an answer true. It only makes it more consistent.

### Embeddings and search

Many AI features use **embeddings**: lists of numbers that represent the meaning of a piece of text. Texts with similar meaning get similar numbers, even when they use different words. This is how "chat with your PDF" features find the right paragraph before the model answers. The technique is called retrieval-augmented generation, or RAG, and it has its own guide: [RAG explained](../../automation/chat-with-your-docs-rag/rag-retrieval-augmented-generation-guide.md).

### Reasoning modes

Most assistants now offer a "thinking" or "reasoning" mode. The model writes out intermediate steps before the final answer. This helps with maths, logic, planning and code. It is slower and, on paid plans, uses more of your limit. For a quick rewrite or translation, the fast mode is fine.

```mermaid
flowchart LR
  A[Your message] --> B[Tokens]
  B --> C{Needs fresh facts?}
  C -- yes --> D[Web search or your files]
  D --> E[Model reads sources]
  C -- no --> E
  E --> F[Predicts answer token by token]
  F --> G[You check claims against sources]
```

## 3. The big four compared

Four general assistants dominate in India: ChatGPT from OpenAI, Gemini from Google, Claude from Anthropic and Perplexity. Microsoft Copilot, Meta AI inside WhatsApp and Instagram, Grok and DeepSeek are also widely used. The four below are the ones most people compare when they decide where to spend money.

| | ChatGPT | Gemini | Claude | Perplexity |
| --- | --- | --- | --- | --- |
| Best at | All-round use, voice, images, huge plugin and app ecosystem | Google apps (Gmail, Docs, Drive, YouTube, Android), long video and image tasks | Long documents, careful writing, coding | Web search with numbered sources |
| Free tier | Yes, with limits on the strongest models | Yes, generous on Android | Yes, with tighter limits | Yes, with limited Pro searches |
| Entry paid plan in India | Go, Rs 399 a month | Google AI Plus, Rs 399 a month (reported) | No low tier; Pro is the entry plan | Pro (no current India list price confirmed) |
| Main paid plan | Plus, Rs 1,999 a month (reported) | Google AI Pro, Rs 1,950 a month (reported) | Pro, Rs 2,399 monthly or Rs 1,999 a month billed yearly (reported) | Pro |
| Top plans | Pro, from about Rs 10,699 a month (reported) | AI Ultra tiers, about Rs 6,500 and Rs 19,500 a month (reported) | Max, about Rs 11,999 and Rs 23,999 a month (reported) | Max |
| Big India offers | Free Go year, closed to new claims on 21 January 2026 | Google AI Pro free for 18 months for eligible Jio users; AI Plus free for 12 months for eligible students | None widely reported | Free Pro year for Airtel users, closed on 16 January 2026 |
| Training opt-out | Settings, Data controls, "Improve the model for everyone" | "Gemini Apps Activity" (Keep Activity) | Settings, Privacy, "Help improve Claude" | Settings, Preferences, "AI data retention" |

Prices are monthly and include GST where the provider bills in rupees. The full price story, with GST rules and how foreign billing works, is in [AI subscription prices in India](../../pricing/plan-prices-india-vs-world/ai-subscription-prices-india.md).

<!-- chart: {"type":"bar","title":"Main paid plan, monthly price in India (Rs, reported December 2026)","unit":"Rs per month","data":"table","$table":{"text":[0]}} -->
**Main paid plan, monthly price in India (Rs, reported December 2026)**

| label | value |
| --- | ---: |
| ChatGPT Go | 399 |
| Google AI Plus | 399 |
| Google AI Pro | 1950 |
| ChatGPT Plus | 1999 |
| Claude Pro (yearly) | 1999 |
| Claude Pro (monthly) | 2399 |

### ChatGPT

ChatGPT is the most widely used assistant and the safest default if you want one tool for everything. It handles writing, coding, image generation, voice conversations, file analysis and web search in one app. Its custom GPTs and app integrations give it the largest ecosystem.

ChatGPT Go was launched in India first, at Rs 399 a month, as a low-cost tier with higher limits than the free plan. In November 2025 OpenAI offered eligible Indian users a free year of Go. OpenAI's help centre says the free year ends on the date shown in each subscription, and reports based on OpenAI's release notes say new claims closed on 21 January 2026. If you claimed it, check your renewal date in settings, because the plan renews at the normal price unless you cancel.

**Pick ChatGPT if** you want the broadest tool, use voice mode a lot, or want image generation and file analysis in one place.

### Gemini

Gemini is built into Android and Google's apps. On many Android phones it replaced Google Assistant. With a paid plan it appears inside Gmail, Docs, Sheets and Drive, and it can work with YouTube videos and Google Maps. Google's plans bundle cloud storage with AI, so a Google AI Pro subscription also replaces a Google One storage plan.

Two India offers matter. Google and Reliance announced Google AI Pro at no extra cost for 18 months for eligible Jio Unlimited 5G users, starting with users aged 18 to 25 and then widening. Jio's page links eligibility to an active 5G plan of Rs 349 or more. Google's student offer in India gives eligible students 12 months of Google AI Plus, with redemption reported open until 31 December 2026. An earlier student offer for AI Pro closed on 30 September 2025, so do not confuse the two.

**Pick Gemini if** you live in Gmail and Google Docs, use an Android phone, or qualify for the Jio or student offer.

### Claude

Claude, from Anthropic, is known for long, careful writing, strong reading of long documents and very good coding. Its projects feature keeps documents and instructions together for repeated work. Claude Code, its coding agent, is one of the most used tools among developers.

Anthropic began charging Indian users in rupees in July 2026. TechCrunch reported that India was then Claude's biggest market after the United States. Reported India prices are Rs 2,399 a month for Pro on monthly billing or Rs 1,999 a month on yearly billing, and Rs 11,999 or Rs 23,999 a month for the two Max tiers. There is no low-cost tier like Go or AI Plus.

**Pick Claude if** you write long documents, read contracts or research papers, or code a lot.

### Perplexity

Perplexity is an answer engine. Every answer comes with numbered sources you can open. That makes it the easiest tool for quick research where you want to check claims. It lets paid users pick between several underlying models.

Airtel gave its customers a free year of Perplexity Pro, valued at Rs 17,000 a year. Perplexity's help centre says redemption ended on 16 January 2026. If you claimed it, your year runs from your own claim date.

**Pick Perplexity if** most of your questions are "find out and show me where it says so."

### The others worth knowing

- **Microsoft Copilot** is free inside Windows and Edge and comes with Microsoft 365 plans. It is a good choice if you work in Word, Excel and Outlook.
- **Meta AI** is inside WhatsApp, Instagram and Facebook. It is convenient for quick questions, but treat anything you type in a chat app as less private.
- **DeepSeek** offers strong free models and open weights that people can run on their own machines. Its hosted app sends data to servers outside India. Read the privacy terms before you paste anything personal.
- **Grok** from xAI is built into X.

## 4. Free ways to use AI in India

You can do a lot without paying. Here are the free options, from easiest to most private.

1. **Free tiers.** All four big assistants have free plans. Limits on the strongest models reset every few hours or every day. For occasional use, rotating between two free tiers is enough for most people.
2. **Offers through your telecom or college.** Check the MyJio app for the Google AI Pro offer, and Google's student page for the AI Plus offer. Read the renewal terms: most offers turn into paid plans automatically.
3. **Apps you already have.** Copilot in Windows and Edge, Gemini on Android, Meta AI in WhatsApp.
4. **No-login tools.** Some services, such as Pollinations, offer simple text and image generation without an account. The oriz.in tools use Pollinations as their first option for AI features. These services are best for low-stakes tasks, since you cannot control how long they keep your input.
5. **On-device AI.** Recent versions of Chrome include Gemini Nano, a small model that runs on your own computer through built-in APIs for summarising, translating and writing help. Google's documentation lists strict hardware needs for the Prompt API: at least 22 GB free disk space, and either a GPU with more than 4 GB of video memory or 16 GB of RAM with four CPU cores. Browser libraries such as transformers.js and WebLLM can also run small models in a tab. Nothing leaves your device, but quality is lower than the big cloud models.
6. **Run models locally.** With Ollama or LM Studio on a laptop with 16 GB of RAM, you can run capable small models for free, offline. The guide [Run an LLM locally on a 16 GB laptop](../../local-ai/hardware-ram-gpu-and-quantization/run-llm-locally-16gb-laptop.md) explains what fits and how fast it runs.
7. **Your own API key.** Some providers give free API quotas. Google AI Studio has a free tier for Gemini models, and services such as Groq and OpenRouter list free models. You paste the key into a tool that supports it, and you pay nothing until you pass the free limit. The oriz.in settings page lets you add your own key so it stays on your device and goes only to that provider.

> [!TIP]
> **Try it without an account**
>
> The oriz.in tools run AI features in this order: Pollinations first, then a model on your own device, then your own key if you add one. Try [Text Summariser](https://oriz.in/tools/ai/summarize/)<!-- tool: text summarize -->, [Text Rewriter](https://oriz.in/tools/ai/rewrite/)<!-- tool: text rewrite --> or [AI Alt Text Generator](https://oriz.in/images/alt-text/)<!-- tool: images alt-text -->. Your text stays in your browser except for the request to the provider you choose.

## 5. AI in Indian languages

India has 22 languages in the Eighth Schedule of the Constitution and hundreds more in daily use. AI support has improved quickly but is uneven.

### What the big assistants do

ChatGPT, Gemini and Claude can read and write Hindi, Bengali, Tamil, Telugu, Marathi, Gujarati, Kannada, Malayalam, Punjabi, Odia and Urdu, among others. Quality is best in Hindi and weakest in languages with less text on the internet. Voice mode works in several Indian languages, but accents and code-mixed speech (Hinglish, Tanglish) still trip them up.

A practical pattern that works well:

- Ask in the language you think in, including Hinglish. The models understand mixed language well.
- If the answer must be correct, ask for it in English and then ask for a translation. Facts are often more reliable in English, because most training text is English.
- For official documents, do not trust machine translation alone. Have a fluent person check it.

### Government and Indian-built options

- **BHASHINI** is the Government of India's language technology platform, run by the Digital India BHASHINI Division under MeitY. A Press Information Bureau release in December 2026 said it supports 36 Indian languages for text, 23 Indian languages for voice and 35 international languages, with more than 350 AI language models. Its services include translation, speech recognition, text to speech, transliteration and OCR. It has a mobile app and tools for real-time speech translation.
- **Sarvam AI** builds models for Indian languages. Its documentation lists Sarvam-Translate for 22 Indian languages plus English, Saaras for speech to text in the same 23 languages, and Bulbul for text to speech.
- **The IndiaAI Mission**, approved in March 2024 with an outlay of Rs 10,371.92 crore over five years, funds shared computing and selected teams building Indian foundation models, including Sarvam, Soket AI, Gnani, Gan AI and the BharatGen consortium led by IIT Bombay.

The dedicated category [Indian-language AI](/blog/ai/indian-language-ai/) covers these tools in depth.

### Translation inside your browser

Chrome includes an on-device Translator API that supports several Indian languages. The oriz.in text tools use it first where the browser supports it, so the text never leaves your computer. Try [Indian-Language Translator](https://oriz.in/tools/ai/translate/)<!-- tool: text translate -->.

## 6. Privacy: what happens to your chats

When you use a cloud assistant, your messages go to the provider's servers. What happens next depends on the provider and your settings.

### Training on your chats

By default, most consumer plans may use your conversations to improve future models. You can turn this off. The setting names as of December 2026 are:

| Assistant | Where to turn off training |
| --- | --- |
| ChatGPT | Settings, Data controls, "Improve the model for everyone" |
| Gemini | Gemini Apps Activity (also called Keep Activity). When it is off, future chats are not used to train models, unless you submit feedback |
| Claude | Settings, Privacy, "Help improve Claude" |
| Perplexity | Settings, Preferences, "AI data retention" |

Turning off training does not mean the provider deletes your chats at once. Providers usually keep conversations for a period for safety and abuse checks. Business and education plans usually exclude your data from training by default. Read the plan terms.

### What never to paste

- Passwords, OTPs, PINs, API keys and recovery codes.
- Full Aadhaar, PAN, passport or bank account numbers, card numbers and CVVs.
- Other people's personal data, such as a colleague's salary or a patient's records.
- Confidential work material your employer has not approved for AI tools.

If you need help with a document that contains personal data, remove or mask the sensitive parts first. "My PAN is ABCDE1234F" can become "my PAN is [PAN]" without changing the question.

### The Indian legal picture

India's Digital Personal Data Protection Act, 2023 sets rules for companies that process personal data, and its rules are being phased in. It mainly creates duties for the companies, not for you as a user. The practical point for users is simple: once you share data with an assistant, you rely on the provider's policy and settings. Choose the settings deliberately.

### More private options

- Use on-device AI or a local model for sensitive text. Nothing leaves your machine.
- Use temporary or incognito chat modes, which most assistants now offer. These chats are not saved to history and are not used for training.
- Use separate accounts for work and personal use.

## 7. How to choose: a simple decision path

```mermaid
flowchart TB
  A[What do you mostly do?] --> B{Gmail, Docs, Android?}
  B -- yes --> G[Gemini. Check the Jio and student offers]
  B -- no --> C{Mostly research with sources?}
  C -- yes --> P[Perplexity, plus a free tier of another]
  C -- no --> D{Long documents, writing or code?}
  D -- yes --> CL[Claude]
  D -- no --> E{Budget under Rs 500 a month?}
  E -- yes --> GO[ChatGPT Go or Google AI Plus]
  E -- no --> CH[ChatGPT Plus as the all-rounder]
```

Some rules of thumb:

- **Start free.** Use free tiers for two weeks. Pay only when you hit limits on work that matters to you.
- **Pay for one, not three.** The big assistants overlap a lot. One paid plan plus free tiers of the others covers almost everyone.
- **Students:** check the Google student offer first. Many colleges also provide Microsoft 365 with Copilot.
- **Developers:** the paid plans of Claude and ChatGPT include coding agents. Compare those before buying separate coding tools.
- **Families:** check family sharing. Google's plans share storage with family members. Assistants themselves are usually per person.
- **Annual billing** is cheaper per month but locks you in. Prices and features change fast, so monthly billing is safer for your first plan.

## 8. Prompting basics that work

You do not need secret prompt formulas. You need to give the assistant what a capable new colleague would need.

### The five parts of a good request

1. **Goal.** What you want, in one sentence. "Write a reply to this landlord email asking for the deposit back."
2. **Context.** Who it is for and what matters. "The lease ended on 30 November. The flat was handed back clean. The deposit is Rs 50,000."
3. **Constraints.** Length, tone, format, what to avoid. "Polite but firm, under 150 words, no legal threats."
4. **Examples.** If you have a style you like, paste a short example.
5. **Check.** Ask the assistant to list any assumptions it made, or to mark anything it is not sure about.

### Habits that improve answers

- **Paste the source.** If the answer should come from a document, give the document. Do not ask the model to remember it.
- **Ask for the steps, then the answer.** For maths, logic or planning, the reasoning mode or a request to "work through this step by step" reduces mistakes.
- **Iterate.** Treat the first answer as a draft. "Shorter." "Simpler words." "Keep the numbers, change the order." Two or three rounds usually beat one long prompt.
- **Ask for a table** when you compare options, and for a checklist when you plan a task.
- **Start a new chat for a new topic.** Long chats mix up context.

The [prompting category](/blog/ai/prompts/) has guides by job, for images and for structured output.

## 9. Fact-checking and hallucinations

Every assistant still makes things up sometimes. The risk is highest for numbers, dates, names, quotes, citations, laws and anything recent.

A five-minute fact-check routine:

1. **Find the claims that matter.** Highlight every number, date, name and rule in the answer.
2. **Ask for sources.** If the assistant searched the web, open the sources. If it did not, ask it to search, or use Perplexity.
3. **Open the original.** A source link is not proof. Check that the page says what the assistant claims. Assistants sometimes cite a real page for a claim it does not contain.
4. **Prefer primary sources.** For Indian rules, that means the government site: incometaxindia.gov.in, rbi.org.in, sebi.gov.in, the gazette, ministry pages and PIB releases.
5. **Check the date.** A correct rule from 2024 may be wrong in 2026. India's new Income-tax Act 2025 came into force on 1 April 2026, so older tax answers can cite section numbers that no longer apply.

When the stakes are high, ask a second assistant the same question and compare. Agreement does not prove truth, but disagreement tells you exactly where to look.

If you build AI features yourself, measuring this properly is its own discipline. See [Evaluating LLM applications without fooling yourself](../../prompts/evals-and-benchmarks/evaluating-llm-applications.md).

## 10. Using AI for work, study and money questions

### At work

- Check your employer's AI policy first. Many companies allow only approved tools, often with business plans that exclude data from training.
- Never paste customer data, source code or internal documents into a personal account.
- Keep a human approval step for anything that goes to customers, moves money or makes a legal commitment. A good pattern is "AI drafts, a person edits, a person sends."
- For repeated tasks, write down the prompt and the check that proves the output is right. Then the task can be automated safely. The [automation category](/blog/ai/automation/) shows how.

### For study

- Use AI as a tutor, not as a ghostwriter. Ask it to explain, to quiz you and to check your working.
- Follow your institution's rules. Many universities and boards treat undisclosed AI-written work as misconduct.
- For exams, the official syllabus and past papers from the board or NTA are the authority, not the assistant.

### For money, health and legal questions

Assistants are good at explaining concepts and preparing questions. They are not advisers, and they can be confidently wrong about current rules.

- **Money:** use AI to explain terms and compare product features, then use a calculator for the numbers. Do not act on stock tips from any chatbot.
- **Health:** use AI to understand a term in your report or to list questions for your doctor. Do not use it to choose a medicine or a dose.
- **Law:** use AI to understand a notice or a form. For anything with a deadline or a penalty, read the official text or ask a qualified person.

## 11. India and the rest of the world

India is now one of the largest markets for AI assistants, and providers price for it differently than for richer countries.

- **Low-cost tiers started here.** ChatGPT Go launched in India first, and Google offers AI Plus as a cheaper tier in India and several other countries. In the United States and Europe the usual entry price is about US$20 a month.
- **Rupee billing.** ChatGPT, Gemini and Claude now show rupee prices with tax included. Paying in rupees avoids the foreign currency markup your bank adds to dollar payments.
- **Telecom bundles are an Indian speciality.** Free AI plans through Jio and Airtel reached far more people than similar offers elsewhere. In most other countries, bundles come through phone makers or app stores rather than telecoms.
- **Data rules differ.** The European Union's AI Act adds duties for AI providers, and the EU's GDPR gives users strong rights over their data. India's DPDP Act sets rules for personal data. An amendment to India's IT Rules, notified on 10 February 2026, requires platforms to label "synthetically generated information" such as deepfakes and to remove some unlawful content within hours of a complaint. The United States has no single federal privacy law. In practice, the same assistant may offer different controls in different countries.

## 12. A one-page checklist

- Pick one main assistant using the decision path above. Use free tiers of the others.
- Turn off training in settings, or use temporary chat for sensitive topics.
- Never paste passwords, OTPs, full ID numbers or card details.
- Give a goal, context, constraints and an example in your request.
- Open the sources for every number, date and rule that matters.
- Use calculators for money maths. Use the assistant to explain.
- Check renewal dates on any free offer you claimed.
- Keep a human decision on anything that is expensive or cannot be undone.

## Frequently asked questions

### Which AI assistant is best in India?

There is no single best. ChatGPT is the best all-rounder, Gemini fits best with Google apps and Android, Claude is strongest for long documents and code, and Perplexity is best for search with sources. Most people should start with free tiers and pay for one only when they hit limits.

### Is ChatGPT Go still free in India?

Not for new users. OpenAI's free year of Go was a limited promotion, and reports based on OpenAI's release notes say new claims closed on 21 January 2026. People who claimed it keep the free year until the date shown in their own subscription, after which it renews at Rs 399 a month unless cancelled.

### Is the Jio Gemini offer still available?

Google and Reliance announced 18 months of Google AI Pro at no extra cost for eligible Jio Unlimited 5G users. Eligibility depends on your plan and the rollout. Check the MyJio app for the current status on your number.

### Do AI assistants work in Hindi and other Indian languages?

Yes. The big assistants read and write most major Indian languages, with the best quality in Hindi. For government-backed tools across many languages, try BHASHINI. For important facts, ask in English and then translate, and have a fluent person check official documents.

### Is it safe to upload documents to an AI assistant?

It is reasonably safe for ordinary documents if you turn off training and avoid personal identifiers. Do not upload documents with full Aadhaar, PAN, bank or medical details unless you have masked them. For sensitive files, use an on-device or local model.

### Can I use AI without paying or signing up?

Yes. Free tiers need only an account. Some tools, such as Pollinations and the AI features in oriz.in tools, work without an account. On-device AI in Chrome and local models with Ollama work offline once set up.

## Keep reading

- [AI subscription prices in India: GST, rupee billing and free offers](../../pricing/plan-prices-india-vs-world/ai-subscription-prices-india.md)
- [RAG explained: building retrieval-augmented generation on real data](../../automation/chat-with-your-docs-rag/rag-retrieval-augmented-generation-guide.md)
- [Evaluating LLM applications without fooling yourself](../../prompts/evals-and-benchmarks/evaluating-llm-applications.md)
- [Run an LLM locally on a 16 GB laptop](../../local-ai/hardware-ram-gpu-and-quantization/run-llm-locally-16gb-laptop.md)
- [Claude Code vs OpenCode](../../coding-agents/cli-agents/claude-code-vs-opencode.md)
- [AI agents explained: tool loops, MCP and multi-agent workflows](../../coding-agents/multi-agent-workflows/ai-agents-explained.md)
- [Free AI tools you can use without logging in](../free-and-no-login-ai/free-ai-tools-no-login.md)
- [Fact-checking AI answers: why models hallucinate](../../prompts/fact-checking-and-hallucinations/ai-hallucinations-fact-checking.md)
- [Structured output and JSON from LLMs](../../prompts/structured-output-and-json/llm-structured-output-json.md)
- [AI prompts for everyday work in India](../../prompts/prompts-by-job/ai-prompts-for-work-india.md)
- [AI translation and transliteration for Indian languages](../../indian-language-ai/translation-and-transliteration/ai-translation-transliteration-indian-languages.md)
- [AI API and token costs in India](../../pricing/api-and-token-costs/ai-api-token-costs-india.md)
- [Browser AI with WebGPU: what runs in a tab](../../local-ai/browser-ai-webgpu/browser-ai-webgpu-guide.md)
- [Local speech to text with Whisper](../../local-ai/local-speech-to-text/whisper-local-speech-to-text.md)
- [Ollama vs LM Studio vs llama.cpp](../../local-ai/ollama-lm-studio-llama-cpp/ollama-vs-lm-studio-vs-llama-cpp.md)
- [ChatGPT privacy settings: training, Temporary Chat, memory and deleting chats](../chatgpt/chatgpt-privacy-settings-india.md)
- [Google AI Plus vs Google AI Pro in India](../gemini/google-ai-plus-vs-ai-pro-india.md)
- [AI search in India: Google AI Mode vs Perplexity](../perplexity-and-ai-search/google-ai-mode-vs-perplexity-india.md)
- [GST and card mandates on AI subscriptions in India](../../pricing/gst-and-foreign-billing/gst-ai-subscriptions-card-mandates-india.md)
- [Free AI for students in India](../../pricing/student-and-team-plans/free-ai-for-students-india.md)
- [Indian AI models explained: Sarvam 105B and BharatGen Param 2](../../indian-language-ai/sarvam-and-indian-models/sarvam-bharatgen-indian-ai-models.md)
- [Voice AI in Indian languages](../../indian-language-ai/voice-ai-in-indian-languages/voice-ai-indian-languages.md)
- [Using AI in Hindi: what works and what breaks](../../indian-language-ai/hindi-ai/using-ai-in-hindi.md)
- [Copilot+ PCs and NPUs explained](../../local-ai/npu-and-copilot-plus-pcs/copilot-plus-pc-npu-explained.md)
- [Local OCR: read text from photos without uploading them](../../local-ai/local-ocr-and-vision/local-ocr-browser-tesseract.md)

### Other complete guides in this hub

- [AI images, video and voice: the complete guide for India](../../ai-media/image-generation/ai-images-video-voice-guide.md)
- [AI coding agents and MCP: the complete guide](../../coding-agents/claude-code/ai-coding-agents-mcp-guide.md)
- [AI automation and workflows: the complete guide](../../automation/zapier-and-make/ai-automation-workflows-guide.md)
