---
title: "Indian AI Models Explained: Sarvam 105B, BharatGen Param 2 and What You Can Use Today"
description: "What India's own AI models are in December 2026: Sarvam's chat, speech, translation and document models with rupee prices, BharatGen's open Param 2 model, how they fit the IndiaAI Mission, and when to pick them over global assistants."
slug: sarvam-bharatgen-indian-ai-models
hub: ai
category: indian-language-ai
subcategory: sarvam-and-indian-models
tags: [sarvam, bharatgen, param-2, indiaai-mission, indian-languages, open-weights, ai-pricing]
type: supporting
tldr: "India now has usable home-grown AI models. Sarvam's documentation lists Sarvam 105B for chat in 10 Indian languages plus English, Saaras v4 for speech to text in 23 languages, Sarvam-Translate for 23 languages and Sarvam Vision for documents, all priced in rupees with Rs 100 of free credits on signup. BharatGen's Param 2, launched on 17 February 2026, is a 17-billion-parameter mixture-of-experts model covering English and all 22 scheduled languages, released under Apache 2.0. Use them for Indian-language voice, translation and documents; use global assistants for broad reasoning and English research."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://docs.sarvam.ai/api/getting-started/models
  - https://docs.sarvam.ai/api/getting-started/pricing
  - https://docs.sarvam.ai/api/token-factory/models/sarvam-105b
  - https://bharatgen.com/blogs/param2-what-we-built/
  - https://bharatgen.com/models/text/
  - https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2012355
---

For years, "AI in Indian languages" meant asking an American model to write Hindi and hoping for the best. That has changed. Indian teams now ship their own models for chat, speech, translation and document reading, and some of them are open for anyone to download.

This post explains what exists in December 2026, what it costs and when it is worth choosing an Indian model. It belongs to the [Indian-language AI category](/blog/ai/indian-language-ai/), with the background in [Indian-language AI: BHASHINI, Sarvam and IndiaAI](../bhashini-and-government-ai/indian-language-ai-bhashini-sarvam-guide.md).

## Why Indian models exist at all

Global models are trained mostly on English web text. Indian languages are a small share of that data, so three problems follow:

1. **Weaker writing in smaller languages.** Hindi is usually good; Odia, Assamese or Maithili can be stiff or wrong.
2. **Token inflation.** Many tokenizers split Indian scripts into more pieces than English, so the same sentence costs more and fills the context window faster.
3. **Poor speech recognition on Indian audio.** Phone calls with regional accents, traffic noise and English numbers mixed into Tamil or Marathi trip up models trained on clean studio audio.

Indian models are built to fix exactly these gaps. They are not trying to beat every global model at everything.

## Sarvam: a full stack for Indian languages

Sarvam AI is the most complete Indian provider for developers. Its model documentation, checked on 11 December 2026, lists:

| Model | Task | Languages | Status in the docs |
| --- | --- | --- | --- |
| Sarvam 105B | Chat (text to text) | 11: 10 Indian languages plus English | Serverless |
| Sarvam 105B Conversations | Chat tuned for voice and chat agents | 11 | Serverless |
| Saaras v4 | Speech to text | 23: 22 Indian languages plus English | Latest default |
| Bulbul v4 Flash | Text to speech | 10 | Latest |
| Bulbul v3 | Text to speech | 11: 10 Indian plus English | Default when no model is named |
| Sarvam-Translate | Translation | 23 | Active |
| Mayura | Translation | 11 | Active |
| Sarvam Vision | Document AI and OCR | 23 | Active |
| Sarvam Instant Voice Cloning | Voice cloning | 12 Indian languages | Beta |

Older names such as **Sarvam-M** and **Sarvam-30B** are deprecated in the docs, with Sarvam 105B named as the migration target. If you read a 2025 tutorial that uses those names, update the model ID before you copy the code. Sarvam's API docs list a 128K-token context window for Sarvam 105B and 32K for the Conversations variant.

### Sarvam prices in rupees

Sarvam's pricing page lists these pay-as-you-go rates. All prices exclude GST.

| Service | Unit | Pay-as-you-go price |
| --- | --- | --- |
| Sarvam 105B input | per 1 million tokens | Rs 10 |
| Sarvam 105B cached input | per 1 million tokens | Rs 0.25 |
| Sarvam 105B output | per 1 million tokens | Rs 25 |
| Speech to text | per minute, billed per second | Rs 0.49 |
| Bulbul v4 Flash | per 1,000 characters | Rs 2.00 |
| Bulbul v3 | per 1,000 characters | Rs 3.00 |
| Translate | per 1,000 characters | Rs 2.00 |
| Document AI (Parse) | per page | Rs 0.50 |

The Sarvam 105B token prices are marked as introductory prices. Every verified user gets **Rs 100 of free credits** on signup, and the page says credits never expire. Higher plans (Pro, Growth, Business) lower the per-unit price for speech and translation.

### What Rs 100 of credits buys

A rough sense of scale, using the pay-as-you-go prices above:

- About 200 minutes of speech to text at Rs 0.49 a minute.
- About 50,000 characters of Bulbul v4 Flash speech, roughly 25 to 30 pages of text.
- About 4 million output tokens of Sarvam 105B.

That is enough to test a WhatsApp voice bot, transcribe a few hours of meetings or translate a small website before you pay anything.

## BharatGen Param 2: an open Indian model

