---
title: "AI Images, Video and Voice: The Complete Guide for India"
description: "How AI image, photo, video and voice tools work, which free and paid options exist in India, how to write prompts that work, how to edit photos safely, how to make media accessible, and what the 2026 IT Rules mean for AI-made content."
slug: ai-images-video-voice-guide
hub: ai
category: ai-media
subcategory: image-generation
tags: [ai-images, image-generation, ai-video, text-to-speech, background-removal, alt-text, deepfakes, c2pa, synthid, it-rules-2026]
type: pillar
tldr: "AI media tools now make images, short videos and natural voices from a text prompt. For most people in India the free tiers of Gemini, ChatGPT and keyless tools such as Pollinations are enough to start. Good results come from describing subject, setting, style, light and framing, then editing in small steps. Photo editing such as background removal can run fully on your device. Every AI image you publish needs honest labelling: India's IT Rules amendment of February 2026 requires platforms to label synthetically generated content, and big providers now add C2PA Content Credentials and SynthID watermarks. Never make or share a realistic fake of a real person without consent."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://help.openai.com/en/articles/8912793-provenance-signals-in-openai-generated-content
  - https://developers.openai.com/api/docs/guides/content-provenance
  - https://blog.google/innovation-and-ai/products/identifying-ai-generated-media-online/
  - https://c2pa.org/
  - https://deepmind.google/science/synthid/
  - https://www.meity.gov.in/static/uploads/2026/02/49d4c4b42fc2d3dce00e0fdcf7ed1389.pdf
  - https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html
  - https://www.copyright.gov/ai/
  - https://copyright.gov.in/
  - https://github.com/xinntao/Real-ESRGAN
  - https://github.com/ZHKKKe/MODNet
  - https://github.com/rhasspy/piper
  - https://docs.sarvam.ai/api/api-guides-tutorials/models/bulbul
  - https://pollinations.ai/
  - https://trends.withgoogle.com/year-in-search/2025/in/
---

In 2025 two of the most searched AI trends in India were not chatbots at all. Google's Year in Search for India listed "Gemini AI Photo" and "ChatGPT Ghibli Art" among its trending topics. Millions of people turned selfies into saree portraits, 1990s Bollywood posters and hand-drawn cartoons. AI media went from a lab demo to a WhatsApp forward in a few months.

That speed brought real questions. Which tool makes the best image for free? Why do hands and Hindi text still come out wrong? Is it safe to upload a family photo? Who owns the result? What does India's new deepfake rule mean for a small creator or a shop owner?

This guide answers those questions in one place. It covers images, photo editing, background removal, video, voice, accessibility, provenance and the law, with India first and global comparisons where the rules differ. Each section links to a deeper post.

> [!NOTE]
> **How this guide is kept honest**
>
> Tools in this field change every month. Features and limits here were checked on the date in the "last checked" line. No company paid for a mention and there are no affiliate links. Where a claim comes from news reports rather than the provider's own page, the text says so.

## 1. What AI media tools can do today

AI media tools fall into five groups. Each group has its own strengths and its own failure modes.

| Group | What it does | Typical tools | Where it fails |
| --- | --- | --- | --- |
| Image generation | Makes a new image from a text prompt, or from a prompt plus reference images | ChatGPT images, Gemini image models, Midjourney, Adobe Firefly, Ideogram, open models such as FLUX and Stable Diffusion, Pollinations | Text inside images in Indian scripts, exact counts, hands in complex poses, brand logos |
| Photo editing | Changes an existing photo: restyle, relight, remove objects, change clothes, extend the frame | Gemini, ChatGPT, Photoshop generative fill, Google Photos Magic Editor, Canva | Faces drift away from the real person after several edits; fine details get invented |
| Cut-out and upscale | Removes the background, sharpens, enlarges, restores old photos | On-device models such as MODNet and BiRefNet, rembg, Real-ESRGAN | Hair and transparent objects, very low-resolution sources |
| Video generation | Makes short clips from text or an image | Google Veo (through Gemini and Flow), OpenAI Sora, Runway, Kling | Long scenes, consistent characters across shots, physics, lip sync in Indian languages |
| Voice | Text to speech, voice cloning, dubbing, speech to text | ElevenLabs, Google and Microsoft voices, Sarvam Bulbul, open models such as Piper, Whisper for transcription | Rare names, mixed Hindi-English text, emotional range in smaller languages |

