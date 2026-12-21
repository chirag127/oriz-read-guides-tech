---
title: "Photo, signature and PDF size rules for government and exam forms in India"
description: "The photo, signature, thumb impression and document limits for UPSC, SSC, IBPS and SBI, NEET and other Indian forms, why uploads get rejected, and how to resize and compress files to an exact KB size on your own device."
slug: govt-exam-form-photo-signature-size
hub: tech
category: productivity-and-accessibility
subcategory: govt-form-files
tags: [photo-size, signature-size, kb, upsc, ssc, ibps, sbi, neet, image-compress, pdf-compress, exam-forms]
type: supporting
tldr: "Indian forms set strict limits in kilobytes and sometimes in pixels. As checked in December 2026: UPSC asks for a JPG photo of 20 to 200 KB and a signature of 20 to 100 KB; IBPS and SBI recruitment ask for a 200 x 230 pixel photo of 20 to 50 KB, a 140 x 60 pixel signature of 10 to 20 KB, a thumb impression of 20 to 50 KB and a handwritten declaration of 50 to 100 KB; NEET UG 2026 asks for a JPG photo of 10 to 200 KB. Always read the current notification, because limits change. Resize first, then compress, crop to the right shape, and keep a clean original."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://upsconline.nic.in/caf/assets/PDF/instruction-photo-signature-upload-upsc.pdf
  - https://otr.pariksha.nic.in/main/Candidates/GuidLineUploadPhoto.htm
  - https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/instructions_photo_signature_15_08_2024.pdf
  - https://nta.gov.in/cms/uploads/neet_Information_Bulletin_2026_6aee60b758.pdf
  - https://www.ibps.in/
---

## In short

- **Forms check size, format and often shape.** A photo can fail for being too big, too small, the wrong format or the wrong width-to-height ratio.
- **Read the current notification.** The limits below were checked on the date above. Each exam can change them, and the notification always wins.
- **Resize, then compress.** Bring the image to the right pixel size first. Then lower the quality until it fits the KB range.
- **Too small fails too.** Many forms set a minimum, such as 10 KB or 20 KB. An over-compressed photo is rejected as often as a huge one.
- **Do it on your device.** Your photo and signature are identity documents. Tools that run in the browser do not need to upload them.

