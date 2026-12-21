---
title: "Lost or stolen phone in India: block it on CEIR, protect your money and accounts, and get it back"
description: "What to do in the first hour after losing a phone in India: lock and locate it, block the SIM, protect UPI and bank apps, file a police complaint, block the IMEI on Sanchar Saathi CEIR, unblock it if it is found, and check a second-hand phone before you buy it."
slug: lost-or-stolen-phone-india-ceir
hub: tech
category: privacy-and-security
subcategory: phone-and-pc-hardening
tags: [lost-phone, stolen-phone, ceir, sanchar-saathi, imei, find-my-device, upi-block, kym, second-hand-phone]
type: supporting
tldr: "First, from another device, lock and locate the phone with Google Find My Device or Apple Find My. Second, call your operator to block the SIM and get a replacement on the same number, and call your bank to block UPI and cards. Third, file a police complaint, online in many states, and keep the complaint number. Then block the handset's IMEI on the CEIR service of Sanchar Saathi, which stops it working on Indian networks and helps police trace it. If the phone is found, unblock it on the same portal. Before buying a used phone, check its IMEI with the KYM service by sending KYM followed by the 15-digit IMEI to 14422."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://sancharsaathi.gov.in/
  - https://ceir.sancharsaathi.gov.in/HelpDocuments/English/CEIR_Mobile_User_Manual_English_v03.pdf
  - https://support.google.com/android/answer/6160491
  - https://support.apple.com/en-in/guide/iphone/iph09b0d5d6e/ios
  - https://www.rbi.org.in/commonperson/English/scripts/Notification.aspx?Id=2336
  - https://cybercrime.gov.in/
---

## In short

- **Act from another device within the hour.** Lock and locate the phone, then block the SIM and your money apps.
- **Block the SIM, not the number.** Your operator blocks the old SIM and issues a replacement on the same number. Expect no SMS for 24 hours on the new SIM.
- **Block UPI and cards.** Call your bank or use net banking from a computer. Banks can deregister UPI on a lost device.
- **File a police complaint.** Many states accept lost-phone reports online. You need the complaint number for CEIR.
- **Block the IMEI on CEIR** at Sanchar Saathi. The phone then stops working on Indian networks, and police can trace it if someone tries.
- **Buying second hand?** Check the IMEI with KYM first.

This post is part of [Account security in India](../passwords-and-passkeys/account-security-india-guide.md).

## Glossary

- **IMEI**: the 15-digit number that identifies a handset. Dual-SIM phones have two. Find it on the box, the bill, or by dialling `*#06#`.
- **CEIR**: the Central Equipment Identity Register, run by the Department of Telecommunications. It can block a handset's IMEI on all Indian networks.
- **Sanchar Saathi**: DoT's citizen portal and app for CEIR, TAFCOP (connections in your name), Chakshu (fraud reports) and KYM.
- **KYM**: Know Your Mobile, a check of whether an IMEI is genuine, blacklisted or already in use.

## The first hour

```mermaid
flowchart TD
  A["Phone missing"] --> B["Call it; check nearby"]
  B --> C["Another device: Find My Device / Find My<br/>lock, show message, locate"]
  C --> D["Call operator: block SIM,<br/>request replacement"]
  D --> E["Call bank(s): block UPI,<br/>cards, net banking if needed"]
  E --> F["Change email password,<br/>sign out of the lost phone"]
  F --> G["Police complaint<br/>(online or station)"]
  G --> H["Block IMEI on CEIR<br/>(Sanchar Saathi)"]
```

### 1. Lock and locate

- **Android**: open Google's Find My Device on a computer or another phone, sign in to your Google account. You can ring the phone, see its location, lock it with a message and a number to call, or erase it.
- **iPhone**: use Find My on icloud.com or another Apple device. Mark it as lost, which locks it and shows your message.

Do not erase straight away if there is a chance of getting it back; erasing can stop you seeing its location. Erase if you are sure it is stolen and it holds sensitive data.

> [!WARNING]
> **Do not go after the phone yourself**
>
> If the location shows a stranger's address, share it with the police. Do not go there alone.

### 2. Block the SIM

Call your operator's official helpline from another phone, or visit a company store with ID. Ask them to:

- block the SIM at once, and
- issue a replacement SIM on the same number.

Keep the request number. After the replacement, SMS stays barred for 24 hours, so OTPs will not arrive that day. That rule protects you if a thief tries a SIM swap, and it is another reason to keep bank alerts on email.

### 3. Protect your money

Call each bank's official number, or use net banking from a computer, to:

- block or deregister UPI on the lost device,
- block debit and credit cards if they were in a phone case or saved in a wallet app,
- check for any transactions in the last hours.

Under RBI's customer liability rules, how fast you report a fraudulent transaction affects how much you can lose. If money has moved, report it to the bank in writing the same day and to **1930** or **cybercrime.gov.in**.

### 4. Protect your accounts

From a computer:

- change your main email password and sign out of the lost phone in the account's device list,
- remove the phone from WhatsApp linked devices if you can, and set a two-step PIN if you had none,
- sign out of social apps and shopping apps through their security pages.

A screen lock buys you time, but do not rely on it alone.

## Filing the police complaint

You need a police complaint (FIR or lost report) before blocking the IMEI on CEIR.

- Many state police websites have an online "lost article" or "lost mobile" report. Some states route this through their citizen portal or app.
- If not, go to the police station of the area where it was lost.
- Note: the complaint number, police station, district and date. You will enter these on CEIR.
- Keep a copy of the bill or box with the IMEI. If you have neither, your operator or the brand may help you find the IMEI from records.

## Blocking the IMEI on CEIR

1. Open Sanchar Saathi (`sancharsaathi.gov.in`) or the Sanchar Saathi app. Type the address yourself.
2. Choose **Block Your Lost / Stolen Mobile Handset**.
3. Enter the mobile number(s) used in the phone, IMEI(s), brand and model, the place and date of loss, the police complaint details, and your ID details.
4. Upload the police complaint copy and the bill, if asked.
5. Give a mobile number for OTP. This can be your replacement SIM on the same number, once it works, or another number.
6. Submit and note the **request ID**.

Once blocked, the handset will not work on Indian networks with any SIM. If someone inserts a SIM, the system can alert police.

| Detail | Where to find it |
| --- | --- |
| IMEI 1 and IMEI 2 | Phone box, bill, `*#06#` before loss, Google account device details for some phones |
| Police complaint number | Online report or station copy |
| Bill | Email from the store, or the box |

## If the phone is found

Go back to Sanchar Saathi, choose **Unblock Found Mobile**, enter the request ID and mobile number, and verify with OTP. The handset works again on networks after the unblock is processed. Also tell the police so they can close the complaint.

## Buying a second-hand phone: check it first

Stolen phones are sold through local shops and online listings. Before you pay:

1. Ask the seller to dial `*#06#` and show you the IMEI on screen. Match it with the box and bill.
2. Send **KYM &lt;15-digit IMEI&gt;** by SMS to **14422**, or use the Know Genuineness of Your Mobile Handset option on Sanchar Saathi or the app.
3. Check the reply. It should show the brand and model you are buying, and the status should not be blacklisted, duplicate or already in use.
4. Make sure the seller has removed their Google or Apple account, so the phone is not locked to them.
5. Ask for the original bill, or at least a written sale note with the seller's name, ID and the IMEI.

[Check where a 'phone found' link really points before you open it](https://oriz.in/tools/dev/url-encode/)<!-- tool: tools/dev url-encode label -->

## Scams after a lost phone

Criminals target people who just lost a phone.

- **"We found your iPhone" messages** with a link to a fake Apple sign-in page. They want your Apple Account password to unlock the stolen phone. Never sign in from such links.
- **Callers claiming to be police or the operator** asking for your OTP to "unblock" the phone. Real officials do not ask for OTPs.
- **Buyers of found phones** asking you to remove your account "so they can return it". Do not remove your account from a lost phone.

More in [Phishing links and fake bank apps](../../scams-and-fraud/phishing-and-fake-apps/phishing-links-and-fake-bank-apps-india.md).

## Prevention

| Step | Why |
| --- | --- |
| Save your IMEI numbers and the bill in your email | Needed for CEIR and police |
| Turn on Find My Device or Find My | Locate, lock and erase |
| Strong screen lock and SIM PIN | Slows down a thief |
| Bank alerts on email as well as SMS | You still get alerts during the SIM block |
| Low UPI limits | Limits the damage |
| Regular backups | You lose a phone, not your photos. See [the backup guide](../../devices-and-apps/backups-and-migration/backup-phone-and-computer-india-guide.md) |

## India vs the world

India's CEIR is a network-wide IMEI block run by the government, similar in idea to blocklists shared by operators through the GSMA in many countries. The Indian system adds a citizen portal and a public KYM check, which helps buyers of used phones more than in many places. Locating and locking still depend on Google and Apple, as everywhere.

## Common questions

**Can I block the phone without a police complaint?**
The CEIR process asks for police complaint details. File the complaint first; many states allow it online in minutes.

**Will CEIR find my phone?**
CEIR blocks it on networks and helps police trace it if someone uses it. Recovery depends on the police. Many phones are recovered this way, but not all.

**I lost my phone abroad. Does CEIR help?**
CEIR blocks the handset on Indian networks only. Report locally too, and use Find My Device or Find My.

## Related

- [Account security in India: the full guide](../passwords-and-passkeys/account-security-india-guide.md)
- [SIM swap fraud in India](../../scams-and-fraud/sim-swap-and-otp/sim-swap-fraud-india.md)
- [Move to a new phone without losing anything](../../devices-and-apps/backups-and-migration/move-to-new-phone-without-losing-data-india.md)
- [Online fraud and scams in India](../../scams-and-fraud/reporting-and-recovery/online-fraud-scams-india-guide.md)

## What changed from the old posts

New post. It replaces no older article.
