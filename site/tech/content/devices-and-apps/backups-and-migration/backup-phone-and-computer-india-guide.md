---
title: "Back up your phone and computer: the 3-2-1 guide for Indian families"
description: "A complete guide to never losing photos, chats and documents again. It covers the 3-2-1 rule, what Android, iPhone, Windows and Mac back up on their own, WhatsApp backups and Google storage, free and cheap storage options in India, external drives, a home server, testing restores, and moving safely to a new phone."
slug: backup-phone-and-computer-india-guide
hub: tech
category: devices-and-apps
subcategory: backups-and-migration
tags: [backup, 3-2-1-rule, google-one, icloud, whatsapp-backup, external-hard-drive, onedrive, photos, phone-migration, restore-test]
type: pillar
tldr: "Keep three copies of anything you cannot replace, on two different kinds of storage, with one copy away from home. For most Indian families that means: the phone itself, a cloud backup (Google account or iCloud), and an external drive or a second computer at home that you update once a month. Android backs up apps, settings and messages to your Google account, but photos need Google Photos or another app turned on. On Android, WhatsApp chat backups to Google Drive now count against your Google storage. iPhone backs up to iCloud when it is turned on and has space. Windows and Mac need you to set up File History, OneDrive, Time Machine or a drive copy. A backup you have never restored is a guess, so test a restore twice a year."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://support.google.com/android/answer/2819582
  - https://support.google.com/photos/answer/6193313
  - https://faq.whatsapp.com/1498366720959422/?cms_platform=android
  - https://faq.whatsapp.com/481135090640375
  - https://support.apple.com/en-in/108770
  - https://support.apple.com/en-in/104984
  - https://support.microsoft.com/en-us/windows/backup-and-restore-in-windows-352091d2-bb9d-3ea3-ed18-52ef2b88cbef
  - https://www.cisa.gov/sites/default/files/publications/data_backup_options.pdf
---

## In short

- **Use the 3-2-1 rule.** Three copies of important files, on two kinds of storage, with one copy somewhere else.
- **Your phone is not a backup.** It is the thing that gets lost, stolen, dropped or wiped. Treat it as copy number one only.
- **Cloud is the easy second copy.** Google account backup on Android, iCloud on iPhone, OneDrive or Google Drive on a computer.
- **A drive at home is the cheap third copy.** An external hard drive or SSD, updated once a month, holds years of photos for a one-time cost.
- **WhatsApp needs its own setting.** Chat backups on Android go to Google Drive and count against your Google storage. On iPhone they go to iCloud.
- **Test restores.** Twice a year, open a few old photos and documents from each backup. If you cannot restore it, it is not a backup.

Each section links to a shorter post that goes deeper.

## Glossary

- **Backup**: a separate copy of your files that survives if the original is lost or damaged.
- **Sync**: keeping the same files on several devices. Sync is not a backup on its own, because a deletion or a ransomware infection syncs too.
- **Version history**: older copies of a file kept by the backup or cloud service, so you can go back in time.
- **External drive**: a hard disk (HDD) or solid-state drive (SSD) that plugs in by USB.
- **NAS**: network-attached storage, a small always-on box with drives on your home network.
- **Restore test**: actually opening files from your backup to prove it works.

## 1. Why people lose data

| Cause | How common it feels | What saves you |
| --- | --- | --- |
| Lost or stolen phone | Very common | Cloud backup turned on before it happened |
| Phone dropped in water or broken screen | Common | Cloud backup, or a recent drive copy |
| Accidental deletion | Common | Version history, recycle bins, a monthly drive copy |
| Factory reset during repair | Common at service centres | A backup taken before you hand the phone over |
| Laptop drive failure | Every drive fails eventually | A copy that is not on that drive |
| Ransomware or malware | Less common, but devastating | An offline copy that was unplugged at the time |
| Cloud account lost or locked | Rare, but real | A copy at home, and strong account security |
| Fire, flood or theft at home | Rare | One copy away from home, usually the cloud |

Look at the right column. No single method covers every row. That is the whole reason for the 3-2-1 rule.

