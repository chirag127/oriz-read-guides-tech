---
title: "Voice AI in Indian Languages: Speech to Text, Text to Speech and What Stays Private"
description: "How to dictate, transcribe and generate speech in Hindi, Tamil, Bengali and other Indian languages in December 2026: browser speech features, BHASHINI, Sarvam's Saaras and Bulbul with rupee prices, local Whisper, and the privacy trade-offs of each."
slug: voice-ai-indian-languages
hub: ai
category: indian-language-ai
subcategory: voice-ai-in-indian-languages
tags: [speech-to-text, text-to-speech, hindi, bhashini, sarvam, whisper, web-speech-api, privacy]
type: supporting
tldr: "You can now speak to AI and hear it reply in most Indian languages. For quick dictation, the browser's built-in speech recognition is free, but by default the browser may send audio to a server; the newer processLocally option asks for on-device recognition where supported. BHASHINI offers free government voice tools covering 23 Indian languages. Sarvam's Saaras v4 transcribes 22 Indian languages plus English at Rs 0.49 a minute, and Bulbul speaks text from Rs 2 per 1,000 characters. For private audio, run Whisper locally. Always check names, numbers and dates in any transcript."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition/processLocally
  - https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesisVoice/localService
  - https://docs.sarvam.ai/api/getting-started/models
  - https://docs.sarvam.ai/api/getting-started/pricing
  - https://bhashini.gov.in/
  - https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2345227
  - https://github.com/openai/whisper
---

Typing in Devanagari, Tamil or Bengali script on a phone is slow for most people. Speaking is fast. That is why voice is the most important AI feature for millions of Indian users: farmers asking about weather, shopkeepers sending invoices on WhatsApp, elderly parents who never learned to type, and anyone who thinks faster than they type.

This post explains the voice options for Indian languages, what each costs and where your audio goes. It belongs to the [Indian-language AI category](/blog/ai/indian-language-ai/), with the background in [Indian-language AI: BHASHINI, Sarvam and IndiaAI](../bhashini-and-government-ai/indian-language-ai-bhashini-sarvam-guide.md).

## Two directions, two kinds of tools

| Direction | Name | Example use |
| --- | --- | --- |
| Audio to text | Speech to text (STT), also called ASR | Dictating a message, transcribing a meeting, captions for a video |
| Text to audio | Text to speech (TTS) | Reading a notice aloud, a voice bot reply, an audiobook draft |

A voice assistant joins both with a language model in the middle: it hears you, thinks and speaks back.

## Option 1: the browser's built-in speech features

Modern browsers include the **Web Speech API**, which gives websites speech recognition and speech synthesis without any extra download.

### Speech recognition and privacy

Here is the detail most people miss. The `SpeechRecognition` interface has a property called `processLocally`. MDN describes it like this:

- When `processLocally` is `true`, recognition "must be done locally" on your device.
- When it is `false`, which is the **default**, "the user agent can choose whether to do the processing locally or remotely."

In practice, some browsers have long used a server-based engine for this feature. So a website that uses browser dictation without asking for local processing may send your audio to the browser maker's servers. Support for on-device recognition depends on the browser, the device and the language. [LIKELY; browser support varies]

### Speech synthesis

For reading text aloud, each available voice has a `localService` flag. When it is `true`, the voice runs on your device; when it is `false`, a remote service produces the audio. Which Indian-language voices you get depends on your operating system and browser. Many Android phones and Windows PCs offer a Hindi voice; other languages vary. You can usually add voices in your system's language settings.

**Best for:** quick dictation and read-aloud of non-sensitive text, at no cost.

## Option 2: BHASHINI, the government platform

**BHASHINI** is the Government of India's language platform under MeitY. A Press Information Bureau release in December 2026 said it supports 36 Indian languages for text, **23 Indian languages for voice** and 35 international languages, with more than 350 AI language models. Its services include speech recognition, text to speech, translation, transliteration and OCR.

Public tools listed by BHASHINI include its mobile app and tools for real-time speech transcription and speech-to-speech translation.

**Best for:** free voice translation between Indian languages, government and public-service use, and languages that commercial tools ignore.

## Option 3: Sarvam's speech models

Sarvam AI publishes dedicated Indian speech models with rupee pricing. From its documentation and pricing page, checked on 11 December 2026:

| Model | Task | Languages | Price (pay as you go, excluding GST) |
| --- | --- | --- | --- |
| Saaras v4 | Speech to text | 22 Indian languages plus English | Rs 0.49 a minute, billed per second |
| Bulbul v4 Flash | Text to speech | 10 | Rs 2.00 per 1,000 characters |
| Bulbul v3 | Text to speech | 10 Indian languages plus English | Rs 3.00 per 1,000 characters |
| Instant Voice Cloning | Clone a voice | 12 Indian languages | Beta |

Saaras v4 offers several output modes in the docs, including plain transcription, translation into English and code-mixed output. That matters for Indian speech, where a sentence often switches between Hindi and English mid-way.

