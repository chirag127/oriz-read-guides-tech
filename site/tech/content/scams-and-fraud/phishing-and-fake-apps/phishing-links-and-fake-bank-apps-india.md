---
title: "Phishing links and fake bank apps in India: how to check a link, an app or a loan app before you tap"
description: "How phishing SMS, WhatsApp messages and fake websites work in India, how to read a link before you open it, the bank.in domain RBI reserved for banks, how to spot fake banking, UPI and loan apps, RBI's public list of digital lending apps, SEBI's @valid UPI handles, and what to do if you already tapped."
slug: phishing-links-and-fake-bank-apps-india
hub: tech
category: scams-and-fraud
subcategory: phishing-and-fake-apps
tags: [phishing, smishing, fake-apps, apk, bank-in-domain, digital-lending-apps, sebi-valid-upi, chakshu, url-check, play-protect]
type: supporting
tldr: "Most phishing in India arrives as an SMS or WhatsApp message with a deadline: KYC expiry, an electricity disconnection, a parcel on hold, a traffic challan or a reward. Never tap a link in such a message. Open the official app or type the address yourself. Read the real domain, which is the part just before the first single slash; anything before it can be faked. RBI made the bank.in domain available only to banks and asked them to move their websites to it by 31 October 2025. Install apps only from the Play Store or App Store, never an APK sent in a chat. Before using a loan app, check that it appears in RBI's public directory of digital lending apps, live since 1 July 2025. Pay investment intermediaries only to SEBI's @valid UPI handles. If you tapped and entered details, call your bank and 1930 at once."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: true
sensitive: false
sources:
  - https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12837
  - https://rbi.org.in/scripts/BS_PressReleaseDisplay.aspx?prid=60403
  - https://www.pib.gov.in/PressReleasePage.aspx?PRID=2200567
  - https://www.sebi.gov.in/media-and-notifications/press-releases/oct-2025/sebi-rolls-out-validated-upi-handles-and-sebi-check-for-secure-investor-payments_97020.html
  - https://sancharsaathi.gov.in/sfc/
  - https://blog.google/intl/en-in/products/launching-enhanced-fraud-protection-pilot-in-india/
  - https://cybercrime.gov.in/
notAdvice: true
---

## In short

- **The message is the trap.** A deadline, a penalty or a prize, plus a link. Real banks and departments do not work that way.
- **Never tap; go yourself.** Open the official app, or type the address you already know.
- **Read the real domain.** In `https://sbi.bank.in.secure-login.xyz/kyc`, the real domain is `secure-login.xyz`. Everything to the left of it can be faked.
- **Banks now use `.bank.in`.** RBI reserved the `bank.in` domain for banks and asked them to migrate by 31 October 2025.
- **No APKs from chats.** An app file sent on WhatsApp or SMS is the most common way phones get taken over in Indian fraud cases.
- **Check loan and investment apps** against RBI's digital lending app directory and SEBI's `@valid` UPI handles.
- **Tapped already?** Call your bank and **1930** now, then change passwords from a clean device.

This post goes deeper on one part of [Online fraud and scams in India](../reporting-and-recovery/online-fraud-scams-india-guide.md).

## The messages to expect

| Message | What it wants | What is true |
| --- | --- | --- |
| "Your KYC expires today, account will be blocked. Update: link" | Net banking login and OTP | Banks ask you to visit the branch or use the official app for KYC |
| "Electricity will be disconnected tonight, call this officer" | Payment or a remote-access app | Power boards do not disconnect after one SMS from a mobile number |
| "Your parcel is on hold, pay Rs 25 redelivery fee" | Card details | Couriers do not charge tiny fees through random links |
| "Traffic challan pending, pay here" | Card details or an APK | Check challans only on the official Parivahan site you type yourself |
| "You won a reward / cashback / tax refund" | Login, OTP or a "collect" style approval | Refunds come to your account without you entering a PIN |
| "Your SIM will be deactivated in 2 hours" | KYC data, OTP, or an eSIM QR scan | Operators do not deactivate by SMS countdown |
| Job, part-time "task" or trading group invite | Deposits that grow on screen and never come out | Real employers do not ask you to pay |

## How to read a link

A web address has a fixed shape. The part that decides who runs the site is the **registered domain**: the last two or three labels just before the first single `/` after `https://`.

| Link | Real domain | Verdict |
| --- | --- | --- |
| `https://www.onlinesbi.sbi.bank.in/` | `sbi.bank.in` | Bank domain under `bank.in` |
| `https://sbi.bank.in.kyc-update.top/login` | `kyc-update.top` | Fake |
| `https://hdfcbank-kyc.com/` | `hdfcbank-kyc.com` | Fake; brand words in a domain mean nothing |
| `https://bit.ly/3xYz` | hidden | Unknown; do not open money links behind shorteners |
| `https://parivahan.gov.in/` | `parivahan.gov.in` | Government domain |

Rules that hold every time:

- A padlock only means the connection is encrypted. Fake sites have padlocks too.
- Words like `secure`, `kyc`, `verify` or a bank's name inside the address prove nothing.
- Look-alike letters (`rn` for `m`, `0` for `o`) and extra hyphens are common tricks.
- If a message makes you hurry, slow down. Urgency is the tell.

