---
title: "Browser AI With WebGPU: What Runs in a Tab, Chrome's Built-in AI and Privacy"
description: "How AI models now run inside the browser with no server: Chrome's built-in AI APIs (Prompt, Summarizer, Translator, Writer), WebGPU, WebLLM and transformers.js, hardware needs, download sizes and when browser AI is the right choice."
slug: browser-ai-webgpu-guide
hub: ai
category: local-ai
subcategory: browser-ai-webgpu
tags: [browser-ai, webgpu, chrome-built-in-ai, gemini-nano, webllm, transformers-js, on-device-ai, privacy]
type: supporting
tldr: "Browsers can now run AI models locally. Chrome ships built-in AI APIs backed by Gemini Nano, including the Prompt, Summarizer, Translator, Language Detector, Writer, Rewriter and Proofreader APIs; Chrome's docs say the Prompt API reached stable for web pages in Chrome 148. Libraries such as WebLLM and transformers.js run open models on WebGPU or WebAssembly in any modern browser. The text stays on your device, but models are tens to thousands of megabytes, need a capable GPU or enough RAM, and are less capable than big cloud models. Use browser AI for private, small tasks: summarising, translating, background removal, OCR and alt-text drafts."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://developer.chrome.com/docs/ai/built-in-apis
  - https://developer.chrome.com/docs/ai/prompt-api
  - https://developer.chrome.com/docs/ai/get-started
  - https://developer.mozilla.org/en-US/docs/Web/API/WebGPU_API
  - https://www.w3.org/TR/webgpu/
  - https://github.com/mlc-ai/web-llm
  - https://huggingface.co/docs/transformers.js/index
  - https://github.com/naptha/tesseract.js
---

For most of the AI boom, using a model meant sending your text to a company's server. That is changing. Modern browsers can run AI models inside the page, on your own processor and graphics chip. The page downloads a model once, keeps it in the browser's cache, and from then on your text, photo or audio never leaves your device.

This post explains what can run in a browser tab today, how it works, what hardware it needs and when it is the right choice. It belongs to the [AI assistants in India](../../assistants/comparisons/ai-assistants-india-guide.md) pillar and the [local AI category](/blog/ai/local-ai/).

## Two ways AI runs in the browser

| | Built-in browser AI | Model shipped by the website |
| --- | --- | --- |
| Example | Chrome's built-in AI APIs with Gemini Nano | WebLLM, transformers.js, ONNX Runtime Web |
| Who downloads the model | The browser, once, shared by all sites | Each site, cached per site |
| Model choice | The browser's model | Any compatible open model |
| Works in | Supported Chrome versions and hardware | Most modern browsers with WebGPU or WebAssembly |
| Typical uses | Summarise, translate, detect language, rewrite, prompt | Chat with small LLMs, embeddings, background removal, speech, OCR |

## Chrome's built-in AI

Chrome includes a set of built-in AI APIs backed by **Gemini Nano**, a small Google model that runs on the device. Chrome's documentation lists:

- **Prompt API**: send free-form prompts, including images and audio on supported setups. Chrome's docs say it is available in Chrome 148 stable for web pages, and earlier for Chrome extensions.
- **Summarizer API**: summaries in several styles and lengths.
- **Translator API** and **Language Detector API**: translation between supported language pairs and language detection.
- **Writer**, **Rewriter** and **Proofreader** APIs: drafting and editing help.

Some APIs are stable and others are in origin trials or behind flags; the status table on Chrome's built-in APIs page is the source of truth. A page checks readiness first, for example with `LanguageModel.availability()` for the Prompt API, and the browser downloads the model when it is first needed.

### Hardware needs

Gemini Nano is not tiny. Google's Prompt API documentation lists requirements including about **22 GB of free disk space** on the profile drive, and either a **GPU with more than 4 GB of video memory** or **16 GB of RAM with at least four CPU cores**. Phones and many budget laptops do not qualify. A good page detects this and falls back to something else.

## Models shipped by the website: WebGPU and WebAssembly

**WebGPU** is a web standard that gives pages access to the graphics processor for general computing, not just drawing. It is what makes larger models practical in a tab. Where WebGPU is missing, **WebAssembly** runs models on the CPU, more slowly.

Two popular libraries:

- **WebLLM** (from the MLC project) runs quantized open LLMs, such as small Llama, Qwen, Phi or Gemma variants, in the browser with WebGPU and offers an OpenAI-style chat API in JavaScript.
- **transformers.js** (from Hugging Face) runs many model types in the browser: text classification, embeddings, translation, speech recognition (Whisper), image segmentation (background removal), image captioning and more, using WebGPU or WebAssembly.

