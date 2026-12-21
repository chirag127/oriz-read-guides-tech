---
title: "AI Alt Text That Actually Helps: A Practical Guide"
description: "How to use AI to draft alt text and captions that serve screen reader users, what WCAG 2.2 requires, worked examples for Indian websites and shops, and how to check every AI draft."
slug: ai-alt-text-guide
hub: ai
category: ai-media
subcategory: alt-text-and-accessible-media
tags: [alt-text, accessibility, wcag, screen-readers, captions, vision-models, rpwd-act]
type: supporting
tldr: "Alt text tells screen reader users what an image means in its context, not just what it shows. WCAG 2.2 success criterion 1.1.1 needs a text alternative for meaningful images and an empty alt for decorative ones. AI vision models draft alt text quickly, but they describe the obvious object and miss the point. Give the model the page context and the purpose of the image, ask for one sentence under about 125 characters, and check every draft for invented details, names and text in the image. Never let AI write alt text for charts without the real numbers."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html
  - https://www.w3.org/WAI/tutorials/images/decision-tree/
  - https://www.w3.org/WAI/tutorials/images/complex/
  - https://www.indiacode.nic.in/handle/123456789/2155
  - https://guidelines.india.gov.in/
  - https://developer.chrome.com/docs/ai/prompt-api
---

Alt text is the short description a screen reader speaks when it reaches an image. For a blind or low-vision reader, it is the image. When it is missing, they hear "image" or a file name such as "IMG_2034.jpg". When it is wrong, they get a false picture of the page.

AI vision models can now look at an image and write a description in a second. That is a real gain for accessibility, because many sites have thousands of images with no alt text at all. But an AI description is not the same as good alt text. This guide shows how to close the gap. It belongs to the pillar guide [AI images, video and voice](../image-generation/ai-images-video-voice-guide.md).

## What the rules say

The Web Content Accessibility Guidelines are the global standard for accessible web content. WCAG 2.2 success criterion 1.1.1, "Non-text Content", requires a text alternative that serves the same purpose as the image. Decorative images that add nothing should be hidden from screen readers, usually with an empty `alt=""`.

In India, the Rights of Persons with Disabilities Act, 2016 requires accessibility in information and communication technology, and the Guidelines for Indian Government Websites ask government sites to follow WCAG. Private sites are not always legally bound in the same way, but accessible images also help search engines and people on slow connections where images fail to load.

## Purpose first, description second

The key idea: **alt text describes what the image means on this page.** The same photo can need different alt text in different places.

Take one photo: a woman standing at a shop counter holding a phone up to a QR code sticker.

| Page | Good alt text |
| --- | --- |
| A post about UPI payments | "A customer pays by scanning the shop's UPI QR code with her phone." |
| The shop's own "About us" page | "Our counter at the Saheed Nagar branch, with the UPI QR code for payments." |
| A post about phone camera quality | Describe the phone and the sharpness of the shot, since that is the point |

An AI model without context will write something like "A woman in a blue kurta holding a smartphone in a shop." That is accurate but misses the point of each page.

## The W3C decision path, simplified

```mermaid
flowchart TB
  A[Is the image decorative only?] -- yes --> B[Empty alt, alt equals empty string]
  A -- no --> C{Is it a link or button?}
  C -- yes --> D[Describe the action, such as Download the invoice]
  C -- no --> E{Does it contain text?}
  E -- yes --> F[Include the text, unless the same text is next to it]
  E -- no --> G{Is it a chart or diagram?}
  G -- yes --> H[Short alt plus the data in text or a table nearby]
  G -- no --> I[One sentence about what it shows and why it is here]
```

This follows the W3C images tutorial decision tree.

## A prompt that produces usable drafts

Give the model the same information a human writer would need.

```text
You are writing alt text for a screen reader user.
Page topic: how to pay electricity bills with UPI in Odisha.
Where the image appears: step 3, after "Scan the QR code on your bill".
Write one sentence, under 125 characters, describing what this image
shows that matters for this step. Do not start with "Image of".
If there is readable text in the image that matters, include it exactly.
If you are unsure about any detail, say "unclear" instead of guessing.
```

