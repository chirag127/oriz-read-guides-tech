---
title: "Move to a new phone without losing anything: Android, iPhone, WhatsApp, UPI and bank apps"
description: "A step-by-step checklist for switching phones in India: what to back up first, how to move from Android to Android, iPhone to iPhone or across platforms, how to carry WhatsApp chats, authenticator codes, UPI and bank apps, and how to wipe and sell the old phone safely."
slug: move-to-new-phone-without-losing-data-india
hub: tech
category: devices-and-apps
subcategory: backups-and-migration
tags: [new-phone, phone-transfer, android-to-iphone, iphone-to-android, whatsapp-transfer, upi, esim, factory-reset, sell-old-phone]
type: supporting
tldr: "Before you touch the new phone, check four things on the old one: the Google or Apple account backup date, the WhatsApp backup date, your authenticator app backup, and that you know your Google or Apple password. Use the built-in transfer (cable or Wi-Fi) on the same platform, or Google's and Apple's switching tools across platforms. Move WhatsApp with its own chat transfer. Re-register UPI and bank apps on the new phone; they bind to the SIM and device, so expect an SMS check and sometimes a cooling period. Keep the old phone for a week, then remove your accounts, factory reset it and only then sell it."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://support.google.com/android/answer/6193424
  - https://support.apple.com/en-in/108344
  - https://support.apple.com/en-in/105020
  - https://faq.whatsapp.com/1398479047599224
  - https://faq.whatsapp.com/481135090640375
  - https://pib.gov.in/Pressreleaseshare.aspx?PRID=2029389
---

## In short

- **Back up first, switch second.** Confirm the cloud backup, WhatsApp backup and authenticator backup on the old phone before you start.
- **Same platform is easy.** Android to Android and iPhone to iPhone have built-in transfer by cable or Wi-Fi.
- **Cross-platform works too.** Google's and Apple's own switching tools move contacts, photos and messages. WhatsApp has its own transfer.
- **Money apps need re-registration.** UPI and bank apps bind to your SIM and device. Expect an SMS check and sometimes limits for the first day.
- **Do not sell the old phone too soon.** Keep it a week, then remove accounts, factory reset, and only then hand it over.

This post goes deeper on one part of [Back up your phone and computer: the 3-2-1 guide](backup-phone-and-computer-india-guide.md).

## Step 0: the ten-minute check on the old phone

| Check | Where | Why |
| --- | --- | --- |
| Google or Apple account backup date is today | Settings, Google, Backup / Settings, your name, iCloud | Moves apps, settings and messages |
| Photo backup finished | Google Photos or iCloud Photos | Photos are not in the device backup on Android |
| WhatsApp backup date is today | WhatsApp, Settings, Chats, Chat backup | Chats are separate from the phone backup |
| Authenticator codes backed up or exportable | Your authenticator app | Losing them can lock you out of accounts |
| You know your Google or Apple password and have a second factor | Try signing in on a computer | The new phone will ask for it |
| You know your WhatsApp two-step PIN | WhatsApp, Settings, Account | WhatsApp asks for it on the new phone |
| Note your UPI apps and linked banks | Each UPI app | You will set them up again |

If any check fails, fix it now. Most lost data during a phone change comes from skipping this step.

## Step 1: move the SIM or set up eSIM

- **Physical SIM**: move it to the new phone. If the sizes differ, ask your operator for a replacement SIM.
- **eSIM**: transferring or downloading an eSIM is a SIM replacement in the telecom system. Under Department of Telecommunications instructions, a replaced SIM gets no SMS for 24 hours.

> [!WARNING]
> **Plan around the 24-hour SMS block**
>
> If your new phone needs a new SIM or eSIM, you may not get bank OTPs for a day. Make important payments before you switch, keep bank alerts on email too, and do not panic when OTPs stop. This block exists to slow down SIM swap fraud. See [SIM swap fraud in India](../../scams-and-fraud/sim-swap-and-otp/sim-swap-fraud-india.md).

## Step 2: transfer the data

### Android to Android

1. Turn on the new phone and connect to Wi-Fi.
2. When asked, choose to copy apps and data from your old phone. Use a cable if you have one; it is faster and more reliable.
3. Sign in to your Google account and approve on the old phone.
4. Pick what to copy: apps, contacts, messages, photos, settings.
5. Some brands add their own tool (Samsung Smart Switch and similar). They work too and can carry brand-specific settings.

### iPhone to iPhone

1. Keep both phones close. Use **Quick Start** on the new iPhone.
2. Choose to transfer directly from the old iPhone, or restore from iCloud backup.
3. Keep both phones charging and nearby until it finishes.

### Android to iPhone

1. On the new iPhone, during setup, choose **Move Data from Android**.
2. On the Android phone, install Apple's **Move to iOS** app from the Play Store and enter the code shown on the iPhone.
3. It moves contacts, messages, photos, videos, mail accounts, calendars and some free apps.

### iPhone to Android

1. On the new Android phone, during setup, choose to copy data from an iPhone. Many phones support a cable from iPhone to Android.
2. Sign in to your Google account. Turn off iMessage on the old iPhone (Settings, Messages) so SMS from iPhone users reach your new phone.