Other useful in-browser tools are not LLMs at all: **Tesseract.js** for OCR is a long-standing example.

```mermaid
flowchart LR
  U[You tap Run on a page] --> C{Model cached?}
  C -- no --> D[Show size, ask to download, suggest Wi-Fi]
  D --> M[Model saved in browser cache]
  C -- yes --> M
  M --> G{WebGPU available?}
  G -- yes --> W[Run on GPU: fast]
  G -- no --> A[Run on CPU with WebAssembly: slower]
  W --> R[Result shown; input never left the device]
  A --> R
```

## What runs well today

| Task | Typical approach | Download size (order of magnitude) | Quality |
| --- | --- | --- | --- |
| OCR of printed text | Tesseract.js | A few MB per language | Good for clean scans |
| Background removal | Small segmentation model (MODNet class) | Tens of MB | Good for portraits |
| Language detection | Built-in API or a tiny model | Small | Very good |
| Translation | Chrome Translator API where supported | Managed by the browser | Good for supported pairs |
| Speech to text | Whisper tiny or base via transformers.js | Tens to a few hundred MB | Fair to good |
| Embeddings for search | Small sentence-embedding models | Tens of MB | Good |
| Chat and rewriting | Gemini Nano, or a 0.5B to 3B LLM via WebLLM | Hundreds of MB to a few GB | Usable for short tasks; weaker than cloud |

The rule of thumb: **classification, extraction and short transforms work well; open-ended reasoning and long writing are better in the cloud.**

## Costs you do not see

Browser AI is free of API charges, but not free.

- **Data.** A 1 GB model on a mobile data pack is a real cost. Good pages show the size and suggest Wi-Fi for anything above about 50 MB. The oriz.in tools follow that rule and never download a model on 2G or Data Saver without a tap.
- **Battery and heat.** Running a model on a laptop GPU uses power quickly.
- **Disk.** Cached models take space; browsers may evict them when space runs low.
- **First-run wait.** The first use includes the download and a warm-up.

## Privacy: what "on-device" does and does not mean

- **Your input stays local** when the whole pipeline runs in the page. You can check by watching the browser's network tab while you run the task: after the model download, there should be no requests carrying your text.
- **The website still sees what it normally sees**, such as page visits, unless it is careful about analytics.
- **Model downloads come from a server**, usually a CDN such as Hugging Face's. That server sees that your browser downloaded a model, not what you did with it.

For personal documents, such as a resume, an invoice or a medical report, on-device processing is the safest default. That is why the oriz.in tools keep personal-data features local unless you opt in to a cloud provider.

## When to choose browser AI

Choose it when:

- the data is private;
- the task is small and well defined;
- you want it to work offline after the first load;
- you do not want users to need an account or an API key.

Choose a cloud model when:

- you need strong reasoning, long writing or code across many files;
- your users are mostly on phones or low-end laptops;
- you need consistent results across all devices.

Many good tools do both: try on-device first, then offer a cloud option with a clear notice. Try [Text Summariser](https://oriz.in/tools/ai/summarize/)<!-- tool: text summarize -->, [Free Background Remover](https://oriz.in/tools/images/remove-background/)<!-- tool: images bg-remove --> or [Image OCR (Text Extractor)](https://oriz.in/images/ocr/)<!-- tool: images ocr -->.

## Frequently asked questions

### Does browser AI work on my phone?

Some of it. OCR, language detection and small models work on many recent phones. Chrome's built-in Gemini Nano APIs have desktop hardware requirements. Large LLMs are usually too heavy for phones in a browser.

### Is WebGPU available in all browsers?

Support has spread across Chrome, Edge and other Chromium browsers and is arriving in others. Check current support on MDN or caniuse before you rely on it, and always provide a fallback.

### Is a browser model as good as ChatGPT?

No. Browser models are much smaller. They are good for specific tasks, not for open-ended expert answers.

### Can a website secretly run AI on my computer?

A page can use your GPU for computing, as it can for games. Responsible sites ask before downloading large models and show what they are doing. You can see downloads in the browser's developer tools.

## Related

- Pillar: [AI assistants in India: the complete guide](../../assistants/comparisons/ai-assistants-india-guide.md)
- [Run an LLM locally on a 16 GB laptop](../hardware-ram-gpu-and-quantization/run-llm-locally-16gb-laptop.md)
- [Local speech to text with Whisper](../local-speech-to-text/whisper-local-speech-to-text.md)
- [Remove a background with AI for free](../../ai-media/background-removal-and-upscaling/remove-background-ai-free.md)
- [Free AI tools you can use without logging in](../../assistants/free-and-no-login-ai/free-ai-tools-no-login.md)
