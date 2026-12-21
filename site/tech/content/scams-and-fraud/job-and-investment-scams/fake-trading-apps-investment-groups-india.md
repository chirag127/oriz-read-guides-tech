---
title: "Fake trading apps, sideloaded APKs and deepfake investment ads in India: how to check before you pay"
description: "How fake stock trading apps, WhatsApp and Telegram investment groups, and deepfake celebrity or executive ads work in India. Covers APK permissions, the gap between the app screen and your bank statement, SEBI's @valid UPI handles and SEBI Check, and what to do if you already installed an app or paid."
slug: fake-trading-apps-investment-groups-india
hub: tech
category: scams-and-fraud
subcategory: job-and-investment-scams
tags: [fake-trading-app, apk-scam, investment-scam, deepfake-ad, whatsapp-trading-group, telegram-scam, sebi-valid-upi, sebi-check, impersonation, 1930]
type: supporting
tldr: "Fake trading apps look like real brokers, show live-looking prices and display rising profits, while your money goes by UPI to random personal or rented accounts. Many start with a deepfake video ad of a business leader or public figure, followed by a WhatsApp or Telegram 'VIP' group and an APK download outside the Play Store. Before you install or pay, check the broker on SEBI's intermediaries directory, confirm the broker's own website links to the app, and pay only to a SEBI-validated @valid UPI handle checked with SEBI Check. A real trading app does not need SMS, contacts or accessibility permissions. If you installed one, turn on flight mode, call 1930 and your bank from another phone, then remove the app."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: true
sensitive: false
sources:
  - https://www.sebi.gov.in/media-and-notifications/press-releases/feb-2024/sebi-issues-advisory-against-fraudulent-trading-schemes-claiming-to-be-offered-to-indian-residents-by-fpis_81733.html
  - https://www.sebi.gov.in/media-and-notifications/press-releases/oct-2025/sebi-rolls-out-validated-upi-handles-and-sebi-check-for-secure-investor-payments_97020.html
  - https://siportal.sebi.gov.in/intermediary/sebi-check
  - https://www.sebi.gov.in/intermediaries.html
  - https://www.sebi.gov.in/legal/circulars/jan-2024/ease-of-doing-investments-by-investors-facility-of-voluntary-freezing-blocking-of-trading-accounts-by-clients_80597.html
  - https://pib.gov.in/PressReleaseIframePage.aspx?PRID=2291671
  - https://blog.google/intl/en-in/products/launching-enhanced-fraud-protection-pilot-in-india/
  - https://cybercrime.gov.in/
  - https://sancharsaathi.gov.in/sfc/
  - https://www.fca.org.uk/scamsmart
  - https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-alerts/relationship-investment-scams-investor-alert
notAdvice: true
---

## In short

- **A fake trading app is a picture of a broker.** The numbers on its screen are typed by the scammer. There is no exchange and no demat holding behind it.
- **Deepfake ads are the front door.** A video of a famous business leader, anchor or official promoting a "free stock group" proves nothing. Synthetic video is now cheap to make.
- **Check the bank statement, not the app.** If your deposit went to a personal UPI ID or a random company name that changes every few days, you did not fund a broker.
- **No APKs from chats.** Sideloading skips Play Store checks, and fake apps often ask for SMS, contacts or accessibility rights to steal OTPs too.
- **Verify outside the chat.** Look up the broker on SEBI's intermediaries page, open the broker's own website yourself, and verify payment handles through **SEBI Check** and `@valid` UPI IDs.
- **Never pay a fee to withdraw.** "Tax clearance", "margin top-up" and "VIP unlock" fees are the end of the scam. Stop paying and call **1930**.

This post goes deeper on the fake investment app and deepfake ad scams introduced in [Online fraud and scams in India](../reporting-and-recovery/online-fraud-scams-india-guide.md). For family emergency and "digital arrest" voice or video calls, see [Voice clone and deepfake video call scams](../deepfake-and-voice-scams/voice-clone-deepfake-call-scams-india.md).

## Glossary