## 2. The 3-2-1 rule, made simple

```mermaid
flowchart LR
  P["Copy 1:<br/>phone or laptop<br/>(the original)"] --> C["Copy 2:<br/>cloud backup<br/>Google, iCloud, OneDrive"]
  P --> D["Copy 3:<br/>external drive<br/>or home server"]
  C -. "away from home" .-> X["Survives fire,<br/>theft, flood"]
  D -. "unplugged after copy" .-> Y["Survives ransomware<br/>and account lockout"]
```

The United States cyber agency CISA describes the same idea for households and small offices: keep several copies, on different media, with at least one stored elsewhere. It works because the failures in the table above rarely hit all three copies at once.

For a typical Indian family, a workable setup looks like this:

| Copy | What | Cost |
| --- | --- | --- |
| 1 | Phones and laptops | Already owned |
| 2 | Google account or iCloud, with photo backup on | Free tier, or a small monthly plan if you outgrow it |
| 3 | One external drive for the whole family, updated monthly | One-time purchase |

If you can afford only one extra step, choose the cloud backup. If the cloud plan is too expensive, choose the drive. Doing either is far better than doing nothing.

## 3. What each device backs up on its own

### 3.1 Android

Android's backup to your Google account covers apps and app data (where the app allows it), call history, contacts, device settings and SMS. Photos and videos are separate: they are backed up only if Google Photos backup, or another photo app, is turned on.

Check it in **Settings, Google, Backup** (the menu name varies by brand). Look for a recent "last backup" time.

### 3.2 iPhone and iPad

iCloud Backup covers most device data, app data, settings, messages and, if iCloud Photos is off, your photo library. It runs when the phone is locked, on Wi-Fi and charging, if there is enough iCloud space. You can also back up to a Mac or a Windows PC through Finder or the Apple Devices app.

Check it in **Settings, your name, iCloud, iCloud Backup**.

### 3.3 Windows

Windows does not back up your files unless you set it up. The main options:

- **Windows Backup with OneDrive**: syncs Desktop, Documents and Pictures to OneDrive. The free OneDrive tier is small; it fills fast with photos.
- **File History**: copies your user folders to an external drive on a schedule, keeping older versions.
- **A plain copy**: drag your folders to an external drive once a month. Simple and fine.

If your PC still runs Windows 10, read [Windows 10 after end of support](../windows/windows-10-end-of-support-options.md) before deciding anything else.

### 3.4 Mac

**Time Machine** backs up everything to an external drive and keeps hourly, daily and weekly versions. Plug in the drive once a week. iCloud Drive syncs Desktop and Documents if you turn that on.

## 4. Photos and videos: the biggest job

Photos are what most families regret losing. They are also what fills storage fastest.

| Option | Good for | Watch out for |
| --- | --- | --- |
| Google Photos | Android and mixed families; search, sharing | Uses your Google storage, shared with Gmail and Drive |
| iCloud Photos | iPhone families | Free iCloud tier is small; needs a plan for most libraries |
| OneDrive camera upload | Windows users | Free tier is small |
| Your own drive, copied monthly | Everyone; cheapest per GB | Manual unless you automate it |
| A home server photo app | Large libraries, privacy | You maintain it; see the self-hosting post |

> [!WARNING]
> **Turning on backup is not the same as freeing space**
>
> Many phones offer to "free up space" by deleting photos that are already backed up. Before you tap it, open the cloud service on another device and check that your photos are really there, at the quality you want.

If you run a home server, you can keep photos at home with an app like Immich, which reached its first stable release, v2.0, on 1 October 2025. See [Self-host file sync and photo backup](../../developer-and-web/docker-and-homelab/self-host-file-sync-photo-backup.md).

Before you share any photo publicly, remember it may carry your location. See [How to remove location from photos before sharing](../../privacy-and-security/photo-and-file-metadata/remove-location-from-photos-before-sharing.md).

## 5. WhatsApp: the backup people forget

WhatsApp chats are not in your normal phone backup. They have their own setting.

