---
title: "SIM swap fraud in India: the rules, the warning signs and what to do"
description: "How criminals take over your mobile number to steal OTPs, the DoT and TRAI rules that now slow them down, how to check every SIM issued in your name on Sanchar Saathi, and the exact steps if your phone suddenly loses signal."
slug: sim-swap-fraud-india
hub: tech
category: scams-and-fraud
subcategory: sim-swap-and-otp
tags: [sim-swap, otp, esim, sanchar-saathi, tafcop, ceir, trai, dot, upi-fraud, two-factor]
type: supporting
tldr: "In a SIM swap, a criminal gets a new SIM or eSIM issued for your number so that your OTPs reach them. Indian rules now help: a replaced SIM gets no SMS for 24 hours, and the number cannot be ported to another operator for 7 days after a swap. If your phone shows no network and you did not ask for a new SIM, call your operator and every bank from another phone at once, then report on 1930. Check Sanchar Saathi for SIMs issued in your name, keep a SIM PIN, and move important accounts to app-based or passkey sign-in where you can."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: true
sensitive: false
sources:
  - https://pib.gov.in/Pressreleaseshare.aspx?PRID=2029389
  - https://www.trai.gov.in/sites/default/files/2024-10/Regulation_14032024.pdf
  - https://www.dot.gov.in/static/uploads/2026/02/076c507bd5c47fcb33b9e4b028ecb3c4.pdf
  - https://sancharsaathi.gov.in/
  - https://www.pib.gov.in/PressReleasePage.aspx?PRID=2083727
  - https://www.rbi.org.in/commonperson/English/scripts/Notification.aspx?Id=2336
  - https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=61282
  - https://cybercrime.gov.in/
notAdvice: true
---

## In short

- **What it is.** A criminal gets a replacement SIM or eSIM issued for your mobile number. Your phone loses network, and their phone starts getting your calls and OTPs.
- **Why it works.** In India the mobile number is the key to almost everything: bank OTPs, UPI registration, email recovery, Aadhaar OTPs and DigiLocker.
- **Two rules now slow it down.** After a SIM replacement, SMS is blocked for **24 hours** (Department of Telecommunications instructions). A porting code is not issued within **7 days** of a SIM swap (TRAI, in force from 1 July 2024).
- **The warning sign.** "No service" or "SIM not provisioned" on a phone that worked a minute ago, especially after a strange call asking you to "upgrade to 5G" or "reactivate" your SIM.
- **What to do.** From another phone, call your operator to block the new SIM, then call every bank to freeze cards, UPI and net banking. Report on **1930** or **cybercrime.gov.in**.

This post goes deeper on one scam from the main guide, [Online fraud and scams in India](../reporting-and-recovery/online-fraud-scams-india-guide.md).

## Glossary

- **SIM swap or SIM replacement**: the operator issues a new SIM card or eSIM profile for an existing number. Legitimate when your old SIM is lost or damaged; fraud when someone else asks for it.
- **eSIM**: a SIM profile downloaded to the phone instead of a plastic card. Moving to eSIM or to a new phone is also a SIM replacement.
- **UPC**: the Unique Porting Code you need to move your number to another operator.
- **TAFCOP**: the Sanchar Saathi service that lists every mobile connection issued against your identity.
- **CEIR**: the Central Equipment Identity Register, used to block a lost or stolen handset by its IMEI.

## How a SIM swap attack runs

```mermaid
sequenceDiagram
  participant C as Criminal
  participant O as Operator store or app
  participant V as You
  participant B as Your bank
  C->>V: Phishing call or leaked data collects your details
  C->>O: Requests replacement SIM or eSIM with fake or stolen documents
  O-->>V: Old SIM stops working ("No service")
  Note over O: SMS blocked for 24 hours on the new SIM
  C->>B: Resets net banking or adds UPI on a new device
  B-->>C: OTPs reach the criminal's SIM once SMS opens
  C->>B: Transfers money out
```

The criminal usually needs three things: your name and number, some identity details to fool the store or an insider, and a reason for you not to notice. The third is often a phone call just before the swap, where a "customer care executive" asks you to "switch off your phone for two hours for a 5G upgrade" or to share the 20-digit number on a new SIM card they say has been sent to you.

Sometimes the attack is not a swap at all. A "free 5G upgrade" call may ask you to type an SMS to your operator, or to scan a QR code for a new eSIM. Following those steps can move your number onto the criminal's device.

## The Indian rules that protect you

| Protection | Who set it | What it does |
| --- | --- | --- |
| 24-hour SMS block | Department of Telecommunications | Incoming and outgoing SMS are barred on a replaced SIM for 24 hours after activation |
| 7-day porting lock | TRAI, MNP (Ninth Amendment) Regulations 2024, from 1 July 2024 | No UPC is issued if the request is made within 7 days of a SIM swap or replacement |
| Connections in your name | DoT, Sanchar Saathi (TAFCOP) | Lists every connection issued against your identity, and lets you report ones that are not yours |
| Suspected fraud reports | DoT, Sanchar Saathi (Chakshu) | Report fraud calls, SMS and WhatsApp messages |
| Lost or stolen phone | DoT, CEIR on Sanchar Saathi | Block the handset by IMEI so it cannot be used on Indian networks |
| Bank liability limits | RBI | Zero liability for third-party fraud reported within 3 working days |

