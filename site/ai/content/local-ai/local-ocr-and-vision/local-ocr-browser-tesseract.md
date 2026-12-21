---
title: "Local OCR: Read Text From Photos and Scans Without Uploading Them"
description: "How to turn photos, scans and screenshots into text on your own device in December 2026: Tesseract.js in the browser, Hindi and other Indian scripts, when to use a vision model instead, and a checklist for documents such as Aadhaar, bills and certificates."
slug: local-ocr-browser-tesseract
hub: ai
category: local-ai
subcategory: local-ocr-and-vision
tags: [ocr, tesseract, tesseract-js, hindi-ocr, privacy, local-ai, documents]
type: supporting
tldr: "OCR turns a picture of text into text you can copy. For private documents, run it on your own device. Tesseract.js, an Apache-2.0 JavaScript port of the Tesseract engine, reads more than 100 languages and runs in the browser or in Node.js, downloading language data on first use. It works best on clean, printed, straight text and struggles with handwriting, curved pages and complex tables. Indian scripts such as Devanagari, Bengali, Tamil and Telugu have Tesseract language data, but accuracy varies, so check every number. For messy photos, a vision model or a specialised Indian document model may do better, but usually means uploading the image."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://github.com/naptha/tesseract.js
  - https://github.com/tesseract-ocr/tessdata
  - https://tesseract-ocr.github.io/tessdoc/
  - https://docs.sarvam.ai/api/getting-started/models
  - https://developer.chrome.com/docs/ai/built-in-apis
---

You have a photo of a printed notice, a scanned fee receipt or a screenshot of a table, and you need the text. Most people upload it to a free website or send it to a chat assistant. For a restaurant menu that is fine. For a bank statement, an Aadhaar card, a medical report or a property paper, it is a needless risk.

OCR (optical character recognition) can run entirely on your own device. This post explains how, what works well and where it fails. It belongs to the local AI category, alongside [Browser AI with WebGPU](../browser-ai-webgpu/browser-ai-webgpu-guide.md).

## How OCR works, briefly

1. **Clean the image.** Straighten it, raise contrast, convert to black and white.
2. **Find text regions.** Separate lines and words from pictures and borders.
3. **Recognise characters.** A trained model reads each line and outputs text.
4. **Return text with positions.** Good engines also give a confidence score for each word.

Classic engines like Tesseract do this with a model trained for each language or script. Newer **vision language models** read the whole image at once and can also explain it, at a higher compute cost.

## Tesseract.js: OCR in your browser

**Tesseract.js** is a JavaScript version of the open-source Tesseract engine. From its project page, checked on 11 December 2026:

| Fact | Tesseract.js |
| --- | --- |
| Languages | "More than 100 languages" |
| Licence | Apache-2.0 |
| Where it runs | In the browser (script tag, ESM or bundler) and in Node.js |
| Node version | Version 7 needs Node.js 16 or newer |
| PDFs | Not supported directly; convert pages to images first |

Language data files download the first time you use a language and are then cached, so the first run is slower than later ones. The project notes that version 5 made the default files much smaller and cut first-run time by about half, and version 6 fixed a memory leak and reduced memory use further.

For several images, the project recommends creating one worker, calling `recognize` for each image, and calling `terminate()` once at the end, rather than starting a new worker each time.

```js
import { createWorker } from 'tesseract.js';

const worker = await createWorker('eng+hin');
const { data } = await worker.recognize(imageFile);
console.log(data.text);
await worker.terminate();
```

Everything here runs on your device. The image is not uploaded anywhere; only the language data is downloaded.

## Indian scripts

Tesseract's official language data includes files for many Indian languages and scripts, such as Hindi (`hin`), Bengali (`ben`), Tamil (`tam`) and Telugu (`tel`), as well as script-level models for Devanagari and others. [LIKELY; see the tessdata repository for the full list]

What to expect in practice:

- **Clean printed Hindi** such as a newspaper or a typed letter: usually readable, with some errors in conjuncts and matras.
- **Mixed Hindi and English** such as a government form: load both languages (`eng+hin`) so each part is read correctly.
- **Smaller fonts, stamps and low-quality photocopies:** many more errors.
- **Handwriting:** poor in any script. Do not rely on Tesseract for handwritten notes.

No source gives a reliable accuracy ranking of English against Indian scripts for Tesseract, so test your own documents and check every number.

## When to use a vision model or a document AI instead

