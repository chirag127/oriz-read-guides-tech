---
title: "Lock your Aadhaar biometrics, use masked Aadhaar and Virtual ID: a practical privacy guide"
description: "How to lock and unlock your Aadhaar fingerprint, iris and face authentication on the UIDAI website or the Aadhaar app, when to use a masked Aadhaar or a Virtual ID instead of your number, how to check recent authentications, and what to do if you suspect misuse."
slug: aadhaar-biometric-lock-guide
hub: tech
category: privacy-and-security
subcategory: data-rights-and-laws
tags: [aadhaar, uidai, biometric-lock, masked-aadhaar, virtual-id, myaadhaar, aeps-fraud, privacy]
type: supporting
tldr: "UIDAI lets you lock your Aadhaar biometrics (fingerprint, iris and face) so nobody can use them to authenticate as you until you unlock them. You can do it on the myAadhaar website with an OTP to your registered mobile, or in the official Aadhaar app. Unlock temporarily when you need fingerprint authentication, for example at a ration shop or for some bank KYC, and it locks again on its own. Share a masked Aadhaar, which hides the first eight digits, wherever the full number is not needed, and give a 16-digit Virtual ID instead of the number where it is accepted. If you see an authentication you did not make, lock biometrics, report it to UIDAI on 1947 and, if money moved, to 1930."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://uidai.gov.in/en/authentication
  - https://uidai.gov.in/en/aadhaar-online-services
  - https://uidai.gov.in/en/aadhaar-app-faq
  - https://myaadhaar.uidai.gov.in/
  - https://uidai.gov.in/en/contact-support/have-any-question/1789-faqs/aadhaar-online-services/virtual-id-vid.html
  - https://cybercrime.gov.in/
---

## In short

- **Biometric lock stops fingerprint, iris and face authentication** with your Aadhaar until you unlock it. OTP-based authentication still works.
- **It is free and takes two minutes** on the myAadhaar website or in the official Aadhaar app, using an OTP sent to your registered mobile number.
- **Unlock is temporary.** When you need fingerprint authentication, you unlock for a short window and the lock comes back on its own.
- **Share less.** Use a masked Aadhaar copy, which hides the first eight digits, and a Virtual ID in place of the number wherever it is accepted.
- **Check and report.** Look at your recent authentications, and report anything you did not do to UIDAI on 1947, or to 1930 if money moved.

This post is part of [Account security in India](../passwords-and-passkeys/account-security-india-guide.md).

## Why this matters

Aadhaar is used to authenticate you for bank KYC, SIM cards, ration, pensions, DigiLocker and the Aadhaar Enabled Payment System (AePS), where a fingerprint at a banking agent can withdraw cash from your Aadhaar-linked bank account.

Most people use biometric authentication rarely. Leaving it open all the time gives criminals a path if they ever get a copy of your fingerprint, for example from a lifted print or a misused device at a shop. Locking it closes that path while costing you very little.

## Glossary

- **Authentication**: UIDAI confirming that you are the Aadhaar holder, by OTP, fingerprint, iris or face.
- **Biometric lock**: a setting that blocks all biometric authentication for your Aadhaar.
- **myAadhaar**: UIDAI's official self-service portal at `myaadhaar.uidai.gov.in`.
- **Masked Aadhaar**: a downloadable e-Aadhaar that shows only the last four digits of the number.
- **Virtual ID (VID)**: a temporary, revocable 16-digit number linked to your Aadhaar, which you can give instead of the 12-digit number for many services.
- **AePS**: Aadhaar Enabled Payment System, which lets you withdraw cash or check balance at a banking agent using your fingerprint.

## How to lock biometrics on the website

1. Go to the myAadhaar portal. Type the address yourself; do not use a link from a message.
2. Sign in with your Aadhaar number and the OTP sent to your registered mobile.
3. Open **Lock / Unlock Biometrics**.
4. Read the note, tick the box and choose **Lock**.
5. Confirm. You should see a success message.

```mermaid
flowchart LR
  A["myAadhaar portal"] --> B["Sign in with Aadhaar + OTP"]
  B --> C["Lock / Unlock Biometrics"]
  C --> D["Choose Lock"]
  D --> E["Biometric authentication blocked"]
  E --> F["Need fingerprint? Unlock temporarily"]
  F --> G["Lock returns automatically"]
```

## How to lock biometrics in the app

UIDAI's Aadhaar app has a biometric lock and unlock option. The general flow is:

1. Install the official Aadhaar app from the Play Store or App Store. Check that the publisher is UIDAI.
2. Set up the app with your Aadhaar and the OTP, and set an app PIN.
3. Open the biometric lock option and switch it on.

App screens change between versions, so follow the labels you see. The website path above always works.

## Unlocking when you need it

Some services still need your fingerprint: ration shops under the public distribution system, some bank and SIM KYC, AePS withdrawals and some pension life certificates.

