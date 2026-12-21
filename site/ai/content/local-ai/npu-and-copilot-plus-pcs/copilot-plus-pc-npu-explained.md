---
title: "Copilot+ PCs and NPUs Explained: Do You Need an AI Laptop in India?"
description: "What an NPU is, Microsoft's Copilot+ PC requirements (40+ TOPS, 16 GB RAM, 256 GB storage), which Windows features need one, how it differs from running Ollama on a GPU, and whether an Indian buyer should pay extra for an AI PC."
slug: copilot-plus-pc-npu-explained
hub: ai
category: local-ai
subcategory: npu-and-copilot-plus-pcs
tags: [npu, copilot-plus-pc, windows-11, recall, local-ai, laptops, tops]
type: supporting
tldr: "An NPU is a low-power chip block for AI tasks. Microsoft's Copilot+ PC label requires an NPU capable of 40+ TOPS, 16 GB of DDR5 or LPDDR5 memory and 256 GB of SSD or UFS storage. It unlocks Windows features such as Recall (preview, which needs Windows Hello Enhanced Sign-in Security), Click to Do and Live Captions translation into English from 40+ languages. An NPU does not make ChatGPT faster and helps only a little with Ollama-style local models, which mostly use the CPU, GPU and memory bandwidth. Pay extra only if you want those Windows features or better battery life; 16 GB of fast RAM matters more."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://www.microsoft.com/en-us/windows/windows-11-specifications
  - https://www.microsoft.com/en-us/windows/learning-center/copilot-plus-pcs-windows-pcs-differences
  - https://www.microsoft.com/en-us/windows/business/devices/copilot-plus-pcs
  - https://github.com/ollama/ollama
---

Walk into any electronics shop in India and every new laptop has an "AI" sticker. Sales staff talk about NPUs, TOPS and Copilot+. Prices for these "AI PCs" often sit Rs 10,000 to Rs 30,000 above similar older models. So is it worth it?

This post explains what the label really means, what it unlocks and when it is worth paying for. It belongs to the local AI category; the hands-on guide for running models yourself is [Run an LLM locally on a 16 GB laptop](../hardware-ram-gpu-and-quantization/run-llm-locally-16gb-laptop.md).

## What an NPU is

A laptop chip now has three kinds of processor inside it:

| Part | Good at | Power use |
| --- | --- | --- |
| CPU | General work, one task after another | Medium |
| GPU | Graphics and large parallel maths, including AI | High |
| NPU (neural processing unit) | Small, steady AI tasks such as blurring a webcam background or live captions | Low |

The NPU's selling point is **efficiency**. It can run an AI feature for hours, such as noise removal on a video call, while using far less battery than the GPU would.

### What TOPS means

**TOPS** stands for trillions of operations per second. It is a rough measure of how much AI maths the NPU can do, usually at low precision. More TOPS means the chip can run bigger or faster on-device AI features. It is not a measure of overall laptop speed, and TOPS numbers from different makers are not always measured the same way.

## Microsoft's Copilot+ PC requirements

Microsoft's Windows 11 specifications page, checked on 11 December 2026, lists these minimums for a Copilot+ PC, on top of the normal Windows 11 requirements:

| Part | Minimum for Copilot+ |
| --- | --- |
| Processor | A compatible processor or system on a chip with an NPU capable of **40+ TOPS** |
| Memory | **16 GB** DDR5 or LPDDR5 |
| Storage | **256 GB** SSD or UFS |

Any laptop sold as a Copilot+ PC meets all three. The RAM and storage rules matter as much as the NPU: they guarantee the machine is not a cut-down budget model.

## What a Copilot+ PC unlocks

Microsoft lists several Windows features that need Copilot+ hardware:

- **Recall (preview).** Takes regular snapshots of your screen so you can search for something you saw earlier, such as "the blue chart in last week's slides". Microsoft says it requires **Windows Hello Enhanced Sign-in Security**.
- **Click to Do.** Select text or an image on screen and get quick actions such as summarise, rewrite or remove background. Microsoft notes that available actions vary by device, region, language and character set.
- **Live Captions with translation.** Translates video and audio subtitles into English from **40+ languages**, on the device.
- Other on-device features such as better webcam effects and image tools in built-in apps.

These run on your own machine, which is good for privacy and works offline.

### A privacy note on Recall

Recall stores screenshots of what you do. That can include bank pages, private chats and medical portals. Microsoft requires enhanced sign-in security for it, but you should still decide deliberately whether to turn it on, and review which apps and sites it excludes. On a shared family laptop, think twice.

