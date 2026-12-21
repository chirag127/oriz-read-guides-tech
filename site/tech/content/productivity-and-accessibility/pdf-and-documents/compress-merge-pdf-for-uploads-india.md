---
title: "Compress, merge and fix PDFs for Indian portal uploads: income tax, passport, exam, bank and visa forms"
description: "How to get a scanned document under a portal's size limit without making it unreadable: scanning settings, merging pages, compressing images inside a PDF, fixing password-protected and rotated files, and doing it all on your own device so ID documents never leave your computer."
slug: compress-merge-pdf-for-uploads-india
hub: tech
category: productivity-and-accessibility
subcategory: pdf-and-documents
tags: [pdf, compress-pdf, merge-pdf, scan, dpi, grayscale, upload-limit, government-portals, privacy, documents]
type: supporting
tldr: "Most PDF upload failures come from scanning in colour at high resolution. Scan text documents in grayscale or black and white at 150 to 200 dpi, which keeps them readable and small. Merge pages into one file only if the portal wants a single PDF, put them in order, and rotate them upright. If a file is still too big, compress the images inside it rather than shrinking the page size, and check the result at 100 percent zoom. Remove passwords before upload when the portal cannot open protected files. Your Aadhaar, PAN, bank statements and certificates are sensitive, so prefer tools that run on your own device and never send them to unknown upload sites."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://www.iso.org/standard/75839.html
  - https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/file
  - https://support.google.com/drive/answer/3145835
  - https://support.microsoft.com/en-us/office/save-or-convert-to-pdf-or-xps-in-office-desktop-apps-d85416c5-7d77-4fd6-a216-6f4bf7c7c110
  - https://www.naps2.com/
  - https://www.naps2.com/doc/ocr
  - https://pdfsam.org/pdfsam-basic/
  - https://www.gimp.org/
  - https://learn.microsoft.com/en-us/windows/powertoys/image-resizer
---

## In short

- **Scan right and you rarely need to compress.** Grayscale or black and white, 150 to 200 dpi, for text documents.
- **Merge in order, upright.** One PDF if the portal asks for one; correct page order; no sideways pages.
- **Compress images, not the page.** Big PDFs are big because of scanned images inside them.
- **Check readability.** Zoom to 100 percent. If you cannot read a stamp or signature, the officer cannot either.
- **Keep ID documents on your device.** Use tools that work in the browser without uploading.

This post is a companion to [Photo, signature and PDF size rules for government and exam forms](../govt-form-files/govt-exam-form-photo-signature-size.md), which lists photo and signature limits.

## Why PDFs get too big

A PDF of a scanned page is mostly a picture. Its size depends on three things:

| Factor | Effect on size | Example |
| --- | --- | --- |
| Colour mode | Colour is several times larger than grayscale; black and white is smallest | A colour scan of a white page with black text wastes space |
| Resolution (dpi) | Doubling dpi roughly quadruples the pixels | 600 dpi is for archiving photos, not uploads |
| Compression | JPEG quality and other image codecs inside the PDF | Phone scanner apps often save at very high quality |

A single A4 page scanned in colour at 300 dpi has about 8.7 million pixels. The same page at 150 dpi in grayscale has about 2.2 million pixels with one channel instead of three. That is a large reduction before any compression.

## Step 1: scan with the right settings

| Document | Mode | Resolution |
| --- | --- | --- |
| Printed text, forms, certificates | Grayscale or black and white | 150 to 200 dpi |
| Documents with colour stamps or seals that must show colour | Colour | 150 to 200 dpi |
| Photo ID cards | Colour | 200 to 300 dpi, then crop tight |
| Signatures and handwriting | Grayscale | 200 dpi |

With a phone scanner app, choose the "document" or "black and white" filter, crop to the page edges, and set output quality to medium if the app allows.

## Step 2: merge and order pages

```mermaid
flowchart LR
  A["Scan pages"] --> B["Rotate upright"]
  B --> C["Order pages"]
  C --> D["Merge to one PDF<br/>(if required)"]
  D --> E{"Under the limit?"}
  E -- "No" --> F["Compress images inside PDF"]
  F --> G["Check at 100% zoom"]
  E -- "Yes" --> G
  G --> H["Upload"]
```

- Name files clearly before merging: `01-marksheet-10th.pdf`, `02-marksheet-12th.pdf`.
- Many portals want **one PDF per document type**, not everything in one file. Read the instruction.
- Rotate sideways pages. A portal officer will not tilt their head for you.
- Remove blank pages and the scanner's cover sheet.

