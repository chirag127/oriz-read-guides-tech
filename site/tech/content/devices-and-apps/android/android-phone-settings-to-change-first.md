---
title: "New Android phone? The 15 settings to change on day one in India"
description: "A step-by-step checklist for a new or reset Android phone in India: screen lock and SIM PIN, theft protection, Google's find-my-phone service, Play Protect, app permissions, installing apps safely, updates, backup, private DNS, spam call filtering, notification privacy and battery settings, with notes on brand skins."
slug: android-phone-settings-to-change-first
hub: tech
category: devices-and-apps
subcategory: android
tags: [android, new-phone, settings, security, privacy, play-protect, sim-pin, backup, private-dns, spam-calls]
type: supporting
tldr: "On a new Android phone, spend 30 minutes on settings before you install your usual apps. Set a 6-digit PIN or longer and fingerprint unlock, add a SIM PIN, turn on Google's theft protection and find-my-phone service, and keep Play Protect on. Leave 'install unknown apps' off for every app, and never install an APK sent on WhatsApp. Turn on automatic system and app updates, turn on backup, hide sensitive notification content on the lock screen, and review camera, location, microphone, contacts and SMS permissions. These steps block most phone theft damage and most app-based fraud in India."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://support.google.com/android/answer/9079129
  - https://support.google.com/android/answer/15146908
  - https://support.google.com/googleplay/answer/2812853
  - https://support.google.com/android/answer/9431959
  - https://support.google.com/android/answer/7664951
  - https://sancharsaathi.gov.in/
---

## In short

- **Lock it well.** A 6-digit PIN or longer, plus fingerprint or face unlock. Add a SIM PIN.
- **Turn on theft protection and find-my-phone.** They make a stolen phone harder to use and easier to locate or erase.
- **Keep Play Protect on, and unknown apps off.** Most fraud apps in India arrive as APK files in chats.
- **Updates on, backup on.** Security patches and a recent backup are your safety net.
- **Review permissions once.** SMS, contacts, location, camera, microphone and accessibility are the sensitive ones.

This post goes deeper on one part of [Back up your phone and computer: the 3-2-1 guide](../backups-and-migration/backup-phone-and-computer-india-guide.md), the main guide for devices and apps, and links to [Account security in India](../../privacy-and-security/passwords-and-passkeys/account-security-india-guide.md).

> [!NOTE]
> **Menu names vary by brand**
>
> The paths below follow stock Android on Pixel phones. Samsung (One UI), Xiaomi (HyperOS), Vivo (Funtouch / OriginOS), Oppo and Realme (ColorOS), and others use similar settings under different names. If a path does not match, use the search bar at the top of Settings.

## Glossary

- **APK**: an Android app file. Installing one from outside the Play Store is called sideloading.
- **Play Protect**: Google's built-in scanner that checks apps for harmful behaviour.
- **SIM PIN**: a code the phone asks for when it restarts or when the SIM moves to another phone.
- **Private DNS**: a setting that sends your phone's name lookups to a DNS provider you choose, encrypted.

## The checklist

### 1. Screen lock

**Settings > Security and privacy > Device unlock > Screen lock.** Choose a PIN of 6 digits or more, or a password. Avoid patterns; they are easy to see over a shoulder and leave smudges. Then add fingerprint or face unlock for convenience.

Set the screen to lock quickly after the display turns off (Settings > Display > Screen timeout, plus the lock delay in screen lock settings).

### 2. SIM PIN

**Settings > Security and privacy > More security and privacy > SIM lock** (or search "SIM lock"). Turn on **Lock SIM card** and change the default PIN. Your operator's default PIN is printed on the SIM card holder; if you enter the wrong PIN three times, you will need the PUK code from the same card or from the operator.

A SIM PIN stops a thief from putting your SIM into another phone to receive your OTPs. More in [SIM swap fraud in India](../../scams-and-fraud/sim-swap-and-otp/sim-swap-fraud-india.md).

### 3. Theft protection

On recent Android versions, Google offers **Theft protection** (search for it in Settings). Features include:

- **Theft Detection Lock**: locks the screen if the phone detects a snatch-and-run motion.
- **Offline Device Lock**: locks the screen if the phone stays offline for a while after being taken.
- **Remote Lock**: lets you lock the phone from a browser using just the phone number.

Availability depends on the Android version and the phone maker. Turn on whatever your phone offers.

### 4. Find-my-phone

Google's find-my-phone service (called **Find Hub**, formerly Find My Device [LIKELY]) lets you ring, lock or erase the phone from another device. Make sure it is on in **Settings > Google > All services > Find My Device / Find Hub**. Samsung also offers its own service.

If the phone is stolen, block it through CEIR: [Lost or stolen phone in India: block it on CEIR](../../privacy-and-security/phone-and-pc-hardening/lost-or-stolen-phone-india-ceir.md).

### 5. Play Protect

Open the **Play Store**, tap your profile picture, then **Play Protect**. Keep scanning on. Turn on "Improve harmful app detection" if offered.

### 6. Keep "install unknown apps" off

**Settings > Apps > Special app access > Install unknown apps.** Every app on the list should say **Not allowed**, especially WhatsApp, Telegram, your browser and file managers.

> [!WARNING]
> **The APK from a chat is the scam**
>
> "Electricity bill update.apk", "RTO challan.apk", "Bank KYC.apk", "Wedding invitation.apk": these files are fraud apps that read your SMS and OTPs. No bank, utility or government office sends apps on WhatsApp. If you already installed one, see [Phishing links and fake bank apps](../../scams-and-fraud/phishing-and-fake-apps/phishing-links-and-fake-bank-apps-india.md).