[Compress a photo or signature to a target KB size, on your device](https://oriz.in/images/compress/)<!-- tool: images compress label -->

## Common limits, checked December 2026

| Form | Photo | Signature | Other uploads | Source type |
| --- | --- | --- | --- | --- |
| UPSC (One Time Registration and exam forms) | JPG, 20 to 200 KB | JPG, 20 to 100 KB | Photo ID as asked | Official UPSC instruction sheet |
| IBPS and SBI recruitment | JPG, 20 to 50 KB, 200 x 230 pixels preferred | JPG, 10 to 20 KB, 140 x 60 pixels | Left thumb 20 to 50 KB, 240 x 240 pixels; handwritten declaration 50 to 100 KB, 800 x 400 pixels | Official IBPS notification text |
| SSC (new portal) | Live photo capture in many forms | JPG, 10 to 20 KB in recent instructions | As notified | SSC notice and instruction PDF |
| NEET UG 2026 (NTA) | JPG, 10 to 200 KB | As in the bulletin | Postcard-size photo also asked for | NTA information bulletin |

Two notes on this table. The older SSC OTR guideline page lists a photo of up to 50 KB and a signature of up to 30 KB; newer SSC instructions use live capture and a smaller signature range. Follow the instruction issued with your exam. The IBPS pixel sizes are marked "preferred"; the KB range is the hard check.

> [!NOTE]
> **Why no passport or PAN numbers here**
>
> Passport Seva and PAN portals change their upload rules with each portal update, and we could not confirm current official figures on the check date. Use the instruction shown on the upload screen itself.

## Why uploads get rejected

| Error | Usual cause | Fix |
| --- | --- | --- |
| "File size exceeds limit" | Phone photos are 2 to 6 MB | Resize to the pixel size, then compress |
| "File size too small" | Over-compression | Raise quality or pixel size a little |
| "Invalid format" | HEIC from iPhone, PNG, or WEBP | Convert to JPG |
| "Invalid dimensions" | Wrong width and height | Crop to the ratio, then resize |
| Photo rejected after submission | Face too small, shadows, cap or dark glasses, old photo | Retake on a plain light background |
| Signature unclear | Thin pen, grey scan, too much empty space | Black pen on white paper, crop tight |

## A method that works for every form

1. **Take a good original.** Plain light background, even light from the front, face centred, both ears visible if the form asks. For signatures, sign with a black pen on white paper.
2. **Crop to the right shape.** If the form gives pixels, such as 200 x 230, the ratio is what matters first. Crop the photo to that ratio around the face.
3. **Resize to the exact pixels.** Now scale the cropped image to the given size.
4. **Convert to JPG** if it is not already.
5. **Compress to the KB range.** Lower JPG quality step by step until the file is inside the range, ideally in the middle of it.
6. **Check the result at 100 percent zoom.** Text and edges should be sharp. If it looks blocky, you went too far.
7. **Save the final file with a clear name**, such as `photo_200x230_38kb.jpg`, and keep the original separately.

```mermaid
flowchart LR
  A["Original photo or scan"] --> B["Crop to the ratio"]
  B --> C["Resize to exact pixels"]
  C --> D["Convert to JPG"]
  D --> E{"Inside the KB range?"}
  E -- "Too big" --> F["Lower quality a step"] --> E
  E -- "Too small" --> G["Raise quality or size"] --> E
  E -- "Yes" --> H["Check at 100 percent and upload"]
```

### Why resizing comes before compressing

File size depends mostly on the number of pixels. A 4000 x 3000 phone photo has 12 million pixels. A 200 x 230 photo has 46,000, about 260 times fewer. Squeezing a full-size photo to 40 KB with quality alone wrecks it. Resizing first lets you keep high quality and still land inside the limit.

## Signatures, thumb impressions and declarations

These uploads fail more often than photos, because people scan them badly.

- **Signature.** Sign three times on plain white paper with a black or dark blue pen, and use the best one. Photograph it in daylight without shadows, or scan it. Crop close around the signature, leaving a small margin. The signature must match the one you will sign at the exam centre, so do not use a fancy version.
- **Capital letters.** Many forms reject a signature written in capital letters. Sign as you normally do.
- **Thumb impression.** IBPS and SBI forms ask for the left thumb. Use a blue or black ink pad, press once, and do not smudge. A faint print is rejected.
- **Handwritten declaration.** Write the exact text given in the notification, in English, in your own handwriting, not in capital letters. Scan the whole block, then resize to the given pixels, such as 800 x 400.

Keep one master folder with the original photo, signature, thumb impression and declaration scans. Most exams in a year need the same files at slightly different sizes, so you can make each version from the masters in a few minutes.

## Common questions

**The form says 20 to 50 KB. Is 50.4 KB fine?**
No. Portals check the exact byte count, and 1 KB is 1,024 bytes on most portals. Aim for the middle of the range.

**Can I use a selfie?**
Only if it meets the rules: plain light background, face straight on, no filters, no cap or dark glasses, and recent. A selfie taken at arm's length often distorts the face, so ask someone to take it from about a metre away.

**My iPhone saves HEIC. What do I do?**
Convert it to JPG before upload. You can also set the iPhone camera to save as "Most Compatible" in Settings, Camera, Formats.

## Documents and PDFs

Many forms also ask for certificates, caste or income certificates, or ID proofs as PDFs, often with a limit of 100 KB to 2 MB.

- **Scan in grayscale** at 150 to 200 dpi for text documents. Colour at 300 dpi makes huge files.
- **Merge pages** into one PDF if the form takes a single file.
- **Compress the PDF** if it is still too big. Text-only scans compress very well.
- **Check that the text is readable** after compression.

[Merge scanned pages into one PDF, on your device](https://oriz.in/tools/files/merge-pdf/)<!-- tool: tools/files merge-pdf label -->

[Compress a PDF for an upload limit, on your device](https://oriz.in/tools/files/compress-pdf/)<!-- tool: tools/files compress-pdf label -->

## Privacy while you do this

Your photo, signature and certificates are exactly what fraudsters need to open accounts or SIMs in your name.

- Prefer tools that run in your browser and do not upload files.
- Do not send ID scans to "form filling" agents on WhatsApp unless you must, and never send them to strangers.
- Remove location data from photos taken at home. See [how to remove location from photos](../../privacy-and-security/photo-and-file-metadata/remove-location-from-photos-before-sharing.md).
- Delete working copies from shared computers at cyber cafes.

## India vs the world

Indian forms are unusually strict about kilobytes because many portals were built for slow connections and small storage. Most US and UK forms, such as passport renewals, specify pixel size, background and face position rather than an exact KB range. If you are applying for a visa, follow the photo rules of that country, not Indian exam rules.

## Related

- [How to remove location and other hidden data from photos before sharing](../../privacy-and-security/photo-and-file-metadata/remove-location-from-photos-before-sharing.md)
- [Online fraud and scams in India: the full guide](../../scams-and-fraud/reporting-and-recovery/online-fraud-scams-india-guide.md)

## What changed from the old posts

This is a new post. It replaces no older article.
