---
title: "Windows 10 after end of support: Extended Security Updates, upgrading to Windows 11, or switching to Linux"
description: "Windows 10 stopped getting regular security updates on 14 October 2025. This guide explains what that means, how the consumer Extended Security Updates programme works and when it ends, how to check if your PC can run Windows 11, and the realistic options for older PCs in Indian homes and small offices."
slug: windows-10-end-of-support-options
hub: tech
category: devices-and-apps
subcategory: windows
tags: [windows-10, windows-11, end-of-support, extended-security-updates, esu, tpm-2, linux, old-pc, upgrade]
type: supporting
tldr: "Windows 10 reached end of support on 14 October 2025. Your PC still works, but without updates it slowly becomes unsafe for banking, email and browsing. Microsoft's consumer Extended Security Updates (ESU) programme gives security updates to enrolled Windows 10 PCs until 12 October 2027. Outside the European Economic Area, you enrol free by syncing settings with Windows Backup, or by redeeming 1,000 Microsoft Rewards points, or with a one-time payment of about 30 US dollars in local currency. If your PC meets Windows 11's requirements (TPM 2.0, Secure Boot, a supported processor, 4 GB RAM and 64 GB storage), the upgrade is free. For older PCs, ESU buys time; a lightweight Linux distribution or a ChromeOS Flex install can keep them useful after that."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://www.microsoft.com/en-us/windows/end-of-support
  - https://www.microsoft.com/en-us/windows/extended-security-updates
  - https://support.microsoft.com/en-us/windows/windows-10-consumer-extended-security-updates-esu-program-33e17de9-36b3-43bb-874d-6c53d2e4bf42
  - https://www.microsoft.com/en-us/windows/windows-11-specifications
  - https://learn.microsoft.com/en-us/lifecycle/faq/extended-security-updates
  - https://support.google.com/chromeosflex/answer/11513094
---

## In short

- **End of support was 14 October 2025.** Windows 10 no longer gets regular security or feature updates, or free technical help.
- **Consumer ESU runs to 12 October 2027.** Enrolled Windows 10 PCs get critical and important security updates until then, per Microsoft's ESU page checked on the date above.
- **Enrolling can be free.** Outside the EEA: sync your settings with Windows Backup, or redeem 1,000 Microsoft Rewards points, or pay a one-time fee of about USD 30 in local currency plus tax. You need a Microsoft account.
- **Windows 11 is free if your PC qualifies.** Check with the PC Health Check app.
- **Old but working PC?** Use ESU now, and plan a move to Windows 11, Linux or ChromeOS Flex before October 2027.

This post is part of the [Account security in India](../../privacy-and-security/passwords-and-passkeys/account-security-india-guide.md) guide's device section.

## What end of support actually means

Your PC keeps working. Files stay. Apps keep opening. What stops is the stream of fixes for newly found security holes. Over months, attackers learn more holes that will never be patched on unprotected Windows 10.

| Still works | Gets riskier over time |
| --- | --- |
| Office documents, printing, offline apps | Browsing, email, online banking |
| Old games and software | Opening files from strangers |
| | Some browsers and apps eventually drop Windows 10 support |

For a PC that is used for net banking, UPI on the web, tax filing or work email, running without security updates is a bad idea.

## Your options at a glance

```mermaid
flowchart TD
  A["Windows 10 PC"] --> B{"Meets Windows 11<br/>requirements?"}
  B -- "Yes" --> C["Upgrade to Windows 11 free"]
  B -- "No" --> D["Enrol in consumer ESU<br/>(updates to 12 Oct 2027)"]
  D --> E{"Before Oct 2027"}
  E --> F["Replace the PC"]
  E --> G["Install Linux"]
  E --> H["Install ChromeOS Flex"]
  E --> I["Keep offline only<br/>(no banking, no email)"]
```

## Option 1: upgrade to Windows 11

### Check the requirements

Microsoft's minimum specifications for Windows 11 include:

| Part | Minimum |
| --- | --- |
| Processor | 1 GHz or faster, 2 or more cores, on Microsoft's supported CPU list |
| RAM | 4 GB |
| Storage | 64 GB |
| Firmware | UEFI, Secure Boot capable |
| Security chip | TPM version 2.0 |
| Graphics | DirectX 12 compatible with WDDM 2.0 driver |

The CPU list and TPM 2.0 are what usually rule out older PCs. Roughly, many Intel 8th generation and newer, and AMD Ryzen 2000 series and newer, processors are on the list. Check your exact model with Microsoft's **PC Health Check** app.

### Common fixes before you give up

- **TPM is off, not missing.** Many PCs from 2017 onwards have firmware TPM (Intel PTT or AMD fTPM) that is switched off in the BIOS. Turning it on can make the PC pass.
- **Secure Boot is off.** Same: turn it on in the BIOS. Your disk may need to use GPT instead of MBR; Windows has a built-in `mbr2gpt` tool, but take a full backup first.
- **Storage is too small or a slow hard disk.** A cheap SATA SSD upgrade often makes an old laptop feel new, and helps whatever you do next.

### Before upgrading