- **Android**: WhatsApp backs up to your Google account. WhatsApp's help pages say these backups now count towards your Google account storage limit, a change that rolled out to all Android users during 2024. If your Google storage is full, the backup stops.
- **iPhone**: WhatsApp backs up to iCloud and uses your iCloud space.
- **Both**: you can turn on end-to-end encrypted backup, protected by a password or a 64-digit key. If you forget that password, the backup cannot be restored by anyone.

Open **WhatsApp, Settings, Chats, Chat backup** and check the last backup date. Choose whether to include videos; they are usually the biggest part.

To move WhatsApp to a new phone without using cloud storage, WhatsApp also supports direct transfer between phones. See [Move to a new phone without losing anything](move-to-new-phone-without-losing-data-india.md).

## 6. Storage: how much you need and what it costs

### 6.1 Work out your size

1. On your phone, check **Settings, Storage** and note photos and videos, and WhatsApp.
2. On the computer, check the size of your Pictures, Documents and Desktop folders.
3. Add up the family. Then double it for the next few years.

Most families find they need between 100 GB and 1 TB.

### 6.2 Cloud plans

Google One and iCloud+ sell storage in tiers, priced in rupees, billed monthly or yearly. Plans and prices change, and Indian prices are lower than US prices for the same tier. Check the current prices in the Google One app or in iPhone Settings before you buy. Both let you share one plan with family members, which is usually cheaper than separate plans.

> [!NOTE]
> **Why this guide does not list cloud prices**
>
> Cloud storage prices in India change often and vary by offer, bundle and billing period. We could not confirm one stable official price list on the check date, so we point you to the in-app price screen instead of quoting numbers that may be wrong.

### 6.3 External drives

| Drive type | Good for | Notes |
| --- | --- | --- |
| Portable HDD (1 to 5 TB) | Cheapest per GB; monthly family backup | Fragile when dropped while running; keep it on a table |
| Portable SSD (500 GB to 2 TB) | Faster, tougher | Costs more per GB |
| Pen drive | Small documents only | Easy to lose, can fail without warning |

Buy from a known brand through an authorised seller, keep the bill for warranty, and label the drive. If you buy on EMI, read [The true cost of no-cost EMI](../../smart-buying-india/emi-cards-and-cashback/no-cost-emi-true-cost-india.md) first.

## 7. A monthly routine that works

```mermaid
flowchart TD
  A["1st Sunday of the month"] --> B["Check phone cloud backup date"]
  B --> C["Check WhatsApp backup date"]
  C --> D["Plug in family drive"]
  D --> E["Copy new photos and documents"]
  E --> F["Open 3 random old files from the drive"]
  F --> G["Unplug drive and store it"]
```

It takes 20 minutes. Put it in the family calendar. The unplug step matters: an unplugged drive cannot be encrypted by ransomware or wiped by a mistaken sync.

### Folder layout that stays sane

```text
Family-Backup/
  Photos/
    2025/
    2026/
  Documents/
    IDs-and-certificates/
    Property-and-insurance/
    Tax-and-salary/
  Phones/
    Mother-WhatsApp-export/
```

Year folders make it easy to copy only what is new. Keep scanned ID documents in their own folder, and think about who can open the drive. Aadhaar, PAN and property papers are exactly what fraudsters want.

## 8. Testing restores

A backup that has never been restored is a hope, not a plan. Twice a year:

1. Pick five random photos and two documents from different years.
2. Open them from the cloud backup on another device.
3. Open them from the external drive on another computer.
4. On a spare or old phone, try restoring the WhatsApp backup if you can.

If anything fails, fix the backup now, while the original still exists.

## 9. Before repairs, resets and travel

- **Before a service centre visit**: take a fresh backup. Many repairs include a factory reset. Sign out of banking apps if you hand over an unlocked phone.
- **Before a factory reset**: check every backup date, and check that you know your Google or Apple account password and second factor.
- **Before travel**: let photos back up on hotel Wi-Fi, or copy them to a laptop each evening. A lost phone on the last day of a trip takes the whole trip's photos with it.
- **Before selling a phone**: back up, remove the Google or Apple account (this turns off the theft lock), then factory reset.