## What an NPU does not do

This is where shop talk and reality part ways.

1. **It does not make ChatGPT, Gemini or Claude faster.** Those run on the company's servers. Your laptop only shows the answer.
2. **It helps only a little with popular local model runners.** Tools such as Ollama and LM Studio mostly use the CPU, the GPU and, above all, memory bandwidth. NPU support in these tools is limited and varies by chip. [LIKELY; check each tool's release notes for your chip]
3. **It does not replace RAM.** A local model must fit in memory. A 16 GB laptop runs small and medium models; an 8 GB laptop struggles whatever its NPU.

For local chat models, the order of importance is roughly: **RAM size, then memory bandwidth, then GPU, then NPU**. The reasons are explained in [Run an LLM locally on a 16 GB laptop](../hardware-ram-gpu-and-quantization/run-llm-locally-16gb-laptop.md).

## Should an Indian buyer pay extra?

| Your use | Need Copilot+? | What matters more |
| --- | --- | --- |
| Office work, browsing, ChatGPT in a browser | No | 16 GB RAM, good screen, battery |
| Video calls all day | Helpful | NPU saves battery for camera and noise effects |
| Running local LLMs with Ollama | Not required | 16 GB or more RAM, fast memory, a good GPU |
| Students on a budget | Usually no | RAM and SSD over the AI sticker |
| You want Recall, Click to Do or Live Captions translation | Yes | These need Copilot+ hardware |
| Long battery life on the go | Often yes | Efficient chips in this class also tend to have strong battery life |

### A sensible buying rule

- Never buy a laptop with less than 16 GB of RAM in 2026 if you want to use AI locally. The Copilot+ rule already enforces this.
- If two laptops cost about the same and one is Copilot+, take it: you get the RAM floor and the features for free.
- If the Copilot+ model costs much more, ask whether you will actually use Recall or Live Captions translation. If not, spend the money on more RAM or a better screen.
- Check that the apps you rely on run well on the chip, especially on Arm-based laptops, where some older Windows software and drivers may run through emulation or not at all. [LIKELY; check your specific apps]

> [!NOTE]
> **Warranty and service in India**
>
> AI features do not change the basics. Check the warranty, service centres in your city and battery replacement cost before you choose a brand. See the tech hub for laptop buying guides.

## Using on-device AI without a Copilot+ PC

You do not need an AI PC to try on-device AI.

- Modern Chrome includes built-in AI APIs that run small models on your device, given enough RAM or a GPU. See [Browser AI with WebGPU](../browser-ai-webgpu/browser-ai-webgpu-guide.md).
- Ollama runs on most 16 GB laptops, with or without an NPU. See [Ollama vs LM Studio vs llama.cpp](../ollama-lm-studio-llama-cpp/ollama-vs-lm-studio-vs-llama-cpp.md).
- The oriz.in tools can run small models in your browser after one tap: [Text Summariser](https://oriz.in/tools/ai/summarize/)<!-- tool: text summarize --> or [Free Background Remover](https://oriz.in/tools/images/remove-background/)<!-- tool: images bg-remove -->. They show the download size first.

## Frequently asked questions

### What are the Copilot+ PC requirements?

Microsoft lists an NPU capable of 40+ TOPS, 16 GB of DDR5 or LPDDR5 memory and 256 GB of SSD or UFS storage, on top of the standard Windows 11 requirements.

### Does an NPU make Ollama faster?

Usually not by much. Local model runners rely mostly on RAM, memory bandwidth and the GPU. NPU support depends on the tool and the chip.

### Is Recall safe?

It stores screenshots on your device and needs Windows Hello Enhanced Sign-in Security. It can capture sensitive pages, so turn it on only if you want it and review its exclusions.

### Is an AI laptop worth it for students?

Only if the price difference is small. A student is better served by 16 GB of RAM, a fast SSD and good battery life, which many non-Copilot+ laptops also offer.

## Related

- [Run an LLM locally on a 16 GB laptop](../hardware-ram-gpu-and-quantization/run-llm-locally-16gb-laptop.md)
- [Ollama vs LM Studio vs llama.cpp](../ollama-lm-studio-llama-cpp/ollama-vs-lm-studio-vs-llama-cpp.md)
- [Browser AI with WebGPU: what runs in a tab](../browser-ai-webgpu/browser-ai-webgpu-guide.md)
- [Local OCR in the browser](../local-ocr-and-vision/local-ocr-browser-tesseract.md)
- Pillar: [AI assistants in India](../../assistants/comparisons/ai-assistants-india-guide.md)