[Merge and reorder PDF pages on your device, without uploading](https://oriz.in/tools/files/merge-pdf/)<!-- tool: tools/files merge-pdf label -->

## Step 3: compress if still too big

Compression tools re-encode the images inside the PDF at lower quality or resolution.

1. Start with medium compression.
2. Open the result and zoom to 100 percent.
3. Check small print, stamps, signatures and photos.
4. If it is still too big, compress one more step, or rescan at lower dpi. Rescanning usually gives a cleaner result than heavy compression.

Aim for the middle of the allowed range. A portal limit of 1 MB means a 950 KB file can still fail if the portal counts sizes differently.

[Compress a PDF to fit an upload limit, on your device](https://oriz.in/tools/files/compress-pdf/)<!-- tool: tools/files compress-pdf label -->

> [!NOTE]
> **Why no portal-by-portal table here**
>
> Size limits on income tax, passport, scholarship, bank and visa portals change with portal updates and differ by form. We list the method, which works everywhere, and point you to the instruction on the upload screen, which always wins.

## Free desktop tools that work offline

If you prefer installed apps, these free tools do each step on your own computer. Download them from the official sites and work on copies, never on your only originals.

| Step | Free tool | Limit to know |
| --- | --- | --- |
| Scan and add searchable text | NAPS2 (Windows, macOS, Linux) | OCR in many languages is not a promise of accurate text |
| Merge, split, rotate, extract pages | PDFsam Basic | Not a PDF text editor; PDFsam Visual and Enhanced are separate products |
| Crop and export a photo | GIMP | More work than a resizer for one quick resize |
| Resize a batch of images on Windows | PowerToys Image Resizer | Pixel size does not decide file size in KB |

### Make scans searchable with NAPS2

A searchable PDF keeps the scanned image and adds a hidden text layer, so you can search and copy words.

1. Scan one sample page with small print, a stamp or a signature. Check it before you scan the whole stack.
2. In the OCR settings, download the languages you need while you are online. For Hindi and English papers, pick both with **Multiple Languages**.
3. Turn on **Make PDFs searchable using OCR**, then save to a new file name.
4. Open the PDF in another viewer. Search for a word on several pages, and copy a short line into a text editor to compare.

Check names, dates and ID numbers by eye. OCR can read a zero as the letter O. Never paste recognised text into an application form without checking it against the scan.

> [!WARNING]
> **Local is not the same as redacted**
>
> Working offline keeps files away from upload sites, but a black box drawn over text can leave the text underneath. OCR can also leave hidden text that still contains what you covered. Use a tool built for permanent redaction when you must remove information.

## Common problems and fixes

| Problem | Cause | Fix |
| --- | --- | --- |
| "File type not supported" | Image saved as PDF wrongly, or a HEIC or WEBP image | Export or print to PDF again; convert images to JPG first |
| "Password protected file" | Bank statements and e-Aadhaar PDFs come with passwords | Open it with the password, then print or save to a new PDF without one, only if the portal requires an unprotected file |
| Pages upside down after upload | Rotation flag ignored by the portal | Rotate the actual pages, not just the view, and save |
| Text unreadable after compression | Too much compression | Rescan at 150 to 200 dpi grayscale instead |
| Upload stuck | Slow connection or very large file | Smaller file; try a different browser; avoid peak hours on deadline days |

## Converting Word and images to PDF

- **Word, Excel, Google Docs**: use the app's own "Save as PDF", "Export" or "Download as PDF". It keeps text sharp and files small.
- **Phone photos of documents**: crop, convert to grayscale, then combine into a PDF with a scanner app or an on-device tool.
- **Printing to PDF**: most operating systems have a "Microsoft Print to PDF" or "Save as PDF" printer.

Text-based PDFs from Word or Docs are far smaller than scans and searchable. Use them when the portal accepts self-made documents.

## Privacy: your documents are valuable

Aadhaar, PAN, passport pages, bank statements and certificates are what fraudsters need to open SIMs, loans and accounts in your name.

- Prefer tools that run **in your browser on your device**. They process the file locally and do not need to upload it.
- Avoid random "free PDF" sites that require uploads, especially for ID documents.
- Use a **masked Aadhaar** wherever the full number is not required. See [Lock your Aadhaar biometrics and use masked Aadhaar](../../privacy-and-security/data-rights-and-laws/aadhaar-biometric-lock-guide.md).
- Check what a PDF carries before sharing: author name, software and sometimes location in embedded photos. See [How to remove hidden data from photos and files](../../privacy-and-security/photo-and-file-metadata/remove-location-from-photos-before-sharing.md).
- Delete working copies from shared computers and cyber cafés, and empty the recycle bin.

[Read the text and properties inside a PDF on your device before you share it](https://oriz.in/tools/files/pdf-to-text/)<!-- tool: tools/files pdf-to-text label -->

## Accessibility tip

If you create PDFs for others, such as a society notice or a college form, export from Word or Docs instead of scanning, use real headings, and add alt text to images. Screen reader users can then read them. Scanned image-only PDFs are unreadable to screen readers unless OCR is added.

## India vs the world

Indian portals are unusually strict about file size, often because they were built for slow connections and limited storage. Many US and European government portals accept larger files and focus on format. The method here, right scan settings first, compression second, works in both.

## Common questions

**Is 72 dpi enough?**
Usually not for text documents; small print becomes blurry. Use 150 dpi as the floor.

**Can I compress a PDF on my phone?**
Yes. Browser-based tools that run locally work on phones, and many scanner apps have a size option.

**Does compression remove the digital signature?**
Editing a digitally signed PDF invalidates the signature. Upload signed PDFs as they are, or ask the issuer for a smaller version.

## Related

- [Photo, signature and PDF size rules for government and exam forms](../govt-form-files/govt-exam-form-photo-signature-size.md)
- [How to remove location and other hidden data from photos before sharing](../../privacy-and-security/photo-and-file-metadata/remove-location-from-photos-before-sharing.md)
- [Lock your Aadhaar biometrics and use masked Aadhaar](../../privacy-and-security/data-rights-and-laws/aadhaar-biometric-lock-guide.md)
- [Back up your phone and computer](../../devices-and-apps/backups-and-migration/backup-phone-and-computer-india-guide.md)
- [A free office and study toolkit that works offline](../text-and-writing-tools/free-office-study-toolkit-offline.md)

## What changed from the old posts

- New post.
- Two unpublished blog-oriz-in drafts are merged as the desktop tools section: "Prepare application PDFs and photos with free local tools" and "Turn scanned paperwork into searchable PDFs with NAPS2".