The rule from the [AI assistants guide](../../assistants/comparisons/ai-assistants-india-guide.md) applies here too: **delegate the work, not the responsibility.** An AI image on your shop's Instagram page is your claim about your product. A cloned voice in a video is your statement. You stay accountable for what you publish.

### Tasks that go well

- **Concept images and mood boards.** You want ten looks for a wedding card or a café menu. Quantity is the point and you pick the best one.
- **Product shots on a clean background.** A phone photo of a kurta on a bed becomes a white-background catalogue image in seconds.
- **Illustrations for posts and slides.** Icons, simple scenes, diagrams in a consistent style.
- **Restoring old family photos.** Removing scratches, sharpening faces, adding colour. Treat the colour as a guess, not history.
- **Voice-overs for explainers.** A clear narration in Hindi or English for a training video.
- **Accessibility.** A first draft of alt text for every image on a website, which a person then checks.

### Tasks that go badly

- **Anything that must be literally true.** An AI "photo" of an event that did not happen is a fake, whatever the caption says.
- **Text in Indian scripts inside the image.** Models have improved, but Devanagari matras, Tamil ligatures and Odia conjuncts still break often. Add the text afterwards in a design tool.
- **Exact likeness after many edits.** Each edit drifts a little. After five rounds the face may no longer look like you.
- **Real people without consent.** Legally risky and often harmful. See section 8.

## 2. How image generation works in five minutes

You do not need the maths, but a rough picture explains why prompts work the way they do.

### Diffusion: from noise to picture

Most image models are **diffusion models**. During training, the model sees millions of images with captions. Each image is mixed with random noise, step by step, until nothing is left but static. The model learns to reverse one step: given a noisy image and a caption, predict a slightly cleaner image.

To make a new picture, the model starts from pure noise and removes noise again and again, guided by your prompt. After 20 to 50 steps, a picture appears. That is why a different random **seed** gives a different image from the same prompt.

```mermaid
flowchart LR
  P[Your prompt] --> E[Text encoder turns words into numbers]
  N[Random noise] --> D[Denoise step]
  E --> D
  D --> D2[Repeat 20 to 50 times]
  D2 --> I[Final image]
  I --> W[Provider adds C2PA metadata and watermark]
```

### Native image models inside chat assistants

Newer assistants, such as ChatGPT and Gemini, generate images with models built into the same system that reads your chat. This is why they follow long instructions better, keep a character consistent across edits and can read a reference photo you upload. They are often slower than a pure diffusion model, but they understand "move the lamp to the left and keep everything else the same".

### Why hands, text and counts fail

The model learns patterns, not rules. It has seen hands from thousands of angles, so it knows roughly what a hand looks like but not that it must have five fingers. It has seen far less Devanagari, Bengali or Tamil text in images than English text, so it draws shapes that look like letters. And it has no counter: "seven diyas" often gives six or nine.

The fix is to work with the model's nature. Ask for fewer objects. Add text later. Generate several options and pick the best.

## 3. Choosing an image tool in India

| Tool | Free use | Strengths | Watch out for |
| --- | --- | --- | --- |
| Gemini app | Yes, with daily limits; more on paid Google AI plans | Photo edits that keep the person recognisable, strong prompt following, works well on Android | Daily limits change; uploaded photos are processed on Google servers |
| ChatGPT | Yes, with limits on the free plan | Very good at following long prompts and text in English, edits in conversation | Slow at busy times; free limits are tight |
| Microsoft Designer and Copilot | Yes with a Microsoft account | Easy for cards, posters and social posts | Fewer controls |
| Adobe Firefly | Limited free credits | Trained on licensed and public domain content according to Adobe, which matters for commercial use | Credits run out fast |
| Midjourney | No free tier as of the check date | Distinctive artistic quality | Paid only; images are public by default on lower plans |
| Open models (FLUX, Stable Diffusion) on your own PC | Free, needs a GPU | Full control, no upload, no limits | Setup time; you need 8 GB or more of video memory for comfortable use |
| Pollinations | Free, no login | Quick drafts, simple API, used first by the oriz.in image tools | No privacy guarantees; avoid personal photos |