### 7. System updates

**Settings > System > Software updates.** Install what is waiting, then check that automatic updates are on. Note the **Android security update** date in Settings > About phone. If it is more than a few months old, check for updates again.

### 8. App updates

In the Play Store, **Settings > Network preferences > Auto-update apps**. Choose "Over Wi-Fi only" if your mobile data is limited.

### 9. Backup

**Settings > System > Backup** (or **Google > Backup**). Turn on backup for apps, call history, contacts, device settings and SMS. Photos need a separate setting in your photo app. Free cloud space is limited; the [backup guide](../backups-and-migration/backup-phone-and-computer-india-guide.md) explains how to keep a second copy off the cloud as well.

WhatsApp keeps its own backup: **WhatsApp > Settings > Chats > Chat backup**. Turn on end-to-end encrypted backup and store the password or key safely.

### 10. Permissions

**Settings > Security and privacy > Privacy > Permission manager.** Go through these groups:

| Permission | Who should have it | Warning sign |
| --- | --- | --- |
| SMS | Your default messages app only | Any game, loan app or "utility" |
| Contacts | Phone, messages, WhatsApp | Loan apps, which have been linked to harassment of contacts |
| Location | Maps, delivery and cab apps, "while using" only | Flashlight or wallpaper apps |
| Camera and microphone | Camera, calls, video chat, payment apps that scan QR codes | Apps you rarely open |
| Accessibility (Settings > Accessibility) | Tools you deliberately installed | Any app that asked for it on first launch |
| Device admin apps | Find-my-phone, work profile | Anything else |

Accessibility access lets an app read the screen and tap for you. Fraud apps ask for it to steal OTPs and approve payments.

The **Privacy dashboard** shows which apps used location, camera and microphone in the last day.

### 11. Lock screen notifications

**Settings > Notifications > Notifications on lock screen.** Choose to hide sensitive content. OTPs and bank alerts should not be readable by anyone who picks up your phone.

### 12. Spam and scam call filtering

- In the Google **Phone** app: **Settings > Caller ID and spam**, then turn on spam filtering.
- In **Messages**: **Settings > Protection and safety** for spam protection and scam detection where offered.
- Register on the **Do Not Disturb (DND)** list with your operator by sending `START 0` to `1909`, or through the operator's app, to cut promotional calls and SMS.
- Report fraud calls and messages on Sanchar Saathi's **Chakshu** service.

### 13. Private DNS

**Settings > Network and internet > Private DNS.** Set a provider hostname, such as one from a well-known public DNS service. It encrypts name lookups on every network and can block some malicious domains, depending on the provider. Leave it on "Automatic" if a hostname breaks your office or hotel Wi-Fi sign-in.

### 14. Google account security

On the phone, **Settings > Google > Manage your Google Account > Security**:

- Turn on 2-Step Verification and add a passkey.
- Add a recovery phone and email.
- Remove old devices you no longer use.

Details in [Two-factor authentication in India](../../privacy-and-security/two-factor-and-recovery/two-factor-authentication-guide-india.md).

### 15. Battery and charging

- Turn on **Adaptive battery** and any **charging protection** or "charge to 80 percent" option your phone offers, if you charge overnight.
- Use the original or a BIS-registered charger: [Check BIS registration before you buy](../../phones-and-wearables/smartwatches-and-bands/bis-registration-check-gadgets-india.md).
- Do not leave the phone charging under a pillow or in a hot car.

## Remove the extras

Many phones sold in India come with preinstalled apps and lock-screen ad feeds. You can usually:

- **Uninstall or disable** apps you will not use (Settings > Apps).
- **Turn off lock-screen content feeds** or "glance" style news screens in the lock screen or wallpaper settings.
- **Turn off personalised ads and recommendations** inside the brand's own apps and system settings.
- **Turn off "Install apps from the brand's store" notifications**.

Disabling fewer apps is better than disabling the wrong one; leave anything named "system", "services" or "framework" alone.

## Setting up a phone for parents

Do steps 1, 2, 4, 6, 10 and 12 for them, then:

- Increase text and display size: [Low-vision settings on phone and PC](../../productivity-and-accessibility/accessibility-settings/low-vision-settings-phone-and-pc.md).
- Set a small daily UPI limit, and link only a small spending account.
- Add your number as an emergency contact and turn on emergency SOS.

## India vs the world

Android settings are global. The India-specific parts are the threats: APK fraud apps sent in chats, instant loan apps that misuse contacts, SIM swaps to steal OTPs, and huge volumes of spam calls. That is why permissions for SMS, contacts and accessibility, the SIM PIN, and the DND list matter more here than in many countries.

## Common questions

**Do I need an antivirus app?**
For most people, no. Play Protect, updates, and keeping unknown apps off cover the main risks. Many "cleaner" and "antivirus" apps carry heavy ads.

**Is a pattern lock fine?**
It is better than nothing, but a 6-digit PIN is harder to guess and to see over your shoulder.

**Should I root my phone?**
No, unless you know exactly why. Rooting weakens security and many banking apps refuse to run on rooted phones.

## Related

- [Back up your phone and computer](../backups-and-migration/backup-phone-and-computer-india-guide.md)
- [Move to a new phone without losing data](../backups-and-migration/move-to-new-phone-without-losing-data-india.md)
- [Account security in India](../../privacy-and-security/passwords-and-passkeys/account-security-india-guide.md)
- [Phishing links and fake bank apps](../../scams-and-fraud/phishing-and-fake-apps/phishing-links-and-fake-bank-apps-india.md)

## What changed from the old posts

New post. It replaces no older article.