```mermaid
flowchart TD
  A["Old phone ready<br/>(backups checked)"] --> B{"Same platform?"}
  B -- "Android to Android" --> C["Built-in copy by cable or Wi-Fi"]
  B -- "iPhone to iPhone" --> D["Quick Start or iCloud restore"]
  B -- "Android to iPhone" --> E["Move to iOS app"]
  B -- "iPhone to Android" --> F["Android setup: copy from iPhone"]
  C --> G["WhatsApp transfer"]
  D --> G
  E --> G
  F --> G
  G --> H["Authenticator, UPI and bank apps"]
  H --> I["Keep old phone 1 week, then wipe"]
```

## Step 3: WhatsApp

WhatsApp chats need their own step.

- **Same platform**: restore from your Google Drive (Android) or iCloud (iPhone) backup when you verify your number, or use WhatsApp's chat transfer with both phones nearby.
- **Across platforms**: WhatsApp supports moving chats between Android and iPhone through its own transfer flow during setup. Follow WhatsApp's current help steps, because the details change with versions.
- **Two-step PIN**: you will need it when you verify your number.
- **Old phone**: once the new phone verifies your number, WhatsApp signs out on the old one.

On Android, WhatsApp backups count against your Google storage. If the backup stopped because storage was full, transfer directly between phones instead.

## Step 4: authenticator codes

If your authenticator syncs to your account (Google Authenticator can sync to your Google account; Microsoft Authenticator uses cloud backup), sign in on the new phone and check that codes appear. If it does not sync, use its export or transfer feature while the old phone still works.

Test codes for your three most important accounts on the new phone before wiping the old one. More in [Two-factor authentication in India](../../privacy-and-security/two-factor-and-recovery/two-factor-authentication-guide-india.md).

## Step 5: UPI, bank and wallet apps

Money apps do not move like other apps. They bind to your SIM, your phone and sometimes the phone's hardware security.

1. Install each bank and UPI app from the official store. Check the developer name.
2. Verify your mobile number. The app usually sends an SMS from the phone to the bank, so the SIM must be in the new phone and SMS must work.
3. Set up UPI with your debit card details or Aadhaar-based OTP, as the app asks, and set or confirm your UPI PIN.
4. Expect cooling periods. Some banks limit transfers, or new payees, for a while after a new device registration. This is a safety feature.
5. On the old phone, deregister UPI or uninstall the apps once the new phone works.

> [!NOTE]
> **Nobody needs your OTP to help you switch**
>
> If someone calls to "help you activate UPI on your new phone" and asks for an OTP, it is a scam. Only you set up your apps, on your phone, from the official store.

## Step 6: everything else

- **Two-factor sign-ins**: sign in to email, social and shopping apps and approve on the new phone.
- **Find My Device / Find My**: check the new phone appears.
- **Screen lock and SIM PIN**: set them on day one.
- **DigiLocker, Aadhaar app, mParivahan, IRCTC**: sign in again; most use OTP.
- **Smartwatch and earbuds**: pair them with the new phone; some watches need a reset to move to a new phone.

## Step 7: wipe and sell the old phone

Wait about a week. You will find something you forgot.

1. Check once more that photos, WhatsApp and documents are on the new phone or in your backups.
2. **Remove your accounts**: sign out of Google account (Settings, Accounts) or Apple Account (Find My must be off). Without this, the theft protection lock stays on and the buyer cannot use the phone, or worse, you remain linked to it.
3. Remove the SIM and any memory card.
4. **Factory reset** from Settings.
5. Note the IMEI (dial `*#06#`) and keep the bill and the IMEI record. If you sell to a stranger, keep a simple sale note with the buyer's name and ID copy, date and IMEI. This protects you if the phone is later used in a crime.
6. Recycle a phone you will not sell through an authorised e-waste collector or the brand's take-back programme.

## India vs the world

Phone switching tools are global and work the same way in India. Two things are more Indian: the 24-hour SMS block after a SIM replacement, and the number of money apps that rebind to the SIM. In many countries banking apps rebind through email or the app itself; in India, plan your switch around SMS.

## Common questions

**Can I move my UPI PIN to the new phone?**
You set it up again in the new app. Your UPI PIN for a bank account stays the same unless you choose to reset it.

**My new phone has no SIM slot, only eSIM. Is that safer?**
It stops someone stealing the plastic SIM from your phone. It does not stop SIM swap fraud through the operator. The same precautions apply.

**What about dual SIM?**
Keep the SIM linked to your bank accounts in the phone you carry daily. Banks send OTPs to the registered number only.

## Related

- [Back up your phone and computer: the 3-2-1 guide](backup-phone-and-computer-india-guide.md)
- [Two-factor authentication in India](../../privacy-and-security/two-factor-and-recovery/two-factor-authentication-guide-india.md)
- [Lost or stolen phone in India: block it on CEIR](../../privacy-and-security/phone-and-pc-hardening/lost-or-stolen-phone-india-ceir.md)
- [How to pick a 5G phone in India](../../phones-and-wearables/phones-15000-to-30000/how-to-pick-a-5g-phone-in-india.md)

## What changed from the old posts

This is a new post. It replaces no older article.