The 125-character figure is a common style guideline, not a WCAG rule. Some screen readers read long alt text without letting the user pause, so short is kinder. Put longer explanations in the page text.

## Checking an AI draft

Run every draft through four checks.

1. **Invented details.** Vision models sometimes add objects, colours or actions that are not there. Compare the draft with the image.
2. **Names and identity.** A model may guess who a person is, their religion, caste, age or disability from appearance. Remove any such guess. Name a person only if you know who it is and the page needs it.
3. **Text in the image.** Models misread text, especially in Indian scripts. If the image shows "₹499 only" or a Hindi sign, type it yourself.
4. **Redundancy.** If the caption or the next sentence already says the same thing, keep the alt text short or empty to avoid reading it twice.

## Charts, maps and infographics

Charts are the riskiest case. An AI model can read a bar chart and give you numbers that look right but are not. For any chart:

- Write a short alt text with the main message: "Bar chart: Claude Pro costs the most of the four main plans."
- Put the exact data in a table or list next to the chart. On this site, charts are built from data, so the numbers already exist in text.
- Never publish AI-read numbers from an image without checking them against the source data.

## Captions and transcripts for video and audio

The same rules apply to time-based media. WCAG asks for captions for prerecorded video with sound and a transcript for audio-only content.

- Generate a first draft of captions with speech-to-text, such as Whisper. See [Local speech to text with Whisper](../../local-ai/local-speech-to-text/whisper-local-speech-to-text.md).
- Fix names, numbers and Indian-language words. Transcription models often mishear place names and code-mixed speech.
- Add sound cues where they matter, such as "[phone rings]".

## Running alt text on your own device

Some browsers now include on-device models. Chrome's built-in Prompt API can take images as input on supported hardware, so a site can draft alt text without uploading the image. Where that is not available, small open vision models can run in a browser tab after a download, or you can use your own API key with a cloud model.

The oriz.in image tool follows that order: [AI Alt Text Generator](https://oriz.in/images/alt-text/)<!-- tool: images alt-text -->. It puts the draft into an editable field, because a person should always have the last word.

## Worked examples

| Image | Weak AI draft | Better alt text |
| --- | --- | --- |
| Screenshot of a GST portal login page with the captcha highlighted | "A website login screen." | "GST portal login page with the captcha box highlighted in red." |
| Photo of a steel tiffin with rice, dal and sabzi for a recipe post | "A metal container with food." | "Three-tier steel tiffin packed with rice, dal and bhindi sabzi." |
| Decorative leaf pattern at the top of a blog post | "Green leaves pattern." | Empty alt, because it is decorative |
| A button with a download icon | "Arrow pointing down." | "Download the PDF invoice" |
| Product photo of a red cotton saree on a white background | "A red cloth." | "Red cotton saree with a gold zari border, shown folded." |

## Common mistakes

- Starting with "Image of" or "Picture of". Screen readers already say it is an image.
- Stuffing keywords for search. It makes the page worse for screen reader users, and search engines treat it as spam.
- Copying the file name.
- Leaving alt text off logos that are links. The alt should name the destination, such as "oriz.in home".
- Describing a complex diagram in alt text alone. Use the page text or a table.

## Frequently asked questions

### Can I let AI write all my alt text automatically?

You can let it write drafts automatically. Publish them only after a person checks them, at least for important images such as products, charts and instructions. Automatic alt text with errors can be worse than none, because the reader trusts it.

### How long should alt text be?

Usually one sentence. Many style guides suggest about 125 characters. If an image needs more, put the detail in the surrounding text.

### Does alt text help SEO?

It helps search engines understand images, and image search uses it. Write it for people first. Honest, specific alt text also works best for search.

### What about images on social media?

Instagram, X, Facebook and LinkedIn all let you add alt text to images. Look for "alt text" or "accessibility" in the post settings.

## Related

- Pillar: [AI images, video and voice: the complete guide for India](../image-generation/ai-images-video-voice-guide.md)
- [Remove a background with AI for free](../background-removal-and-upscaling/remove-background-ai-free.md)
- [Browser AI with WebGPU](../../local-ai/browser-ai-webgpu/browser-ai-webgpu-guide.md)