| Your image | Better tool | Trade-off |
| --- | --- | --- |
| Clean printed page, any common language | Tesseract.js on device | Free and private |
| Phone photo at an angle with shadows | Clean it first, then Tesseract; or a vision model | Vision models are more forgiving but heavier |
| Complex tables, bank statements, invoices | A document AI model | Usually cloud; better layout and table handling |
| Scanned documents in many Indian languages | An Indian document model such as Sarvam Vision (23 languages in its docs) | Cloud upload, priced per page |
| Handwriting | A strong vision model, then careful checking | Cloud, and still error-prone |

Some browsers now include on-device AI that can describe images, and small vision models can run in a tab on capable hardware. These are improving fast but need more memory than Tesseract.

## A checklist for important documents

Use this for Aadhaar, PAN, certificates, bills and bank papers.

1. **Process locally.** Use an on-device tool. Do not upload identity documents to random OCR websites.
2. **Crop to what you need.** If you only need an address, crop out the photo and the ID number.
3. **Check every number.** OCR often confuses 0 and O, 1 and l, 5 and S, 8 and B. In Indian scripts it can drop or swap matras.
4. **Check names letter by letter.** Names are where small errors cause the biggest problems in forms.
5. **Keep the original.** Never discard the image after OCR; the text is a helper, not the record.
6. **Mask before sharing.** If you must share text with a cloud assistant, replace ID numbers with placeholders first.

> [!WARNING]
> **Identity documents**
>
> Treat Aadhaar, PAN and passport scans as sensitive. If an organisation needs your Aadhaar, prefer the masked Aadhaar that shows only the last four digits, and share it only through official channels.

## Getting better results

- **Light:** photograph in daylight or under a bright, even lamp. Avoid flash glare.
- **Angle:** hold the phone parallel to the page. Use your camera app's document mode if it has one.
- **Resolution:** text should be sharp when you zoom in. Very small text needs a closer photo.
- **Contrast:** convert to black and white before OCR if the paper is yellow or the ink is faint.
- **Languages:** load only the languages actually on the page. Extra languages slow it down and can add errors.

## Try it on oriz.in

The oriz.in image tools run OCR in your browser with Tesseract.js: [Image OCR (Text Extractor)](https://oriz.in/images/ocr/)<!-- tool: images ocr -->. The image stays on your device. For text already inside a PDF, use [Extract Text from PDF](https://oriz.in/tools/files/pdf-to-text/)<!-- tool: documents pdf-text -->, which extracts it without OCR and is more accurate when the PDF has a text layer.

## OCR inside AI workflows

OCR is often the first step of a bigger task: summarise a scanned circular, translate a printed notice, or answer questions about a stack of receipts. A private pipeline looks like this:

```mermaid
flowchart LR
  I[Photo or scan] --> O[On-device OCR]
  O --> C[You check names and numbers]
  C --> A[Summarise or translate, on device or masked cloud]
```

If extraction is wrong, every later step is wrong too. That is why checking sits in the middle, not at the end. For document question answering on your own files, see [RAG explained](../../automation/chat-with-your-docs-rag/rag-retrieval-augmented-generation-guide.md).

## Frequently asked questions

### Can I do OCR without uploading my document?

Yes. Tesseract.js runs in the browser, so the image stays on your device. Only the language data downloads on first use.

### Does Tesseract read Hindi?

Tesseract has Hindi language data, and Tesseract.js can load it. It works best on clean printed Hindi and is weak on handwriting and poor scans.

### Can Tesseract.js read PDFs?

Not directly. Convert each PDF page to an image first, or, if the PDF already contains text, extract the text without OCR.

### Why does OCR get numbers wrong?

Similar-looking characters such as 0 and O or 1 and l confuse the model, especially in low-quality images. Always check numbers against the original.

## Related

- [Browser AI with WebGPU: what runs in a tab](../browser-ai-webgpu/browser-ai-webgpu-guide.md)
- [Copilot+ PCs and NPUs explained](../npu-and-copilot-plus-pcs/copilot-plus-pc-npu-explained.md)
- [Indian AI models explained](../../indian-language-ai/sarvam-and-indian-models/sarvam-bharatgen-indian-ai-models.md)
- [AI alt text that actually helps](../../ai-media/alt-text-and-accessible-media/ai-alt-text-guide.md)
- Pillar: [AI assistants in India](../../assistants/comparisons/ai-assistants-india-guide.md)
