---
title: "How to remove location and other hidden data from photos before sharing"
description: "Photos carry GPS location, the time, and your phone model in hidden EXIF data. Learn what is stored, what WhatsApp, Instagram and Google Photos remove, and how to strip it on Android, iPhone, Windows and Mac, plus PDFs and Office files."
slug: remove-location-from-photos-before-sharing
hub: tech
category: privacy-and-security
subcategory: photo-and-file-metadata
tags: [exif, metadata, gps, photo-privacy, whatsapp, iphone, android, google-photos, windows, pdf-metadata]
type: supporting
tldr: "Most phone photos store the exact GPS location where they were taken, the date and time, and the phone model. Sending a photo normally on WhatsApp re-compresses it and drops that data, but sending it as a document keeps the original file with its location. On iPhone, tap Share, then Options, and turn off Location before sending. In Google Photos, turn on 'Remove geo location in items shared by link'. On Windows, use Properties, Details, 'Remove Properties and Personal Information'. The simplest habit is to turn off location tagging in the camera app, and to check a file with a metadata viewer before you post it publicly."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://support.apple.com/en-asia/guide/personal-safety/ips0d7a5df82/web
  - https://support.google.com/photos/answer/6153599?hl=en
  - https://support.google.com/photos/answer/11190100?hl=en
  - https://support.google.com/maps/answer/7009612
  - https://www.cipa.jp/std/documents/e/DC-008-2012_E.pdf
  - https://www.meity.gov.in/data-protection-framework
---

## In short

- **Photos carry hidden data called EXIF.** It can include the exact GPS location, the date and time, the phone or camera model and the camera settings.
- **Location is the risk.** A photo of your child at home, posted publicly, can reveal your home address to the metre.
- **Many apps strip it, but not all paths do.** WhatsApp's normal photo send re-compresses the image and drops location. Sending the same photo **as a document** keeps the original file, location included.
- **Strip it at the source.** Turn off location tags in the camera app if you do not need them, or remove location when you share.
- **Check before posting.** A metadata viewer shows you exactly what a file reveals.

## What is inside a photo file

EXIF (Exchangeable image file format) is a standard set of tags that cameras write into JPEG, HEIC and other image files. The common ones:

| Tag | Example | Why it matters |
| --- | --- | --- |
| GPS latitude and longitude | 20.2961 N, 85.8245 E | Reveals where the photo was taken, often your home |
| Date and time | 2026:12:11 08:14:22 | Shows your routine |
| Make and model | A specific phone model | Links photos to one device |
| Lens, aperture, ISO | f/1.8, ISO 200 | Harmless, but adds to a fingerprint |
| Software | Editing app and version | Shows how the image was processed |
| Thumbnail | A small copy of the original | Can show the uncropped original after you crop |

The embedded thumbnail surprises people. Some tools update the main image after a crop but leave the old thumbnail, which can still show what you cut out. Stripping all metadata removes it too.

## What popular apps do

The table below reflects how these services describe their behaviour or how independent tests report it. Services change, so test your own path with a metadata viewer before relying on it.

| Path | Location kept? | Notes |
| --- | --- | --- |
| WhatsApp, sent as a photo | Usually removed | The image is re-compressed and EXIF is dropped |
| WhatsApp, sent as a document | **Kept** | The original file is sent unchanged |
| Email attachment | **Kept** | The file is sent as is |
| Google Drive or Dropbox link | **Kept** | The original file is shared |
| Google Photos shared link | Removed if the setting is on | Turn on "Remove geo location in items shared by link" |
| Bluetooth, Nearby Share, AirDrop | Often kept | Depends on the share options you pick |
| Large social networks, public posts | Usually removed from the public copy | The platform itself may still store the data |

> [!WARNING]
> **The document trick**
>
> People often choose "send as document" on WhatsApp to avoid losing quality. That also sends the GPS location. Remove the location first, or send it as a normal photo if quality is not critical.

## How to remove location, device by device

### iPhone and iPad

1. Open the photo in Photos and tap **Share**.
2. Tap **Options** near the top of the share sheet.
3. Turn off **Location** (and "All Photos Data" if shown), then tap Done and share.

This applies to that share only. To stop recording location for new photos, go to Settings, Privacy and Security, Location Services, Camera, and choose **Never**.

### Android

