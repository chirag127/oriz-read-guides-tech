---
title: "Free Windows file utilities set up safely: LocalSend, 7-Zip, ShareX, PowerToys and GIMP"
description: "Five free tools for everyday file work on Windows and Android: move files with LocalSend and fix discovery problems, pack archives with 7-Zip, take local-only ShareX screenshots, rename batches with PowerRename, and edit images in GIMP without losing the original."
slug: free-windows-file-utilities-localsend-7zip-sharex
hub: tech
category: devices-and-apps
subcategory: windows
tags: [windows, android, localsend, file-transfer, 7-zip, sharex, screenshots, powertoys, powerrename, gimp]
type: supporting
tldr: "LocalSend moves files between phone and PC over your own Wi-Fi, but both devices must reach each other: guest networks and firewalls can block it, and its documentation lists TCP and UDP port 53317. Allow the app on a private network instead of turning the firewall off, and never forward the port on your router. 7-Zip packs folders into archives, but a portal that wants a PDF will not take a ZIP. In ShareX, choose Save image to file and turn off Upload image to host before you capture anything private. PowerRename shows a preview before renaming. GIMP edits a copy, never the original. A transfer is not a backup."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-11-30
ymyl: false
sensitive: false
sources:
  - https://localsend.org/
  - https://github.com/localsend/localsend
  - https://www.7-zip.org/
  - https://getsharex.com/
  - https://learn.microsoft.com/en-us/windows/powertoys/
  - https://learn.microsoft.com/en-us/windows/powertoys/powerrename
  - https://learn.microsoft.com/en-us/windows/powertoys/image-resizer
  - https://www.gimp.org/
---

## In short

- **LocalSend**: phone to PC without the internet, but not without a network.
- **7-Zip**: keep related files together. Photos and PDFs barely shrink.
- **ShareX**: separate taking, saving and sharing a screenshot.
- **PowerToys PowerRename**: rename many files with a preview first.
- **GIMP**: precise image edits, always on a copy.
- **None of these is a backup.** Keep a second copy of important originals on another device.

This post is part of the devices and apps category. For phone backups, see [Back up your phone and computer](../backups-and-migration/backup-phone-and-computer-india-guide.md).

## Glossary

- **Local network**: the Wi-Fi or cable network inside your home or office.
- **Client isolation**: a Wi-Fi setting, common on guest and public networks, that stops devices on it from talking to each other.
- **Firewall rule**: a setting that allows or blocks one app or port.
- **Port forwarding**: a router setting that opens a device to the internet. You never need it for LocalSend.
- **After-capture task**: what ShareX does after a screenshot, such as save, copy or upload.
- **Checksum**: a short code calculated from a file. Matching checksums show two copies are identical.

## 1. LocalSend: move files without a cloud upload

LocalSend is free and open source, with apps for Windows, macOS, Linux, Android and iOS. It is handy for lecture notes, application photos and family scans, and it uses no mobile data for a cloud upload.

### A safe first transfer

1. Install from the official site on both devices.
2. Join both to the same trusted network and keep the app open.
3. Check the receiving device's name. Do not assume every device in the list is yours.
4. Send one small, non-sensitive file and accept it on the intended device.
5. Open the received file, then send the real batch.
6. Check the copies open before you delete any originals.

### When the other device does not appear

- **Check the network on each device.** A phone on mobile data and a laptop on Wi-Fi cannot see each other.
- **Same Wi-Fi name is not proof.** Guest networks and many college or office access points isolate clients.
- **Allow the app's local network permission** where the phone or PC asks for it.
- **Check VPNs and security software.** Look at their local network settings. Do not turn off workplace protection just to move a file.
- **On a managed network,** ask the administrator instead of trying to get around isolation.

### Check the firewall rule, not just whether it is on

LocalSend's repository lists incoming TCP and UDP port **53317**, plus outgoing TCP and UDP. Check that guidance against the current release before you change anything.

> [!WARNING]
> **Never open LocalSend to the internet**
>
> Allow the app on a private, trusted network only. Do not switch off the firewall, do not add exceptions for public networks, and do not set up port forwarding on your router. If policy blocks the rule, use a USB cable instead.

### When discovery works but the transfer fails

1. Send the small test file again.
2. Check free space and the save folder on the receiving device.
3. Split a large batch into smaller groups to find the problem file.
4. After an interruption, compare file names and counts, and open important PDFs.