- Before you go, unlock biometrics on the website or app. The unlock is temporary, for a short window.
- Do the authentication.
- The lock comes back on its own after the window. You can also lock it again yourself at once.

> [!NOTE]
> **If authentication fails at the counter**
>
> If a ration shop or bank agent says "biometric failed", your lock may still be on. Unlock it on your phone, wait a minute and try again. Do not hand your phone to the agent to do it for you.

## Masked Aadhaar: share less of your number

A masked Aadhaar is the normal e-Aadhaar PDF, but it shows only the last four digits of your number. Hotels, travel bookings, housing societies and many private forms do not need the full number.

1. On myAadhaar, choose **Download Aadhaar**.
2. Tick **Do you want a masked Aadhaar?**
3. Enter the OTP and download the PDF.
4. The PDF is protected with a password. UIDAI's download page tells you the format, which is based on your name and year of birth.

When you share a photocopy, write the purpose and date across it, such as "For hotel check-in only, 11-12-2026". That makes reuse for another purpose harder.

## Virtual ID: a number you can change

A Virtual ID is a 16-digit number mapped to your Aadhaar. Many services that accept Aadhaar for authentication also accept the VID. Because you can regenerate it, a leaked VID matters less than a leaked Aadhaar number.

- Generate or retrieve your VID on myAadhaar under **VID Generator**.
- You can also get it by SMS from your registered mobile. UIDAI's VID page gives the current SMS format.
- Generate a new one whenever you like. The old one stops working.

## Check where your Aadhaar was used

The myAadhaar portal offers an authentication history service that lists recent authentications made with your Aadhaar: the date, time, type (OTP or biometric) and the agency that asked. Check it once in a while, and always after you lose a document or phone.

Look for:

- biometric authentications on days you did not visit any shop, bank or office,
- agencies you do not recognise,
- many OTP authentications you did not ask for.

## If you suspect misuse

1. **Lock biometrics at once**, if not already locked.
2. **Call UIDAI on 1947** or use the complaint form on the UIDAI website. Note the complaint number.
3. **If money left your bank account**, for example through AePS, call **1930** or file on **cybercrime.gov.in**, and tell your bank in writing the same day.
4. **Check Sanchar Saathi** for mobile connections issued in your name.
5. **Watch your credit report** for loans you did not take.

> [!WARNING]
> **Fake Aadhaar update calls**
>
> UIDAI does not call you to "update KYC", ask for your OTP or ask you to install an app to unlock Aadhaar. Treat any such call as fraud. The full list of common scams is in [Online fraud and scams in India](../../scams-and-fraud/reporting-and-recovery/online-fraud-scams-india-guide.md).

## Keep your mobile number current

Every step above depends on OTPs to your registered mobile. If you changed your number years ago and never updated Aadhaar, you cannot use these services until you update it at an Aadhaar Seva Kendra or enrolment centre. Do it before you need it. And protect that number from SIM swaps: see [SIM swap fraud in India](../../scams-and-fraud/sim-swap-and-otp/sim-swap-fraud-india.md).

## Children and elderly relatives

- Children's biometrics are captured at age 5 and updated at 15. Lock them too; children rarely need biometric authentication.
- For elderly parents who use AePS or need fingerprint authentication for pensions, keep the lock off only if they cannot manage the unlock step. In that case, check their authentication history and bank statements more often.

## India vs the world

Few countries have a single national ID used for so many services and payments. Most countries rely on separate documents and account passwords. That makes Aadhaar's own controls, such as the biometric lock, masked copies and the Virtual ID, unusually important for Indian users. They are your main tools to limit damage if your number or a copy leaks.

## Common questions

**Will locking biometrics stop my bank account or UPI?**
No. UPI uses your UPI PIN, not Aadhaar biometrics. Net banking uses your bank's login. Only services that ask for your Aadhaar fingerprint, iris or face are affected.

**Does the lock stop OTP-based e-KYC?**
No. OTP authentication still works, which is why protecting your mobile number matters.

**I forgot to unlock and I am at the ration shop.**
Unlock on your phone through the website or app, then try again. If you have no phone, the shop may offer another method, but ask the official, not a stranger, for help.

## Related

- [Account security in India: the full guide](../passwords-and-passkeys/account-security-india-guide.md)
- [The DPDP Act and your data rights](dpdp-act-your-data-rights-india.md)
- [SIM swap fraud in India](../../scams-and-fraud/sim-swap-and-otp/sim-swap-fraud-india.md)
- [Photo, signature and PDF size rules for government forms](../../productivity-and-accessibility/govt-form-files/govt-exam-form-photo-signature-size.md)

[Check what a PDF contains before you share an ID copy, on your device](https://oriz.in/tools/files/pdf-to-text/)<!-- tool: tools/files pdf-to-text label -->

## What changed from the old posts

This is a new post. It replaces no older article.