If a phone is lost or stolen, follow [Lost or stolen phone in India](../../privacy-and-security/phone-and-pc-hardening/lost-or-stolen-phone-india-ceir.md).

## 10. Backups and security

- Protect your cloud account with a passkey or strong second factor. A taken-over Google account can delete every backup. See [Account security in India](../../privacy-and-security/passwords-and-passkeys/account-security-india-guide.md).
- Keep your password manager file in more than one backup. See [KeePassXC across devices](../../privacy-and-security/passwords-and-passkeys/keepassxc-password-sync-across-devices.md).
- Encrypt drives that hold ID documents: BitLocker on Windows Pro editions, FileVault-formatted drives on Mac, or an encrypted archive.
- Old drives and phones you throw away still hold data. Wipe them first, then recycle through an authorised e-waste channel.

## 11. Three family setups, worked through

Every family is different, but most fit one of three patterns. Pick the closest and adjust.

### 11.1 An all-Android family of four

- **Phones:** each person turns on Google account backup and Google Photos backup on their own Google account.
- **Storage:** one person buys a Google One family plan and shares it, instead of four separate small plans. Each member's files stay private; only the storage pool is shared.
- **WhatsApp:** each phone backs up to its own Google account. Videos are excluded on the phones of people who forward many large videos, to save space.
- **Home copy:** once a month, one person downloads new photos from each account using Google Takeout or the Google Photos web download, and copies them to the family drive under a folder per person.
- **Documents:** scanned IDs and certificates go into one shared Drive folder and also onto the family drive.

### 11.2 An all-iPhone family

- **Phones:** iCloud Backup and iCloud Photos on for everyone.
- **Storage:** an iCloud+ plan shared through Family Sharing.
- **Home copy:** a Mac or Windows PC with iCloud for Windows downloads the photo library. Once a month, that library is copied to the family drive. On a Mac, Time Machine to an external drive covers the whole computer, including the photo library.
- **Passwords:** Apple Passwords on each device, protected by the Apple Account's two-factor sign-in.

### 11.3 A mixed family: Android phones, an iPhone, one Windows laptop

This is the most common Indian setup, and the hardest.

- **Phones:** Android phones use Google Photos; the iPhone can also use Google Photos, so that all photos land in one kind of service. That makes the monthly home copy simpler.
- **Laptop:** File History or a monthly manual copy of Documents, Desktop and Pictures to the family drive.
- **WhatsApp:** each phone uses its own platform's backup. Cross-platform moves use WhatsApp's own transfer, not the cloud backup.
- **One owner:** one person in the family is the backup owner. They run the monthly routine and the twice-yearly restore test. Without an owner, backups quietly stop.

| Setup | Cloud copy | Home copy | Who runs it |
| --- | --- | --- | --- |
| All Android | Google One family plan | Monthly download to drive | One family member |
| All iPhone | iCloud+ family plan | Mac or PC library plus drive | One family member |
| Mixed | Google Photos on all phones | Monthly download to drive | One family member |

## 12. Working out storage needs: an example

Take a family of four with three years of photos.

| Item | Rough size |
| --- | --- |
| Photos and videos on four phones | 4 x 40 GB = 160 GB |
| WhatsApp media across the family | 4 x 10 GB = 40 GB |
| Laptop documents and downloads | 30 GB |
| Scanned documents | 2 GB |
| Total today | about 230 GB |
| Growth over the next three years (roughly double) | about 460 GB |

<!-- chart: {"type":"bar","title":"Example: family backup size today and in three years (GB)","unit":"GB","data":"table","$table":{"text":[0]}} -->
**Example: family backup size today and in three years (GB)**

| label | value |
| --- | ---: |
| Phone photos and videos | 160 |
| WhatsApp media | 40 |
| Laptop files | 30 |
| Scanned documents | 2 |
| Total in 3 years (approx.) | 460 |

These are example numbers, not measurements. Your own numbers will differ. What the example shows is the shape of the problem: photos and videos are most of it, so decisions about video backup and quality matter far more than documents.