1. Open your **camera app's settings** and turn off **Location tags**, **Save location** or similar. The name differs by brand.
2. In **Google Photos**, open settings, then sharing, and turn on **Remove geo location in items shared by link**. This covers link sharing only.
3. Google Photos lets you remove an *estimated* location it added, but its help page says it cannot remove location that the camera's GPS wrote into the file. For that, use a metadata remover before sharing.

### Windows

1. Right-click the image and choose **Properties**.
2. Open the **Details** tab and click **Remove Properties and Personal Information**.
3. Choose **Create a copy with all possible properties removed**, then share the copy.

### Mac

In the Photos app, select the image, choose Image, then Location, then **Hide Location** before exporting or sharing. In Preview, Tools, Show Inspector shows the GPS tab, where you can remove location from the file.

### Any device, in the browser

[View and remove EXIF data, including GPS location, on your device](https://oriz.in/images/exif/)<!-- tool: images exif label -->

The images tool runs in your browser. The photo is not uploaded anywhere.

## Do not forget documents

Photos are not the only files with hidden data.

| File type | What it can reveal | How to clean it |
| --- | --- | --- |
| PDF | Author name, software, creation date, sometimes the original file path | Re-save with metadata cleared, or use a PDF tool that removes it |
| Word, Excel, PowerPoint | Author, company, comments, tracked changes, hidden sheets | File, Info, Check for Issues, **Inspect Document** |
| Screenshots | Usually little EXIF, but the content itself may show names, numbers or notifications | Crop and check the image, not just the metadata |
| Scanned IDs | Visible data such as Aadhaar or PAN numbers | Mask numbers you do not need to share |

[Read the text and properties inside a PDF on your device](https://oriz.in/tools/files/pdf-to-text/)<!-- tool: tools/files pdf-to-text label -->

## How to check what a file reveals

Do not trust a setting until you have tested it once. The test takes a minute.

1. Take a test photo at home with location on.
2. Send it to yourself by the path you plan to use: WhatsApp photo, WhatsApp document, email, a Drive link or a marketplace upload.
3. Download the copy that arrives and open it in a metadata viewer.
4. Look for the GPS fields. If latitude and longitude are there, that path keeps location.

On a computer, Windows Properties, Details shows GPS fields, and macOS Preview shows them under Tools, Show Inspector. On a phone, the images tool linked above shows every tag the file carries, and nothing leaves your device.

## Screenshots, screen recordings and videos

Screenshots usually carry little EXIF data, but they carry something worse: whatever was on the screen. Before you share one, check for:

- Notification banners with OTPs, names or bank messages.
- The status bar, which can show your carrier and the time.
- Open chats, email addresses and phone numbers in the background.
- Account numbers, UPI IDs and order numbers.

Videos from phones also store location in their metadata, in the same way photos do. The same rule applies: turn off location in the camera, or strip it before sharing. Many editing apps write a fresh file on export, which often drops location, but test it as above rather than assuming.

## Why this matters in India

India's Digital Personal Data Protection Act, 2023 and the DPDP Rules notified in November 2025 put duties on companies that process personal data, with most duties phasing in by May 2027. They do not protect you from what you post yourself. A photo shared publicly by you, with its location, is information you chose to publish. The law cannot pull it back from every phone that saved it.

The practical risks are ordinary:

- **Home address.** Photos taken at home, posted publicly, give away the location.
- **Routine.** Dates and times across several photos show when you are away.
- **Children.** School uniforms plus location data reveal the school.
- **Selling online.** Product photos taken at home and posted on marketplaces give buyers your address before you choose to share it.

## A simple routine

1. Turn off location in the camera app unless you want it for your own albums.
2. If you keep location on, remove it in the share options before posting.
3. On WhatsApp, avoid "send as document" for personal photos.
4. Before a public post, check the file in a metadata viewer.
5. Crop and blur visible details too: house numbers, vehicle plates, ID cards.

## India vs the world

- **European Union.** The GDPR treats location data as personal data, so services in the EU must justify keeping it. That limits what platforms keep, not what your own file contains.
- **United States.** There is no single federal privacy law covering this. Platforms set their own rules.
- **India.** The DPDP framework covers companies, not your own posts. The file-level habit is the same everywhere.

## Related

- [Online fraud and scams in India: the full guide](../../scams-and-fraud/reporting-and-recovery/online-fraud-scams-india-guide.md)
- [Photo, signature and PDF size rules for government and exam forms](../../productivity-and-accessibility/govt-form-files/govt-exam-form-photo-signature-size.md)

## What changed from the old posts

This is a new post. It replaces no older article.