[Break a suspicious link into its parts on your device, without opening it](https://oriz.in/tools/dev/url-encode/)<!-- tool: tools/dev url-encode label -->

### The `.bank.in` domain

In April 2025 RBI told banks to move their websites to the exclusive `.bank.in` domain, with IDRBT as the only registrar, and to finish by 31 October 2025. Only banks can register under it. RBI also announced a `.fin.in` space for other financial entities. It is a useful check: a "bank" site outside `bank.in` deserves suspicion. But criminals can still send you to a fake page with any address, so the habit of typing the address yourself matters more.

```mermaid
flowchart TD
  A["Message with a link"] --> B{"Did you ask for it<br/>in the last minute?"}
  B -- "No" --> C["Do not tap"]
  C --> D["Open the official app<br/>or type the address"]
  B -- "Yes (e.g. a login code you requested)" --> E{"Real domain is the<br/>one you expect?"}
  E -- "No or unsure" --> C
  E -- "Yes" --> F["Continue carefully;<br/>never share OTP or PIN with anyone"]
```

## Fake apps and APK files

An APK is an Android app file. Criminals send one named like "SBI KYC.apk", "Challan.apk" or "Wedding invite.apk". Once installed and given permissions, it can read your SMS, capture OTPs, overlay fake screens on your real bank app, or let the criminal control the phone through accessibility features.

- **Install only from Google Play or the App Store**, and check the developer name and download count.
- **Keep "Install unknown apps" off** for WhatsApp, Telegram, your browser and file managers.
- **Never grant Accessibility access** to anything except a screen reader or a tool you chose yourself.
- **Never install screen-sharing or remote-access apps** at a caller's request.

Google announced an enhanced fraud protection pilot for Play Protect in India that blocks installs of sideloaded apps asking for sensitive permissions often abused in fraud, such as SMS and accessibility. Do not rely on it alone; the safest APK is the one you never open.

> [!WARNING]
> **Already installed an APK from a chat?**
>
> Switch on flight mode at once so it cannot send your OTPs. From another phone, call your bank to block net banking, UPI and cards, and call 1930. Then uninstall the app from Settings, Apps. If it will not uninstall, or it has device admin or accessibility rights, back up photos and factory reset the phone.

## Loan apps: check before you borrow

Illegal loan apps lend small amounts, then harass borrowers with threats and morphed photos sent to contacts. RBI's Digital Lending Directions, 2025 required a **public directory of digital lending apps** on RBI's website, operational since **1 July 2025**. Regulated entities report their apps through RBI's CIMS portal, and the directory lists them.

Before you install a loan app:

1. Search the app's name in RBI's digital lending app directory.
2. Check that the app names the bank or NBFC that actually lends.
3. Read the Key Fact Statement the lender must give, with the annual percentage rate and all fees.
4. Refuse apps that demand access to contacts and photos.

If an app harasses you, report it on cybercrime.gov.in and to Sanchar Saathi's Chakshu, and keep screenshots. The banking hub covers loan rules in depth.

## Investment apps and payments: SEBI's `@valid` handles

From **1 October 2025**, SEBI-registered intermediaries that collect money from investors, such as brokers and mutual funds, use validated UPI handles ending in `@valid`, with a category suffix such as `.brk` for brokers or `.mf` for mutual funds. SEBI also launched **SEBI Check** to verify a UPI ID, QR code or bank account before you pay.

If someone in a WhatsApp or Telegram "trading group" asks you to pay to a normal personal UPI ID or a random bank account, that is a red flag. See [Online fraud and scams in India](../reporting-and-recovery/online-fraud-scams-india-guide.md) for the full investment group playbook.

## Reporting a phishing message

- **Chakshu on Sanchar Saathi**: report fraud calls, SMS and WhatsApp messages, including the sender number and text.
- **Forward to the bank's phishing email**, listed on its official site.
- **cybercrime.gov.in or 1930** if money moved or details were entered.
- **Delete and block** after reporting. Do not reply, even to say "stop".

## If you tapped the link

| What you did | Do now |
| --- | --- |
| Only opened the page | Close it. Clear the browser tab. Usually no harm. |
| Entered net banking username and password | Change the password from the official app or a clean device; call the bank |
| Entered card number, expiry and CVV | Block the card in the bank app; ask for reissue |
| Entered an OTP | Call the bank and 1930 immediately; a transaction may already be in progress |
| Installed an app | See the APK box above |
| Scanned a QR and entered a UPI PIN | You approved a payment. Call the bank and 1930, and report in writing the same day |

Speed matters. Under RBI's customer liability rules, how quickly you report affects how much you can lose.

## India vs the world

Phishing is global, but Indian phishing leans on SMS and WhatsApp, on government-sounding deadlines (challans, electricity, KYC) and on UPI, which moves money in seconds. The countermeasures are also unusually India-specific: the `.bank.in` domain, RBI's lending app directory, SEBI's `@valid` handles and the 1930 helpline that can freeze money in mule accounts if you report fast.

## Common questions

**Is a link safe if it came from a known contact?**
Not by itself. WhatsApp accounts get taken over and used to spread links. Call the person if in doubt.

**What about QR codes on posters?**
A QR code is just a link or a payment request. Check what your UPI app shows before entering a PIN. You never enter a PIN to receive money.

**Can antivirus apps stop this?**
They help with known malware. They do not stop you from typing your details into a fake page. The habit of not tapping is the protection.

## Related

- [Online fraud and scams in India: the full guide](../reporting-and-recovery/online-fraud-scams-india-guide.md)
- [SIM swap fraud in India](../sim-swap-and-otp/sim-swap-fraud-india.md)
- [Account security in India](../../privacy-and-security/passwords-and-passkeys/account-security-india-guide.md)
- [Lost or stolen phone in India](../../privacy-and-security/phone-and-pc-hardening/lost-or-stolen-phone-india-ceir.md)

## What changed from the old posts

The old APK and KYC playbooks are merged into the main fraud guide. This post adds link reading, the `.bank.in` domain, RBI's lending app directory and SEBI's validated UPI handles.