Ways to bring the number down without losing anything important:

- Delete duplicate forwards and memes from WhatsApp media before backing up.
- Exclude WhatsApp videos from the cloud backup if most are forwards.
- Keep original quality for family photos, but delete blurry duplicates and screenshots you no longer need.
- Keep very large videos, such as wedding recordings, on the family drive and a second drive, rather than in the cloud.

## 13. Automating the home copy

A monthly manual copy works, but automation removes the "I forgot" problem.

| Tool | Platform | What it does |
| --- | --- | --- |
| File History | Windows | Copies user folders to an external drive on a schedule, with versions |
| Robocopy | Windows (built in) | Command-line folder mirroring; can be scheduled with Task Scheduler |
| Time Machine | macOS | Hourly, daily and weekly versions to an external drive |
| rsync | Linux and macOS | Efficient folder copies that transfer only changes |
| FreeFileSync | Windows, macOS, Linux | Free graphical folder sync and mirror tool |
| Syncthing | All, including Android | Device-to-device folder sync; turn on versioning |

A simple Windows example that copies new and changed files from Pictures to a drive mounted as `E:` and writes a log:

```powershell
robocopy "$env:USERPROFILE\Pictures" "E:\Family-Backup\Photos" /E /XO /R:1 /W:1 /LOG+:"E:\Family-Backup\copy-log.txt"
```

`/E` copies subfolders, `/XO` skips files that are older than the copy already on the drive, and the log shows what happened. Do not use `/MIR` on a backup drive unless you understand it: it deletes files on the drive that you deleted on the laptop, which turns a backup into a sync.

If you build a home server, it can pull phone photos automatically and send an encrypted copy offsite. See [Self-host file sync and photo backup](../../developer-and-web/docker-and-homelab/self-host-file-sync-photo-backup.md) and [Self-hosted PostgreSQL and R2 backups](../../developer-and-web/docker-and-homelab/self-host-postgres-r2-backups-migration.md).

