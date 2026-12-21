---
title: "OTP fraud and account takeover in India: relay calls, fake pages, screen sharing and the first hour"
description: "Why a one-time password that expires in seconds still gets stolen, the three ways criminals harvest OTPs in India (calls, fake pages and apps, number takeover), the screen-sharing takeover that needs no code at all, what a real bank never asks for, and a minute-by-minute plan for the first hour."
slug: otp-fraud-account-takeover-india
hub: tech
category: scams-and-fraud
subcategory: sim-swap-and-otp
tags: [otp-fraud, account-takeover, otp-relay, screen-sharing, remote-access-app, phishing, sim-swap, 1930, rbi-liability, rbi-ombudsman]
type: supporting
tldr: "An OTP expires quickly, but that does not stop a live attacker. The criminal starts a real transaction, your bank sends a real code, and a caller talks you into reading it out or typing it into a fake page within seconds. A screen-sharing or remote-access app skips the code entirely, because the criminal watches you type. No bank, UPI app, courier or police officer ever needs your OTP, PIN, screen or a transfer to a 'safe account'. If you shared a code or installed an app, block cards, UPI and net banking from another phone, call 1930, then change your email password first and remove unknown devices and payees. Report to the bank in writing the same day, because RBI's liability rules count from when you report."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: true
sensitive: false
sources:
  - https://www.rbi.org.in/commonperson/English/scripts/Notification.aspx?Id=2336
  - https://www.rbi.org.in/commonman/English/Scripts/FAQs.aspx?Id=3407
  - https://cms.rbi.org.in/
  - https://cybercrime.gov.in/
  - https://sancharsaathi.gov.in/sfc/
  - https://www.trai.gov.in/sites/default/files/2024-10/Regulation_14032024.pdf
  - https://pages.nist.gov/800-63-4/sp800-63b.html
  - https://consumer.ftc.gov/articles/how-recognize-and-avoid-phishing-scams
notAdvice: true
---

## In short

- **Expiry does not protect you from a live attacker.** The criminal uses the code within the same seconds you receive it.
- **The code is real, the transaction is real.** Only the person asking for it is fake. That is why the OTP message itself looks normal.
- **Three ways in:** a call that asks you to read the code, a fake page or app that asks you to type it, or a takeover of your mobile number.
- **Screen sharing needs no code at all.** A "support" app lets the criminal watch you sign in and act inside your session.
- **Four requests are always a scam:** your OTP or PIN, your card number with CVV, installing a remote-access app, or moving money to a "safe account".
- **First hour:** block from another phone, call 1930, secure email first, remove unknown devices and payees, complain to the bank in writing.

This post goes deeper on OTP theft, one part of [Online fraud and scams in India](../reporting-and-recovery/online-fraud-scams-india-guide.md). The number takeover route is covered in [SIM swap fraud in India](sim-swap-fraud-india.md).

## Glossary

- **OTP**: a one-time password sent by SMS, email or an app to confirm a sign-in or payment.
- **Relay attack**: the criminal starts a transaction and gets you to pass on the code for it while it is still valid.
- **Remote-access app**: software such as AnyDesk, TeamViewer or a screen-share feature that lets another person see or control your phone.
- **Account takeover**: the criminal gets into your account and changes passwords, devices or payees so you cannot stop them.
- **Out-of-band check**: verifying through a channel you open yourself, such as the number on the back of your card, never one given by the caller.

## Why a code that expires still fails

```mermaid
sequenceDiagram
  participant C as Criminal
  participant B as Your bank
  participant V as You
  C->>B: Starts login, payee add or payment with your details
  B->>V: Real SMS: "OTP 482913 to add beneficiary"
  C->>V: On the phone: "Sir, read me the code to stop the block"
  V-->>C: Reads the code aloud
  C->>B: Submits the code within seconds
  B-->>C: Transaction approved
```

Every part of the bank's system worked as designed. The only failure was who received the code. Expiry limits reuse later; it does nothing against someone who is using the code right now.