1. Back up your files. See [Back up your phone and computer](../backups-and-migration/backup-phone-and-computer-india-guide.md).
2. Note your Wi-Fi password, printer model and any licensed software keys.
3. Run the upgrade from **Settings, Windows Update** when it is offered.

> [!WARNING]
> **About bypassing the requirements**
>
> You will find guides that install Windows 11 on unsupported PCs. Microsoft warns that such PCs are not entitled to updates and may stop receiving them. For a family PC used for banking, that defeats the point. Treat it as a hobby project, not a security plan.

## Option 2: enrol in consumer ESU

ESU gives your Windows 10 PC monthly critical and important security updates until **12 October 2027**. It does not add features or support.

### Requirements

- Windows 10 version 22H2 with the latest updates installed.
- A Microsoft account administrator on the PC. A local account must sign in with a Microsoft account to enrol.

### How to enrol

1. Open **Settings, Update and Security, Windows Update**.
2. Look for the **Enroll now** link for Extended Security Updates.
3. Choose one of the options Microsoft offers for your region. Outside the EEA, these are:
   - **Free**: turn on syncing of your PC settings with Windows Backup.
   - **Microsoft Rewards**: redeem 1,000 points.
   - **One-time purchase**: about USD 30 in local currency plus tax.
4. Finish, then check Windows Update again for ESU updates.

The free option is enough for most home users. One enrolment can cover several PCs on the same Microsoft account, within Microsoft's current limits. Check the ESU page for the latest terms.

> [!NOTE]
> **Dates moved during the programme**
>
> Older articles and forum answers say consumer ESU ends in October 2026. Microsoft's own ESU page, checked on 11 December 2026, says coverage runs through 12 October 2027. Trust the official page and recheck before planning around it.

Businesses with Windows 10 Pro or Enterprise in an organisation buy commercial ESU, with separate terms and prices. Small offices that use personal Microsoft accounts on each PC can usually use the consumer route.

## Option 3: Linux for an old PC

A lightweight Linux distribution can give a 10-year-old laptop many more years of safe browsing, documents and video calls.

| Distribution type | Examples | Good for |
| --- | --- | --- |
| Windows-like and easy | Linux Mint, Zorin OS | Families moving from Windows |
| Very light | Lubuntu, Xubuntu, Linux Mint Xfce | 4 GB RAM laptops |
| Mainstream | Ubuntu, Fedora | Students and developers |

Before you switch:

- Try it from a USB stick first. Most distributions run "live" without installing.
- Check your must-have software. Microsoft Office desktop apps do not run natively; LibreOffice and web Office do. Tally, some government utilities and DSC token drivers may need Windows.
- Check printers and scanners on the distribution's hardware list.
- Most Indian government portals and banks work in Firefox or Chrome on Linux.

If you want to keep the laptop running 24 hours as a home server instead, see [Turn an old laptop into a home server](../../developer-and-web/docker-and-homelab/old-laptop-home-server-india-guide.md).

## Option 4: ChromeOS Flex

Google's ChromeOS Flex installs on many older PCs and Macs and turns them into Chromebook-like machines with automatic updates. It suits a PC used only for a browser, email, video and Google Docs. Check Google's certified models list first, and remember that it wipes the disk.

## Option 5: replace the PC

If the PC is very old, slow even after an SSD, or the battery is swollen, replacing it may make sense. Before buying:

- Read [How to pick a laptop in India](../../computers-and-home-tech/laptops/laptop-buying-guide-india.md) for the specs that matter.
- Compare EMI offers honestly: [The true cost of no-cost EMI](../../smart-buying-india/emi-cards-and-cashback/no-cost-emi-true-cost-india.md).
- Recycle the old PC through an authorised e-waste channel after wiping it.

## What not to do

- Do not keep using unpatched Windows 10 for net banking after ESU ends.
- Do not download "Windows 11 activator" or cracked tools. They are a top malware source.
- Do not disable Windows Defender to "speed up" an old PC.

## India vs the world

The options are the same worldwide, except that ESU enrolment terms in the European Economic Area differ slightly. What is different in India is how many PCs in homes, shops and cybercafés still run Windows 10 on older hardware, and how often those PCs are used for tax filing, GST and banking. That makes ESU enrolment, done today, the single most useful step for many Indian users.

## Common questions

**Will my Windows 10 licence still activate?**
Yes. Activation continues. Only updates and support stopped.

**Does Microsoft 365 or Office still work?**
Microsoft has said Microsoft 365 apps get security updates on Windows 10 for a limited period after end of support. Check Microsoft's current Office lifecycle notes; plan your move anyway.

**Can I go back from Windows 11 to Windows 10?**
For about 10 days after upgrading, Windows offers a rollback in Settings. After that you need a clean install.

## Related

- [Back up your phone and computer](../backups-and-migration/backup-phone-and-computer-india-guide.md)
- [Account security in India](../../privacy-and-security/passwords-and-passkeys/account-security-india-guide.md)
- [Turn an old laptop into a home server](../../developer-and-web/docker-and-homelab/old-laptop-home-server-india-guide.md)
- [How to pick a laptop in India](../../computers-and-home-tech/laptops/laptop-buying-guide-india.md)

## What changed from the old posts

New post. The old home-server series tuned Windows 10 and 11 for server use; that advice is now in the home-server guide.