[Plan a backup schedule and check its next run times on your device](https://oriz.in/dev-tools/cron/)<!-- tool: dev-tools cron label -->

## 14. Ransomware and the offline copy

Ransomware encrypts every file it can reach and demands payment. It can reach:

- the laptop's own drive,
- any drive plugged in at the time,
- network shares and synced cloud folders, which then sync the encrypted files.

It cannot reach a drive that sits unplugged in a drawer. That is why the monthly routine ends with unplugging the drive. Cloud services with version history can also roll files back, but restoring thousands of files that way is slow and not always complete.

For small offices and shops, which ransomware targets more than homes:

- Keep two drives and rotate them: one at the office, one at the owner's home.
- Keep accounting data (Tally, GST records) in that rotation. Losing GST invoices can mean penalties, not just inconvenience.
- Do not use the same admin password on every office PC.
- Keep Windows supported and updated; see [Windows 10 after end of support](../windows/windows-10-end-of-support-options.md).

## 15. If you lose access to your cloud account

A locked Google or Apple account can feel like losing everything at once. Prevent it:

- Keep the recovery phone number and email current.
- Store recovery codes on paper.
- Add a second passkey or security key.
- Never reuse the cloud account's password anywhere.

If it happens:

1. Use only the official account recovery page. Search results and social media "helpers" are often scams.
2. Try recovery from a device and network you have used before; that helps the provider recognise you.
3. Answer recovery questions as fully as you can.
4. While you wait, your home drive copy is your lifeline. This is the moment it pays for itself.

The full account protection plan is in [Account security in India](../../privacy-and-security/passwords-and-passkeys/account-security-india-guide.md).

## 16. Important documents: DigiLocker plus your own copy

Many Indian documents now exist in two forms: the paper original and a digital copy issued by the department itself.

- **DigiLocker** holds documents issued directly by departments, such as driving licences, vehicle registration, some marksheets and Aadhaar. Documents issued into DigiLocker by the issuing department are treated as equivalent to originals under the Information Technology rules for digital lockers, and many offices accept them.
- **Your own scans** cover everything DigiLocker does not: property papers, insurance policies, medical records, rent agreements, old certificates.

A sensible approach:

1. Pull every document DigiLocker can fetch for each family member.
2. Scan the rest at 150 to 200 dpi in grayscale, as in [Compress and merge PDFs for portal uploads](../../productivity-and-accessibility/pdf-and-documents/compress-merge-pdf-for-uploads-india.md).
3. Store the scans in the `Documents` folder of the family drive and in one cloud folder.
4. Encrypt that folder, or keep it in an encrypted archive, because it is the most sensitive part of the backup.
5. Keep paper originals in one fireproof or waterproof pouch, and tell one other family member where it is.

For estate planning and nominee details, which are a legal and money topic, see the family and banking hubs.

## 17. Backups for parents and older relatives

Older relatives often have the most precious photos and the least patience for settings. Make it automatic and check it for them.

- **Turn on backup once, then leave it.** Set up Google Photos or iCloud Photos and the device backup on their phone. Choose Wi-Fi-only backup if their mobile data is limited.
- **Free up storage for them.** Full phones stop backing up. Clear WhatsApp forwards and duplicate videos every few months, after checking the backup.
- **Share an album with yourself.** A shared family album means their best photos also sit in your account, which is a second cloud copy.
- **Add their photos to the family drive** during your own monthly routine.
- **Keep their account recovery current.** Add your number or email as a recovery option where they agree, and keep their recovery codes in a sealed envelope.
- **Visit check.** On each visit, open their backup settings and look at the last backup date. It takes one minute.

Explain the scam risk too: a caller who offers to "help back up your phone" and asks for a code or a remote-access app is a fraudster. See [Online fraud and scams in India](../../scams-and-fraud/reporting-and-recovery/online-fraud-scams-india-guide.md).

## 18. India vs the world

- **Cloud first, everywhere.** Most countries now rely on Google and Apple cloud backups, and the same advice applies.
- **India's twist: storage is the bottleneck, not price per se.** Many Indian families run on phones with 64 GB to 128 GB, share one Google account's storage across Gmail, Photos and WhatsApp, and fill it within a year or two. That makes a family drive copy and a shared family plan more useful here.
- **Repair culture.** Independent repair shops are common in India and often reset phones. A pre-repair backup habit matters more than in countries where repairs are mostly by appointment at brand stores.

## 19. Common questions

**Is Google Drive sync a backup?**
Partly. Drive keeps deleted files in the bin for a while and keeps some version history, but a file you delete and empty from the bin is gone. A monthly drive copy covers that gap.

**Do I need to back up apps?**
No. Apps reinstall from the store. Back up the data: photos, chats, documents and your password vault.

**My external drive is old. Is it safe?**
Drives fail with age. Check that files open, and replace a drive that makes clicking noises, disconnects or is much slower than before. Keep two copies if the drive is the only home copy.

## Related guides and tools

- [Move to a new phone without losing anything](move-to-new-phone-without-losing-data-india.md)
- [Windows 10 after end of support: your options](../windows/windows-10-end-of-support-options.md)
- [Lost or stolen phone in India: block it on CEIR](../../privacy-and-security/phone-and-pc-hardening/lost-or-stolen-phone-india-ceir.md)
- [Self-host file sync and photo backup](../../developer-and-web/docker-and-homelab/self-host-file-sync-photo-backup.md)
- [Account security in India](../../privacy-and-security/passwords-and-passkeys/account-security-india-guide.md)
- [Turn an old laptop into a home server](../../developer-and-web/docker-and-homelab/old-laptop-home-server-india-guide.md)

[Merge scanned documents into one PDF before you back them up, on your device](https://oriz.in/tools/files/merge-pdf/)<!-- tool: tools/files merge-pdf label -->

[Shrink large photos for sharing while keeping the originals in your backup](https://oriz.in/images/compress/)<!-- tool: images compress label -->

## What changed from the old posts

- Restic, Cloudflare R2 and backup scripting from the old home-server series now live in the home-server posts. This guide is the family-level version.
- The rest is new.