> [!WARNING]
> **Read the OTP message before anything else**
>
> Indian bank OTP messages usually say what the code is for: "to add beneficiary", "for a transaction of Rs 49,999", "to register UPI on a new device". If the message describes something you did not start, someone else started it. Do not share the code. Call your bank from the number on your card.

## Three harvesting routes

### 1. The call

A caller says they are from the bank, a UPI app, a courier, an electricity board, an investment platform or the police. The script follows a pattern: a problem (KYC expiry, a blocked card, a suspicious payment), a deadline, an offer to fix it, then "the code you just got". The caller often knows your name, bank, card's last four digits or a recent order. That comes from leaks, receipts and earlier calls, not from inside the bank.

### 2. The fake page or app

A link in an SMS or WhatsApp message opens a copy of a bank login page, or an APK file installs a fake bank or "KYC" app. The page collects your user ID, password and the OTP in one go, which gives the criminal everything for a live session. Fake trading apps add invented profits so you do not notice for weeks. See [Phishing links and fake bank apps](../phishing-and-fake-apps/phishing-links-and-fake-bank-apps-india.md) and [Fake trading apps and deepfake investment ads](../job-and-investment-scams/fake-trading-apps-investment-groups-india.md).

### 3. The number takeover

Instead of stealing one code, the criminal moves your mobile number to a SIM or eSIM they hold, so every code goes to them. Indian rules now slow this: SMS is barred for 24 hours on a replaced SIM, and TRAI blocks porting for 7 days after a SIM swap. The sign is a phone that suddenly shows "No service". Details are in [SIM swap fraud in India](sim-swap-fraud-india.md).

Because registered sender IDs for bank SMS are now hard to fake, scam approaches mostly arrive from ordinary mobile numbers, WhatsApp and voice calls. A message from a normal 10-digit number claiming to be your bank is a warning sign in itself.

## Screen sharing: the takeover without a code

The most efficient version needs no code from you. The caller asks you to install a "support" app or to share your screen on a video call, or to grant an app accessibility access. From then on they see your screen: your password as you type it, the OTP as it arrives, your UPI PIN. Some use remote control to add a payee or set up a standing instruction while you think they are "fixing" something.

**No bank, UPI app, telecom operator or government office needs to see or control your screen.** Support that starts with "install this app" is not support.

## What a real institution will never ask for

| Request | Why it is always a scam |
| --- | --- |
| Your OTP, UPI PIN, ATM PIN or net banking password | The bank checks these itself; it never needs to hear them |
| Full card number with expiry and CVV on a call | Only needed by a payment page you opened yourself |
| Installing a remote-access or screen-sharing app | Lets someone else act as you |
| Moving money to a "safe", "RBI" or "verification" account | No such account exists; RBI holds no accounts for individuals |

## The first hour after you shared a code or installed an app

Assume the worst: the criminal may have your password as well as the code. Work from a second phone or a family member's phone if you can.

| Minute | Do this | Why |
| --- | --- | --- |
| 0 | Call your bank on the number on your card or passbook. Block cards, UPI and net banking. If your phone lost network, say so | Stops further debits |
| 5 | Call **1930** or file on **cybercrime.gov.in** with every UTR, amount and time | Money can be put on hold in receiving accounts |
| 10 | If an app was installed: flight mode on, then uninstall it; remove its accessibility and device-admin rights | Cuts the criminal's live access |
| 15 | From a clean device, change your **email** password first, then net banking, UPI PIN and broker passwords | Email resets everything else |
| 20 | Sign out of all sessions; remove unknown devices, payees, mandates and standing instructions | A takeover is access, not one payment |
| 30 | Check broker and demat accounts too; use your broker's voluntary trading account freeze if they were reachable | The same login may reach investments |
| 45 | Send a written complaint to the bank by email or its complaint form. Keep the reference number | Starts the RBI liability clock |
| 60 | Screenshot call logs, SMS, chats and transactions; write down what was said | Your notes are evidence |