The 24-hour block matters because many banks and UPI apps send OTPs by SMS. It turns a swap into a race the criminal often loses, as long as you notice the dead network and act within the day.

> [!NOTE]
> **Why the block also affects honest users**
>
> If you replace a lost SIM or move to eSIM, expect no SMS for a day. Plan big payments around it. Banking apps may also ask you to re-register the device after a SIM change. That friction is the protection working.

## Warning signs

- Your phone shows "No service", "Emergency calls only" or "SIM not provisioned" while others nearby have signal.
- You get a message or email about a SIM replacement, eSIM activation or porting request that you did not make.
- A caller asks you to switch off your phone, read out the number printed on a SIM card, send a specific SMS, or scan a QR code "for 5G" or "for KYC".
- You stop getting OTPs and bank alerts, or you get alerts for a new device login.
- Your email or messaging apps sign you out for no clear reason.

## What to do if it happens

Act from a second phone or a family member's phone. Do not wait to "see if the network comes back".

1. **Call your operator's official helpline** and ask them to block the SIM and stop any replacement or eSIM request. Ask for a reference number. If you can, visit a company-owned store with your ID.
2. **Call every bank's official number.** Block debit and credit cards, freeze UPI and net banking, and ask whether any device or payee was added recently.
3. **Report on 1930 or cybercrime.gov.in** if any money has moved, or if you see logins you did not make. Note the acknowledgement number.
4. **Send a written complaint to each bank** the same day, by email from your registered address or through its complaint form. RBI's liability limits run from when you report.
5. **Secure email first.** Your email can reset everything else. Change its password from a clean device and sign out of all other sessions.
6. **Change UPI PINs and net banking passwords** once you have your number back.
7. **Check Sanchar Saathi** for other connections in your name and report any that are not yours.

## Prevention that takes ten minutes

| Step | How | What it blocks |
| --- | --- | --- |
| Set a SIM PIN | Phone settings, SIM security | A stolen phone's SIM being used in another phone |
| Check connections in your name | Sanchar Saathi, TAFCOP | SIMs taken out with your documents |
| Turn on app-based or passkey sign-in for email | Your email account's security page | Account takeover through SMS reset |
| Move to an authenticator app where offered | Exchange, broker and cloud accounts | OTP theft through a swapped SIM |
| Keep bank alerts on email as well as SMS | Bank app or branch | You still get alerts when SMS is blocked |
| Never read out a SIM number or scan an eSIM QR on a call | Habit | The "5G upgrade" trick |
| Mask your Aadhaar when sharing copies | Use masked Aadhaar | Document reuse for fraudulent SIMs |

Not every Indian bank offers passkeys or authenticator apps yet; many still rely on password plus SMS OTP. That makes the operator and bank alerts, and your speed, the main defence.

[Generate a strong, unique password on your device](https://oriz.in/tools/security/password/)<!-- tool: tools/security password label -->

## India vs the world

- **United Kingdom.** Regulators and operators have pushed SIM swap checks, and many banks share network signals that flag a recent SIM change before approving a payment.
- **United States.** The FCC adopted rules in 2023 requiring carriers to verify customers before a SIM change or port-out and to notify them. Fraud still happens, and American advice also says to move away from SMS codes for important accounts.
- **India.** India's 24-hour SMS block and 7-day port-out lock are simple, network-wide rules. Because the mobile number is linked to UPI, Aadhaar and most bank logins, the stakes of a swap are higher than in many countries.

## Common questions

**Does an eSIM make me safer?**
It removes the risk of someone stealing the plastic card from your phone. It does not stop a criminal from convincing an operator or an insider to issue a new eSIM. The same rules and warning signs apply.

**My bank still uses SMS OTP. Should I switch banks?**
Not just for that. Keep alerts on email too, set low UPI and card limits, keep a small spending account, and react fast to a dead network. These steps cut most of the risk.

**Can someone port my number without a swap?**
Porting needs a UPC sent to your number by SMS. That is why criminals swap first. The 7-day lock after a swap closes that path.

## Related

- [Online fraud and scams in India: the full guide](../reporting-and-recovery/online-fraud-scams-india-guide.md)
- [OTP fraud and account takeover: relay calls, fake pages and screen sharing](otp-fraud-account-takeover-india.md)
- [How to remove location and other hidden data from photos before sharing](../../privacy-and-security/photo-and-file-metadata/remove-location-from-photos-before-sharing.md)

## What changed from the old posts

This is a new post. The old KYC-expiry and APK playbooks mentioned OTP theft but not SIM swaps or the 2024 telecom rules. Those playbooks are now merged into the main fraud guide.