Verified users get Rs 100 of free credits on signup. At Rs 0.49 a minute, that covers roughly 200 minutes of transcription.

<!-- chart: {"type":"bar","title":"Cost to transcribe a 60-minute meeting (Rs, December 2026)","unit":"Rs","data":"table","$table":{"text":[0]}} -->
**Cost to transcribe a 60-minute meeting (Rs, December 2026)**

| label | value |
| --- | ---: |
| Browser dictation | 0 |
| BHASHINI tools | 0 |
| Local Whisper | 0 |
| Sarvam Saaras (pay as you go) | 29.4 |

**Best for:** developers building voice bots, call-centre analytics or apps for regional-language users, where accuracy on Indian accents matters.

## Option 4: Whisper on your own computer

OpenAI's open-source **Whisper** models transcribe many languages, including Hindi, and run on an ordinary laptop. Nothing leaves your machine. Quality on Hindi is usable; on smaller Indian languages it is weaker than dedicated Indian models, and code-mixed speech can confuse it.

The step-by-step setup is in [Local speech to text with Whisper](../../local-ai/local-speech-to-text/whisper-local-speech-to-text.md).

**Best for:** private recordings such as doctor visits, legal consultations, family conversations and interviews you have not been cleared to share.

## Choosing the right option

| Situation | Pick | Reason |
| --- | --- | --- |
| Dictating a WhatsApp message in Hindi | Phone keyboard voice typing or browser dictation | Fast and free |
| Transcribing a private medical consultation | Local Whisper | Audio never leaves your device |
| Building a Tamil or Bengali voice bot | Sarvam Saaras plus Bulbul | Indian accent accuracy, rupee billing |
| Translating speech between Indian languages for free | BHASHINI | Government platform, wide coverage |
| Captions for a public YouTube video | Any cloud option, then human review | Content is public anyway |

## Why Indian speech is hard for AI

- **Accents and dialects.** Hindi spoken in Bihar, Rajasthan and Hyderabad sounds very different.
- **Code-mixing.** "Kal meeting ko reschedule kar do, 3 baje" mixes two languages and a number in one breath.
- **Phone audio.** Many calls are compressed 8 kHz audio with traffic noise, far from studio quality.
- **Names and places.** Personal names, village names and brand names are rare in training data and often come out wrong.

That is why any transcript needs a human check before you rely on it.

## A checklist for every transcript

1. **Names.** Check each person and place name against the original.
2. **Numbers.** Amounts, dates, phone numbers and quantities are where errors cost the most.
3. **Negatives.** A missed "nahi" or "not" reverses the meaning.
4. **Script.** Decide whether you want native script or Roman transliteration, and set it before you start.
5. **Consent.** Record and transcribe other people only with their permission. Personal data in recordings falls under the DPDP Act duties of whoever processes it.

> [!WARNING]
> **Voice cloning and scams**
>
> Voice cloning now works with short samples. Scammers use cloned voices of family members to ask for urgent money over the phone. Agree on a family code word, and call back on a known number before sending money. See [Deepfakes in India](../../ai-media/deepfakes-labels-and-law/deepfakes-india-it-rules-2026.md).

## Try it on oriz.in

The oriz.in text tools offer browser dictation: [Browser Speech to Text](https://oriz.in/tools/audio/speech-to-text/)<!-- tool: text dictate -->. They try the browser's speech features first and fall back to a small on-device Whisper model when you choose it, with the download size shown before you tap. For translating the text afterwards, use [Indian-Language Translator](https://oriz.in/tools/ai/translate/)<!-- tool: text translate -->.

## Frequently asked questions

### Which AI is best for Hindi speech to text?

For private audio, run Whisper locally. For production apps with Indian accents and code-mixed speech, a dedicated Indian model such as Sarvam's Saaras is usually more accurate. For quick dictation, your phone keyboard's voice typing is enough.

### Does browser voice typing send my audio to a server?

It can. By default the Web Speech API lets the browser decide whether to process speech locally or remotely. Only when a site sets `processLocally` to `true`, and the browser supports it, is local processing required.

### Is BHASHINI voice translation free?

BHASHINI's public tools are offered free by the government. Developer access to its APIs follows the platform's own terms.

### How much does Sarvam speech to text cost?

Rs 0.49 a minute on the pay-as-you-go plan, billed per second and excluding GST, with Rs 100 of free credits for verified users on signup.

## Related

- [Indian AI models explained: Sarvam 105B and BharatGen Param 2](../sarvam-and-indian-models/sarvam-bharatgen-indian-ai-models.md)
- [Local speech to text with Whisper](../../local-ai/local-speech-to-text/whisper-local-speech-to-text.md)
- [AI translation and transliteration for Indian languages](../translation-and-transliteration/ai-translation-transliteration-indian-languages.md)
- [Using AI in Hindi](../hindi-ai/using-ai-in-hindi.md)
- Pillar: [AI assistants in India](../../assistants/comparisons/ai-assistants-india-guide.md)