## Who carries the loss

RBI's rules on unauthorised electronic transactions decide this. Two things matter most: **where the fault lay** and **how quickly you reported**.

- If the bank's own systems failed, your liability is zero.
- If the breach was elsewhere and you report within three working days, your liability is zero. Between four and seven working days it is capped at Rs 5,000 to Rs 25,000 depending on the account.
- If you shared an OTP or PIN, RBI treats it as negligence, and you carry the loss **until you report**. Losses after your report fall on the bank.

So even if you shared a code, report at once. The caps by account type and the shadow credit timeline are in section 4.1 of [the main fraud guide](../reporting-and-recovery/online-fraud-scams-india-guide.md).

If the bank rejects your complaint or does not reply within 30 days, you can go to the RBI Ombudsman at cms.rbi.org.in under the Reserve Bank – Integrated Ombudsman Scheme, 2026, in force from 1 July 2026. You must file within 90 days after that, and filing is free.

## Make relay attacks harder

- **Use an authenticator app, passkey or security key** wherever a service offers one, especially for email. See [Two-factor authentication in India](../../privacy-and-security/two-factor-and-recovery/two-factor-authentication-guide-india.md).
- **Keep bank alerts on email as well as SMS**, so you still hear about a payee added during a SIM block.
- **Set low daily UPI and card limits**, and keep savings in an account without UPI.
- **Keep "Install unknown apps" off** for WhatsApp, Telegram and your browser.
- **Agree a family rule**: anyone who gets a call about money, KYC or a blocked account hangs up and calls back on an official number.

[Break a suspicious link into its parts on your device before you open it](https://oriz.in/tools/dev/url-encode/)<!-- tool: tools/dev url-encode label -->

## India vs the world

- **United States.** The FTC warns that phishing messages try to get passwords and codes, and says never to share a verification code with anyone who contacts you. NIST's digital identity guidance treats SMS codes as a restricted method because of interception and SIM swap risk.
- **European Union and UK.** Many banks approve payments inside their own app rather than by SMS, which makes a relayed SMS code less useful.
- **India.** SMS OTP is still the main second step for many banks, and UPI moves money in seconds. That makes "never share a code" and fast reporting to 1930 more important here than in most countries.

## Common questions

**The caller knew my card's last four digits. Are they really from the bank?**
No. Those details leak through receipts, statements and breaches. Knowing them proves nothing. Hang up and call the number on your card.

**I typed the OTP but cancelled the call before anything happened. Am I safe?**
Not necessarily. The criminal may have used the code already. Check for new payees, devices and debits, change your password and tell your bank.

**Can someone take money just by knowing my OTP, without my password?**
Usually they need both, but a fake page collects both at once. If you typed your password into a link from a message, treat both as stolen.

**Is it safe to share my screen with my own bank on a video KYC call?**
A genuine video KYC happens inside the bank's own app or a link you started from its official site, and it never asks for your OTP or PIN. Any call that asks you to install a separate screen-sharing app is a scam.

## Related

- [SIM swap fraud in India](sim-swap-fraud-india.md)
- [Phishing links and fake bank apps](../phishing-and-fake-apps/phishing-links-and-fake-bank-apps-india.md)
- [Two-factor authentication in India](../../privacy-and-security/two-factor-and-recovery/two-factor-authentication-guide-india.md)
- [Account security in India](../../privacy-and-security/passwords-and-passkeys/account-security-india-guide.md)
- [Online fraud and scams in India: the full guide](../reporting-and-recovery/online-fraud-scams-india-guide.md)

## What changed from the old posts

Rewritten from the old Arthanomy article on OTP phishing and account takeover. The abstract parts became a relay diagram, a "never asks" table and a minute-by-minute first-hour table. RBI liability rules, the 2026 Ombudsman scheme, TRAI and DoT SIM swap rules, and US comparisons were added with sources. The long repeated Ombudsman paragraph was shortened and linked to the main guide.