- **APK**: an Android app installer file. Sending an APK in a chat lets an app bypass Google Play review.
- **Sideloading**: installing an app from a link or file instead of from Google Play or the Apple App Store.
- **Deepfake**: a video or voice clip generated or altered by software to imitate a real person.
- **`@valid` UPI handle**: SEBI's validated UPI handle format for registered market intermediaries, rolled out from 1 October 2025, with category tags such as `.brk` for brokers and `.mf` for mutual funds.
- **SEBI Check**: SEBI's portal (`siportal.sebi.gov.in/intermediary/sebi-check`) to verify a UPI ID, QR code or bank account before paying a securities intermediary.
- **FPI / institutional account pitch**: a common scam story claiming retail investors can get "institutional" IPO allotments or block-deal discounts through a Foreign Portfolio Investor account. SEBI warned against this in February 2024.

## 1. How the full funnel runs

The scam rarely starts with an app. It builds trust in layers so that checking only one layer feels reassuring.

```mermaid
flowchart TD
  A["Deepfake video ad or social post<br/>(business leader, anchor, official)"] --> B["WhatsApp or Telegram 'learning' group<br/>('professor', 'assistant', fake members)"]
  B --> C["Link to download APK or lookalike app<br/>('institutional' or 'FPI' account)"]
  C --> D["Deposits by UPI or bank transfer<br/>to personal or rotating accounts"]
  D --> E["App screen shows big profits;<br/>one small withdrawal clears"]
  E --> F["Bigger deposits; withdrawal blocked<br/>by 'tax', 'KYC' or 'margin' fees"]
```

1. **The fabricated endorsement.** An ad on social media shows a well-known executive, market commentator or public official endorsing a trading club or "special allocation". India's government has repeatedly flagged AI-generated deepfakes on social platforms and tightened takedown rules under the IT Rules (PIB, July 2026). A familiar face on a screen is no longer evidence.
2. **The closed chat group.** Tapping the ad puts you in a WhatsApp or Telegram group. A "professor" posts daily market commentary. An "assistant" messages you warmly one to one. Dozens of other members post profit screenshots; most are part of the operation.
3. **The fake broker app.** Once you trust the group, the assistant sends a link to an app that copies a known broker's logo or claims to give "institutional" or Foreign Portfolio Investor (FPI) access. SEBI issued a specific advisory in February 2024 warning that schemes claiming to offer Indian residents trading through FPI accounts are fraudulent.
4. **The fake paperwork.** The group shares screenshots of SEBI registration certificates or forged letterheads. A screenshot is an image, not proof.
5. **The payment rail.** Deposits do not go to a registered broker's clearing account. They go to a personal UPI handle, a small shell company, or an account that changes every few transfers.
6. **The token payout and the wall.** Sometimes one small withdrawal clears, for example Rs 5,000 after you put in Rs 50,000, so you feel safe putting in Rs 2,00,000. When you try to withdraw the large balance on screen, the app demands a "capital gains tax", a "SEBI clearance fee" or a "margin deposit" paid from outside. Money in is instant; money out never comes.

## 2. Why the app screen and your bank statement disagree

A genuine trading app is only a window onto a registered broker and your depository (NSDL or CDSL). Your securities sit in your own demat account, and your trades are recorded on an exchange.

A fake trading app has none of that. Generic live stock prices are free to pull from the internet, so a moving chart proves nothing. Once you deposit, the operator simply edits the balance in their database.

Consider an illustrative example (not a real case):

- You send Rs 50,000 by UPI to a handle named after a random trading company.
- The app displays your balance growing at 10 per cent a month on screen: after three months it shows `50,000 * 1.10^3 = Rs 66,550`.
- The operator lets you withdraw Rs 5,000 so you trust it, then convinces you to put in Rs 2,00,000 more.
- On screen you see Rs 3,00,000. In reality, your bank statement shows Rs 2,45,000 net gone to strangers' accounts.

The screen is fiction. The bank statement is the only real record.

> [!WARNING]
> **One small withdrawal does not prove the app is real**
>
> Scammers happily pay back Rs 5,000 out of your Rs 50,000 if it persuades you to transfer Rs 2,00,000 next. Judge a platform by its SEBI registration and payment destination, never by one small payout.

## 3. Permissions: what a sideloaded trading APK is also after

An app downloaded from a chat link skips Play Store review. Even when an app does appear on a store under a fresh developer account, its permission requests expose it.