For critical files, matching checksums are stronger proof than matching names.

## 2. 7-Zip: package related files

7-Zip is a free archive tool, including for commercial use. Its licence combines LGPL and BSD parts with an unRAR restriction, so it is free but not without conditions.

- Remove unrelated personal files and temporary files before you pack a folder.
- Give the archive a clear name, then extract a test copy into a new folder and check it.
- Compressed photos and PDFs shrink very little.
- A portal that asks for a PDF will not accept a ZIP, even if the ZIP is under the size limit. Never rename an archive's extension to sneak it through.

Treat downloaded archives as untrusted. Extract into a separate folder, look inside, and never run a program from an archive just to read a document.

## 3. ShareX: screenshots that stay on your PC

ShareX is a free, open-source capture tool for Windows. It can save a capture to a file and it can upload it to a host. Saving a file does not prove nothing was uploaded.

### Set it up before you capture anything private

1. Open the after-capture tasks.
2. Select **Save image to file**.
3. Deselect **Upload image to host** for this workflow.
4. Check other enabled actions too.
5. Check the settings of the exact hotkey or capture task you will use. Some tasks have their own settings.

### Test with a harmless screen

Open a blank document that says "Screenshot workflow test". Capture a small region and find the saved file. Watch for an upload or a sharing link. If you see one, stop and fix the task settings.

Choose the save folder with care. A folder synced to a cloud drive uploads the image anyway. On a shared PC, a common Pictures folder can expose it to others.

### Prepare the screen

Close unrelated windows and hide notification previews. Capture a region, not the whole desktop. Look out for:

- application numbers, ID numbers and dates of birth,
- email addresses, phone numbers and other people's messages,
- balances, payment QR codes, transaction details and OTPs,
- browser tabs and file names that identify private records.

Retaking the screenshot without the private detail is safer than blurring it. Blur is not reliable redaction. Open the saved file and check every edge before you share it, then send it only through the support channel you meant to use. If a password or code was exposed, change or revoke it.

## 4. PowerToys: rename batches with a preview

Microsoft PowerToys is a free, open-source set of Windows utilities. Turn on only the ones you need.

**PowerRename** renames many files at once. Work on copies first. Select only the files you mean to change, type the rule, and read the preview, including the first, last and oddly named files. A name like `2026-11-course-topic` sorts well. Keep the extension unchanged, and keep ID numbers out of names you may share.

**Image Resizer** changes image dimensions in bulk. Pixel size and file size are different limits. After resizing, check the file's actual size in KB against the portal's rule.

## 5. GIMP: edit an image, keep the original

GIMP is a free, open-source image editor. It is more work than a resizer, so use it when you need a precise crop or export.

1. Keep the untouched original.
2. Open a copy, crop, and set the size if needed.
3. Export a separate file in the requested format.
4. Reopen the export and check text, edges and orientation.
5. Check the file size after export.

Never change identifying details on an ID document or application photo. Repeated JPEG exports lose quality each time.

## Put the tools together

For a phone-to-PC document task: LocalSend moves the original, PowerRename organises the copies, and GIMP or Image Resizer fixes an image only if needed. Use ShareX for a narrow support screenshot. Use 7-Zip only if the recipient accepts archives.

## Common questions

**Does LocalSend need the internet?**
No. It needs a local network that lets both devices talk to each other.

**Is a LocalSend transfer a backup?**
No. If you delete the source, you still have only one copy.

**Can I trust a ZIP someone sent me?**
Treat it as untrusted. Extract it to a new folder and do not run programs from it.

## Related

- [Back up your phone and computer](../backups-and-migration/backup-phone-and-computer-india-guide.md)
- [Move to a new phone without losing data](../backups-and-migration/move-to-new-phone-without-losing-data-india.md)
- [Compress, merge and fix PDFs for portal uploads](../../productivity-and-accessibility/pdf-and-documents/compress-merge-pdf-for-uploads-india.md)
- [Remove location and hidden data from photos](../../privacy-and-security/photo-and-file-metadata/remove-location-from-photos-before-sharing.md)
- [A free office and study toolkit that works offline](../../productivity-and-accessibility/text-and-writing-tools/free-office-study-toolkit-offline.md)

## What changed from the old posts

This post combines three unpublished drafts from the old blog-oriz-in site: five free Windows and Android utilities, LocalSend troubleshooting and local-only ShareX screenshots.