For prices of the paid assistant plans in rupees, see [AI subscription prices in India](../../pricing/plan-prices-india-vs-world/ai-subscription-prices-india.md).

> [!TIP]
> **Try it without an account**
>
> The oriz.in image tools run keyless image generation first, with a notice and a safety filter. Background removal, OCR and alt text drafts run on your own device where your browser supports it. Try [Free Background Remover](https://oriz.in/tools/images/remove-background/)<!-- tool: images bg-remove --> or [AI Alt Text Generator](https://oriz.in/images/alt-text/)<!-- tool: images alt-text -->.

## 4. Prompts that work for images

A good image prompt reads like a brief to a photographer or illustrator. Cover these six parts, in roughly this order.

1. **Subject.** Who or what, doing what. "A young woman reading a newspaper at a tea stall."
2. **Setting.** Where and when. "In a Kolkata lane, early morning, light rain."
3. **Style.** Photo, watercolour, flat vector, 3D render, pencil sketch, Madhubani-inspired pattern.
4. **Light.** Soft window light, golden hour, harsh noon sun, neon at night.
5. **Framing.** Close-up, wide shot, eye level, top-down, 50 mm lens look, square or 16:9.
6. **Exclusions and constraints.** "No text in the image." "Plain white background." "Leave space at the top for a headline."

### A worked example

Weak prompt:

```text
diwali image for my shop
```

Better prompt:

```text
Flat vector illustration for a sweet shop's Diwali post. A brass plate of
kaju katli and laddoos in the centre, five clay diyas around it, marigold
garland along the top edge. Warm orange and deep maroon palette. Square
format. Leave the bottom third empty for text. No text, no logos.
```

The second prompt fixes the style, the colour, the layout and the empty space. You add the shop name and offer in a design tool afterwards, so the Hindi or English text comes out right.

### Editing in small steps

When you edit a photo, change one thing per turn:

- "Change the background to a plain light grey studio wall. Keep the person, clothes and pose exactly the same."
- "Now make the light warmer, like late afternoon."
- "Remove the bottle on the table."

Big multi-part edits make the model redraw everything, and the face drifts. Small edits keep it stable. If the likeness slips, go back to the last good version rather than correcting the drift.

The [prompting category](/blog/ai/prompts/) has more patterns, including structured prompts for repeatable product shots.

## 5. Photo editing, background removal and upscaling

Some of the most useful AI media tasks are not generation at all. They are small, precise edits on photos you already have.

### Background removal

Background removal is a **segmentation** task. A model labels each pixel as subject or background, and for hair and fur it estimates partial transparency, which is called **matting**. Small open models do this well enough to run inside a browser tab:

- **MODNet** is a portrait matting model released under the Apache 2.0 licence. It is small and fast, and best for people.
- **BiRefNet** gives higher-quality edges on general objects, at a larger download.
- **rembg** is a popular open-source tool that wraps several such models for desktop and server use.

Running on your device means the photo never leaves it. That matters for ID photos, children's photos and product samples you have not launched yet. The step-by-step guide is [Remove a background with AI for free](../background-removal-and-upscaling/remove-background-ai-free.md).

### Upscaling and restoration

**Real-ESRGAN** is a widely used open-source upscaler (BSD-3 licence) that enlarges images by 2x or 4x and removes compression noise. Face restoration models can sharpen faces in old photos. Two cautions:

- Upscalers invent detail. A 4x enlargement of a blurry face shows a plausible face, not necessarily the real one. Do not use restored photos as evidence.
- Colourised old photos are guesses. A grandparent's black-and-white wedding photo can come back with the wrong saree colour.

### Exam and government photo sizes

A very Indian use case is resizing photos and signatures for exam and government portals, which often ask for an exact pixel size and a file under a small limit such as 20 KB to 50 KB. This is a deterministic task. Use a resize-and-compress tool, not a generative one, so the face is not altered. Some portals reject photos with edited faces.

## 6. Video generation

Video models are diffusion models that also learn how pixels move over time. In 2026 the leading tools make clips of several seconds to about a minute, with sound in some cases.

| Tool | Access | Good at | Limits |
| --- | --- | --- | --- |
| Google Veo, through Gemini and Flow | Limited free use; more on paid Google AI plans | Realistic motion, native audio in recent versions, filmmaking controls in Flow | Clip length, daily limits |
| OpenAI Sora | Through ChatGPT plans and the Sora app | Cinematic shots, remixing | Availability varies by country |
| Runway | Free trial credits | Editing tools around generation, camera controls | Credits run out fast |
| Kling and others | Free credits | Long-ish clips, motion | Terms and data handling differ; read them |

Google listed Flow, its AI filmmaking tool, in India's Year in Search 2025, which shows how quickly interest grew.

### What works

- **Short shots with one action.** "Slow push-in on a steaming cup of chai on a wooden table, morning light." One subject, one camera move.
- **Image to video.** Start from an image you like and ask the model to animate it. You control the look first, then the motion.
- **B-roll.** Background shots for an explainer, not the main message.

### What fails

- **Consistent characters across many shots.** Faces and clothes change between clips.
- **Text and logos in motion.**
- **Lip sync in Indian languages.** It is improving but often looks off.
- **Physics.** Liquids, crowds and hands in motion still break.

> [!WARNING]
> **Video of real people**
>
> A realistic video of a real person saying or doing something they did not say or do is a deepfake, even if you made it as a joke. Under India's 2026 IT Rules, platforms must label synthetic content and act on complaints within hours. See [Deepfakes in India](../deepfakes-labels-and-law/deepfakes-india-it-rules-2026.md).

## 7. Voice: text to speech, cloning and transcription

### Text to speech

Modern text-to-speech (TTS) voices sound natural in English and Hindi, and increasingly in other Indian languages.

- **Built into your device.** Android, iOS, Windows and the Edge browser's Read Aloud have free voices, including Hindi and several other Indian languages. These are the easiest way to listen to long articles.
- **Indian providers.** Sarvam's Bulbul model offers text to speech across Indian languages through an API.
- **Global providers.** ElevenLabs, Google Cloud and Microsoft Azure have large voice libraries and paid APIs.
- **Open source.** Piper is a fast, local TTS engine that runs even on a Raspberry Pi, with voices for several languages. Quality for Indian languages depends on the voice model available.

Tips for better Indian-language speech:

- Write numbers the way they should be read: "do hazaar paanch sau" or "two thousand five hundred", not "2,500", if the voice reads it wrongly.
- Spell rare names phonetically for the TTS input, and keep the correct spelling in your published text.
- For Hinglish, test both scripts. Some voices read Romanised Hindi better than Devanagari, and some the other way round.

### Voice cloning

Voice cloning makes a synthetic voice from a few seconds to a few minutes of someone's recordings. It has real uses: a teacher creating lessons in their own voice, a person who is losing their voice to illness. It is also the engine behind many phone scams in India, where a caller sounds like a relative asking for urgent money.

Rules for yourself:

- Clone only your own voice, or a voice whose owner gave clear, written consent.
- Label cloned audio as AI-generated when you publish it.
- Agree a family "safe word" for emergency calls. If a call asks for urgent money, hang up and call the person back on a number you already have.

### Speech to text

Transcription runs the other way. OpenAI's open-source Whisper models transcribe many languages, including Hindi, and run on an ordinary laptop. The guide [Local speech to text with Whisper](../../local-ai/local-speech-to-text/whisper-local-speech-to-text.md) shows how, and the oriz.in text tools offer browser dictation: [Browser Speech to Text](https://oriz.in/tools/audio/speech-to-text/)<!-- tool: text dictate -->.

## 8. Accessible media: alt text and captions

AI can make media more accessible, which is one of its best uses.

- **Alt text.** A short description of an image for people who use screen readers. The Web Content Accessibility Guidelines (WCAG 2.2, success criterion 1.1.1) require a text alternative for meaningful images, and an empty alt attribute for purely decorative ones.
- **Captions and transcripts.** Speech-to-text gives a first draft of captions for your videos. Correct names and numbers before you publish.
- **Audio versions.** TTS lets readers with low vision or reading difficulties listen to a post.

In India, the Rights of Persons with Disabilities Act, 2016 and the Guidelines for Indian Government Websites push public sites toward accessible content. Private sites benefit too: accessible images also help search engines understand your page.

AI drafts alt text quickly, but it often describes the wrong thing. It says "a man smiling" when the point of the photo is the new shop sign behind him. The full method, with examples, is in [AI alt text that actually helps](../alt-text-and-accessible-media/ai-alt-text-guide.md).

## 9. Provenance: labels, C2PA and SynthID

How do you tell an AI image from a real photo? Not by looking. Modern images are too good. The industry's answer is **provenance**: information attached to the file about how it was made.

### C2PA Content Credentials

The Coalition for Content Provenance and Authenticity (C2PA) publishes an open standard for signed metadata. A C2PA "manifest" records who made the file, with which tool, and what edits followed. It is cryptographically signed, so tampering can be detected. Some cameras, editing apps and social platforms can read and show it as "Content Credentials".

The weakness: metadata can be stripped. A screenshot, or many messaging apps that recompress images, can remove it.

### SynthID and other watermarks

Google DeepMind's SynthID embeds an invisible watermark in the pixels or audio itself. It is designed to survive common changes such as resizing and compression. Google uses SynthID across its generative media products.

OpenAI's help centre says images generated with ChatGPT or the OpenAI API include both C2PA Content Credentials and SynthID watermarks, and its API documentation describes provenance checks for images, audio and PDFs.

| Method | Where it lives | Survives screenshots? | Who can check |
| --- | --- | --- | --- |
| C2PA Content Credentials | Signed metadata in the file | Usually not | Anyone with a C2PA reader |
| SynthID watermark | Inside pixels or audio | Designed to, within limits | Tools from Google and partners |
| Visible label | On the image or in the post caption | Yes | Everyone |

No single method is enough. A good habit for creators is to keep the credentials in the file and also write "AI-generated image" in the caption.

## 10. The law in India, and how it compares

This is a short guide for creators and users. The full legal guide sits in the Government and law hub, so that one post owns the topic.

### The 2026 IT Rules amendment

The Ministry of Electronics and Information Technology (MeitY) notified the Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Amendment Rules, 2026 on 10 February 2026. They came into force on 20 February 2026. In short:

- They define **synthetically generated information**, meaning content made or altered by computer tools so that it looks real.
- Platforms must **label** such content prominently and, where technically possible, attach metadata or identifiers that are hard to remove.
- Platforms and AI tools must use reasonable technical measures to stop unlawful synthetic content, and large social media platforms must ask users to declare whether an upload is synthetic.
- **Takedown deadlines got much shorter.** Reports summarising the rules say unlawful content must come down within 3 hours of a court order or a government notice, and non-consensual intimate imagery within 2 hours.

MeitY published an FAQ with the rules. Read it before you run a platform or an AI tool for the public. The user-level guide is [Deepfakes in India: labels, the 2026 IT Rules and what to do](../deepfakes-labels-and-law/deepfakes-india-it-rules-2026.md).

### Copyright and personality rights

- **Who owns an AI image?** India's Copyright Act, 1957 was written for human authors. Whether a purely AI-generated image has an author in India is not settled. The US Copyright Office has said that material generated purely by AI, without enough human creative control, is not protected by copyright. Human edits and arrangement can be.
- **Training data cases.** Cases about whether AI companies may train on news and books are being heard in courts in India, the US and Europe. The outcome may change what tools can do.
- **Personality rights.** Indian courts, especially the Delhi High Court, have granted orders protecting celebrities' names, faces and voices from unauthorised commercial use, including AI fakes. Using a famous face or voice in an ad without permission is a fast way to a legal notice.

### India and the world

| | India | European Union | United States |
| --- | --- | --- | --- |
| Labelling AI content | IT Rules 2026: platforms must label synthetic content | AI Act transparency duties for deepfakes and AI-generated text on public interest matters | No single federal law; several state laws on election and intimate deepfakes |
| Takedowns | 3 hours for unlawful content after a lawful order; 2 hours for intimate imagery (as reported) | Digital Services Act notice-and-action rules | Federal TAKE IT DOWN Act for non-consensual intimate images |
| Copyright in AI output | Unsettled | Unsettled, human authorship generally needed | Purely AI-generated material not protected |

## 11. Privacy: what happens to your photos

When you upload a photo to a cloud AI tool, it goes to the provider's servers. In 2025 the Gemini photo trend led to police advisories in several states about fake "AI photo" apps and websites that collect selfies.

- Use the official app or website of the provider. Fake look-alike apps are common.
- Check the provider's training settings. Turn off model training where you can (see the table in the [assistants guide](../../assistants/comparisons/ai-assistants-india-guide.md)).
- Do not upload photos of ID cards, children's school uniforms with names, or anything showing your home address.
- Remove location data (EXIF) before you share images publicly. Many phones store GPS coordinates in each photo.
- For sensitive edits, prefer on-device tools.

## 12. A creator's checklist

- Pick one main tool for images. Use free tiers of others for comparison.
- Write prompts with subject, setting, style, light, framing and exclusions.
- Edit one thing at a time. Go back when the face drifts.
- Add text in a design tool, especially in Indian scripts.
- Keep C2PA metadata in the file and add "AI-generated" to the caption.
- Never make realistic images, video or voice of a real person without consent.
- Write alt text for every meaningful image; check AI drafts.
- Use on-device tools for private photos.
- Check the licence before you use an open model's output commercially.

## Frequently asked questions

### Which AI image tool is best and free in India?

For most people, the free tiers of Gemini and ChatGPT give the best mix of quality and ease. Gemini is especially good at editing photos of people while keeping them recognisable. For quick drafts with no login, keyless tools such as Pollinations work, but avoid personal photos there.

### Can AI write Hindi or Tamil text inside an image?

Sometimes, but not reliably. Matras, conjuncts and ligatures often break. Generate the image with empty space and add the text yourself in a design tool such as Canva or a free editor.

### Is it legal to use AI images for my business in India?

Generally yes, if you follow the tool's terms, do not copy protected characters or logos, and do not use real people's faces or voices without permission. Label AI images honestly where it matters to buyers, for example product photos.

### Do I own the copyright in an AI image?

It is unsettled in India. Your own creative edits and arrangement are more likely to be protected than the raw output. Read the tool's terms: most give you broad rights to use the output, but that is a contract, not copyright.

### How can I tell if an image is AI-made?

Check for Content Credentials with a C2PA reader, look for a visible label, and search for the image's origin with a reverse image search. Do not rely on spotting odd hands; good fakes do not have them.

### Is it safe to upload my photo to Gemini or ChatGPT?

It is reasonably safe in the official apps if you understand that the photo is processed on the provider's servers. Turn off training where possible, avoid ID documents and children's identifying details, and never use look-alike apps.

## Keep reading

- [Remove a background with AI for free, on your own device](../background-removal-and-upscaling/remove-background-ai-free.md)
- [AI alt text that actually helps: a practical guide](../alt-text-and-accessible-media/ai-alt-text-guide.md)
- [Deepfakes in India: labels, the 2026 IT Rules and what to do](../deepfakes-labels-and-law/deepfakes-india-it-rules-2026.md)
- [Local speech to text with Whisper](../../local-ai/local-speech-to-text/whisper-local-speech-to-text.md)
- [AI assistants in India: the complete guide](../../assistants/comparisons/ai-assistants-india-guide.md)
- [Free AI tools you can use without logging in](../../assistants/free-and-no-login-ai/free-ai-tools-no-login.md)