| Permission | Needed by a real broker app? | What a fake trading APK does with it |
| --- | --- | --- |
| Read or receive SMS | No | Steals bank and UPI OTPs |
| Contacts | No | Maps family and colleagues for more scams and impersonation |
| Accessibility services | No | Reads your screen and taps inside real banking apps |
| Display over other apps | No | Draws a fake login screen over your real bank app |
| Storage and photos | Only for saving statements you pick | Copies saved Aadhaar, PAN and PDF statements |
| Camera | Only during KYC | Usually fine if the broker itself is verified |

Google's Play Protect enhanced fraud protection pilot in India blocks installs of sideloaded apps that ask for high-risk permissions such as SMS and accessibility. Do not rely on it alone, and never disable Play Protect when a "support agent" tells you to. Keep **"Install unknown apps"** turned off for WhatsApp, Telegram and your browser.

## 4. The 10-minute check before you install or pay

Run every step **outside the chat**. Never use a link, phone number or certificate screenshot sent by the group.

1. **Freeze the pitch.** Ignore any "closing today" or "IPO slot" deadline. A real investment survives a 24-hour wait.
2. **Check SEBI's directory yourself.** Type `sebi.gov.in/intermediaries.html` and search the broker or adviser by legal name and registration number. A screenshot of a certificate proves nothing.
3. **Go to the broker's official website yourself.** Confirm that the broker's own website links to that exact Play Store or App Store listing, and check the publisher name matches.
4. **Call the official number from that website**, not a number from the WhatsApp group. Ask whether the "relationship manager", the group and the "institutional account" exist.
5. **Check the payment handle with SEBI Check.** From 1 October 2025, SEBI-registered investor-facing intermediaries use validated UPI handles ending in `@valid` (such as `.brk` for brokers and `.mf` for mutual funds). Verify the UPI ID, QR code or bank account on `siportal.sebi.gov.in/intermediary/sebi-check` before you pay.
6. **Inspect the app permissions.** If a trading app asks for SMS, contacts or accessibility access, stop.
7. **Check the receiving account name.** A genuine broker never asks you to pay a personal UPI ID, a wallet, or a bank account that changes every few days.
8. **Talk to one person outside the group.** Wait 24 hours and describe the offer to a family member or friend who has not seen the video or the chat.

[Inspect a trading app link on your device without opening it](https://oriz.in/tools/dev/url-encode/)<!-- tool: tools/dev url-encode label -->

## 5. Red flags in the order they appear

Any two of these, or any refusal to let you verify independently, is enough to walk away:

- An investment pitch delivered through a social ad, a deepfake-style video clip, or an unsolicited WhatsApp or Telegram group.
- Promises of guaranteed, fixed daily, or unusually high returns, or "zero-loss" IPO and block-deal access.
- Claims of "private allocation", "FPI institutional account" or "SEBI-approved special channel" not announced on the institution's own website.
- An app sent as an APK file, a direct download link, or a Play Store listing that the real broker's website does not link to.
- Payments to personal UPI handles, wallets, or accounts whose name does not match a SEBI-registered entity or changes between deposits.
- Discouraging verification: "do not call the broker's regular helpline, this desk is separate."
- A fee, "tax" or "margin deposit" demanded from outside before you can withdraw your own balance.

## 6. If you already installed the app or paid

Move fast, and preserve evidence **before** you wipe the phone.

1. **Stop paying.** No tax, clearance fee or deposit will unlock the balance on screen.
2. **Save evidence from the phone** (if safe to do so quickly): screenshots of the app, the deposit UPI IDs, UTR numbers, the chat group, the ad and the APK file name. Copy them to another device or note the UTRs on paper.
3. **Turn on flight mode** on the infected phone so the app cannot keep reading SMS OTPs or controlling the screen.
4. **From a different, clean phone, call 1930** or file on **cybercrime.gov.in** at once, with every UTR, date, time, amount and receiving account.
5. **Call your bank's official number** to flag the fraud, block cards and UPI if credentials or OTPs may have leaked, and send a written complaint the same day.
6. **If you also hold a real broker account** and reused a password or had SMS exposed, use the broker's **voluntary trading account freeze** facility (required under SEBI's January 2024 circular, effective 1 July 2024). Brokers must act on freeze requests within 15 minutes during trading hours, or before the next session outside trading hours, and cancel pending orders.
7. **Clean the phone.** Revoke SMS, contacts and accessibility permissions in Settings, then uninstall the fake app and any unknown companion apps. If it will not uninstall or had accessibility or device-admin rights, back up photos and factory reset the phone.
8. **Reset passwords from a clean device**: email first, then bank, UPI PIN and real broker accounts. Cancel any auto-debit mandates you did not start.
9. **Report the phone numbers** on Sanchar Saathi's **Chakshu** service and report unregistered investment operators through SEBI's channels.