**BharatGen** is a government-backed consortium led by IIT Bombay. Its flagship text model, **Param 2**, launched on **17 February 2026** at the India AI Impact Summit in New Delhi. BharatGen's own write-up gives the details:

| Fact | Param 2 |
| --- | --- |
| Total parameters | 17 billion |
| Active parameters per token | About 2.4 billion |
| Architecture | Mixture of experts: 64 experts, a router picks 6 per token, plus 2 shared experts always active |
| Languages | English plus all 22 scheduled Indian languages |
| Licence | Apache 2.0 |
| Where to get it | Hugging Face (`bharatgenai/Param2-17B-A2.4B-Thinking`) and AIKosh |

### Why "17B with 2.4B active" matters

A mixture-of-experts model stores many specialist sub-networks but uses only a few for each token. Param 2 has the knowledge capacity of a 17-billion-parameter model, but each step costs about as much compute as a 2.4-billion-parameter model. For you that means faster answers and cheaper hosting than a dense 17B model, although you still need enough memory to load the whole thing.

### Why the licence matters

Apache 2.0 lets you use, modify and ship the model in commercial products, as long as you keep the licence notices. A startup, a state government department or a college lab can host Param 2 on its own servers, so citizen data never leaves India. That is the main point of a sovereign open model.

BharatGen also lists earlier and related releases, such as Param 1 (a bilingual Hindi and English model from 2025) and speech models. [LIKELY; check bharatgen.com for the current list]

## Where the IndiaAI Mission fits

The Union Cabinet approved the **IndiaAI Mission** in March 2024 with a five-year outlay of **Rs 10,371.92 crore**. It funds shared GPU compute, Indian datasets through AIKosh, and selected teams building foundation models. Sarvam and the BharatGen consortium are among the organisations named in government releases.

For an everyday user the effect is indirect: more Indian-language models, more competition on price and better voice support in apps you already use.

## When to choose an Indian model

| Your need | Better choice | Why |
| --- | --- | --- |
| Voice bot for customers who speak Tamil, Bengali or Marathi | Sarvam (Saaras plus Bulbul) | Built for Indian accents and phone audio |
| Translate a website into 22 languages | Sarvam-Translate or BHASHINI | Covers all scheduled languages |
| Read scanned Hindi or regional documents | Sarvam Vision | Trained on Indian scripts |
| Host a model in India for privacy rules | Param 2 or another open model | Open weights, run on your own servers |
| Broad reasoning, coding, English research | ChatGPT, Gemini, Claude | Still stronger on general tasks |
| Quick personal questions in Hindi | Any major assistant | Hindi quality is good across the big four |

A common pattern in Indian apps combines both: an Indian speech and translation layer for voice, and a global or Indian reasoning model for the logic in between.

```mermaid
flowchart LR
  V[Caller speaks Marathi] --> S[Speech to text: Saaras]
  S --> L[Reasoning model]
  L --> T[Text to speech: Bulbul]
  T --> R[Reply in Marathi]
```

## How to try them without code

- **Sarvam** offers a playground on its dashboard after you sign up. Your Rs 100 credit covers a lot of testing.
- **BharatGen Param 2** weights are on Hugging Face. Running them needs a machine with a capable GPU or a hosted notebook. Many users wait for community demos.
- **BHASHINI** offers free translation and voice tools through its app and website.

> [!TIP]
> **Compare outputs yourself**
>
> Paste the same paragraph into an Indian model and a global assistant, then ask a fluent speaker which reads more naturally. For browser translation with no account, try [Indian-Language Translator](https://oriz.in/tools/ai/translate/)<!-- tool: text translate -->.

## Things to check before you build

1. **Model IDs change.** Sarvam has already retired names. Read the models page before each release.
2. **Language lists differ by task.** Speech to text covers 23 languages; chat and text to speech cover fewer. Do not assume the widest list applies to every model.
3. **GST is extra.** Sarvam's listed prices exclude GST.
4. **Introductory prices end.** Sarvam marks the 105B prices as introductory. Budget for a change.
5. **Data terms.** Read each provider's data retention terms, especially for customer calls that contain personal data under the DPDP Act.

## Frequently asked questions

### Is there an Indian ChatGPT?

Several Indian companies offer chat models, and Sarvam's 105B model covers 10 Indian languages plus English. For everyday users, the big global assistants still offer the most features, but Indian models are often better for voice and regional-language work.

### Is BharatGen Param 2 free?

The weights are free to download and use under the Apache 2.0 licence. Running the model needs your own hardware or a paid hosting service.

### Which Indian model supports all 22 scheduled languages?

Param 2 covers English plus all 22 scheduled languages. In Sarvam's lineup, Saaras v4, Sarvam-Translate and Sarvam Vision cover 22 Indian languages plus English.

### Are Sarvam prices in rupees?

Yes. Sarvam lists prices in rupees, excluding GST, with Rs 100 of free credits for verified users on signup.

## Related

- [Indian-language AI: BHASHINI, Sarvam and IndiaAI](../bhashini-and-government-ai/indian-language-ai-bhashini-sarvam-guide.md)
- [Voice AI in Indian languages](../voice-ai-in-indian-languages/voice-ai-indian-languages.md)
- [AI translation and transliteration for Indian languages](../translation-and-transliteration/ai-translation-transliteration-indian-languages.md)
- [AI API and token costs in India](../../pricing/api-and-token-costs/ai-api-token-costs-india.md)
- Pillar: [AI assistants in India](../../assistants/comparisons/ai-assistants-india-guide.md)