> [!WARNING]
> **Expect a second scam: fake recovery agents**
>
> Victims of fake trading apps are frequently contacted weeks later by fake "SEBI officers", "cyber lawyers" or "recovery cells" who ask for a fee to release frozen funds. Never pay. Read [Fake recovery agents and advance-fee scams](../reporting-and-recovery/recovery-agent-advance-fee-scams-india.md).

## 7. House rules that protect the family

- **No investment transfer from a social or chat pitch**, no matter whose face appears in the video.
- **Never verify using a link or number inside the pitch.** Type the website address yourself.
- **Wait 24 to 48 hours** before sending money to any new platform, and run it past a second adult in the house.
- **Keep one small bank account for daily UPI**, and keep savings and broker settlements separate.

## India vs the world

- **India.** Fake trading groups rely heavily on WhatsApp and Telegram, sideloaded Android APKs, and instant UPI transfers to mule accounts. India's specific counter-tools are SEBI's `@valid` UPI handles and SEBI Check, Google's Play Protect fraud pilot, voluntary trading account freezing, and fast holds through 1930.
- **United Kingdom.** The Financial Conduct Authority runs **ScamSmart** and the **FCA Warning List** so people can check unauthorised firms and cloned websites before investing.
- **United States.** The SEC's Investor.gov warns against "relationship investment scams" where scammers build trust in messaging apps and steer victims into fake-looking trading sites and apps or pump-and-dump stocks.

Across all three countries, the rule is the same: check the regulator's register yourself, not the app's screen or a video endorsement.

## Common questions

**Does being on Google Play or the App Store prove a trading app is safe?**
No. Store review catches many bad apps, but scammers still slip through under new publisher accounts. Absence from the store is a strong warning; presence on the store is only a first step. Always check SEBI's register and the broker's own website.

**The app shows real, live stock prices and my account has doubled. Could it be real?**
Live stock prices are easy to display on any fake app. Check where your money actually went in your bank statement, and check whether your holdings appear in NSDL or CDSL statements. If you paid a personal UPI ID or a rotating account, the profits on screen are invented.

**A friend forwarded a video of a famous investor endorsing this group. Is it safe?**
No. Friends get fooled too, and their accounts can be hijacked. Synthetic video can imitate any public figure. Run the same out-of-band SEBI and official-website check on every tip.

**The broker gave me a SEBI registration number and a PDF certificate. Is that enough?**
No. Scammers copy real registration numbers from genuine brokers and fake PDFs. Look the number up on `sebi.gov.in/intermediaries.html` and call the contact details listed on that official record, not in the chat.

**Can I use my real broker's account freeze if my phone was infected?**
Yes. Under SEBI's 2024 circular, brokers must offer a voluntary freeze option through their published channels and act within 15 minutes during trading hours. Contact your real broker through its official channel from a clean device.

## Related

- [Online fraud and scams in India: the full guide](../reporting-and-recovery/online-fraud-scams-india-guide.md)
- [Phishing links and fake bank apps](../phishing-and-fake-apps/phishing-links-and-fake-bank-apps-india.md)
- [Voice clone and deepfake video call scams](../deepfake-and-voice-scams/voice-clone-deepfake-call-scams-india.md)
- [Fake recovery agents and advance-fee scams](../reporting-and-recovery/recovery-agent-advance-fee-scams-india.md)
- [Task-based part-time job scams](task-based-part-time-job-scam-india.md)
- [Account security in India](../../privacy-and-security/passwords-and-passkeys/account-security-india-guide.md)

## What changed from the old posts

Rewritten from the old Arthanomy articles on malicious trading apps and APK files, and deepfake and impersonation investment fraud. Added SEBI's October 2025 `@valid` UPI handles and SEBI Check, SEBI's February 2024 FPI scam advisory, SEBI's 2024 voluntary trading account freeze, Google Play Protect's India fraud protection, PIB's July 2026 deepfake framework note, and UK FCA and US SEC comparisons.
