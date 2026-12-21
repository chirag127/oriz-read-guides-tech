---
title: "Two-factor authentication in India: authenticator apps, security keys, SMS OTP and recovery codes"
description: "How to turn on two-factor sign-in for email, social, shopping and work accounts, which method to pick, how to move codes to a new phone, and what to do when you lose your phone or your SIM. Written for Indian users whose banks still rely on SMS OTP."
slug: two-factor-authentication-guide-india
hub: tech
category: privacy-and-security
subcategory: two-factor-and-recovery
tags: [two-factor, 2fa, authenticator-app, totp, security-key, sms-otp, recovery-codes, passkeys, phone-change]
type: supporting
tldr: "Two-factor authentication means a stolen password alone is not enough to get in. The order of strength is: passkey or security key, then authenticator app, then push approval, then SMS OTP. Turn it on first for your main email, your phone account, your password manager and social accounts. Save the recovery codes on paper. Before you reset or sell an old phone, move your authenticator codes. Indian banks still mostly use SMS OTP, so protect the SIM with a PIN, keep email alerts on and never read a code out to anyone."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://pages.nist.gov/800-63-4/sp800-63b.html
  - https://security.googleblog.com/2023/04/google-authenticator-now-supports.html
  - https://support.google.com/accounts/answer/185839
  - https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa/about-mandatory-two-factor-authentication
  - https://www.rfc-editor.org/rfc/rfc6238
  - https://fidoalliance.org/passkeys/
  - https://www.npci.org.in/uploads/UPI_OC_No_226_FY_2025_26_Introduction_of_Additional_Authentication_methods_in_UPI_42c3693399.pdf
---

## In short

- **Two-factor authentication (2FA) adds a second check after the password.** A criminal with your leaked password still cannot sign in without your phone, app or key.
- **Not all second factors are equal.** Passkeys and security keys resist phishing. Authenticator apps are strong. SMS codes are the weakest, but still far better than nothing.
- **Do the important accounts first.** Main email, phone account (Google or Apple), password manager, social media, then shopping and work.
- **Recovery codes are the spare key.** Print or write them, store them with your papers, and never keep the only copy on the phone.
- **Moving phones is the risky moment.** Transfer authenticator codes before you wipe or sell the old phone.

This post goes deeper on one part of the main guide, [Account security in India](../passwords-and-passkeys/account-security-india-guide.md).

## Glossary

- **Factor**: one kind of proof. Something you know (password, PIN), something you have (phone, key) or something you are (fingerprint, face).
- **TOTP**: time-based one-time password. A six-digit code made from a shared secret and the current time, defined in RFC 6238. It changes every 30 seconds.
- **Authenticator app**: an app that holds TOTP secrets and shows the codes. Examples: Google Authenticator, Microsoft Authenticator, and the code feature in many password managers.
- **Security key**: a small USB-C, USB-A or NFC device that proves you are present. It can work as a second factor or hold passkeys.
- **Push approval**: a pop-up in an app that asks "Is this you signing in?".
- **Recovery codes**: single-use codes the service gives you to get in when your second factor is lost.

## How the methods compare

| Method | Resists phishing | Survives a lost phone | Works without signal | Cost |
| --- | --- | --- | --- | --- |
| Passkey | Yes | If synced or a second passkey exists | Yes | Free |
| Security key | Yes | Yes, if you own two | Yes | One-time purchase |
| Authenticator app | No, a fake page can ask for the code | If backed up | Yes | Free |
| Push approval | Partly; you must read the prompt | Tied to the app | Needs data | Free |
| SMS or call OTP | No | Yes, after a SIM replacement | Needs network | Free |

The big difference is phishing. A passkey or security key checks the website's real address. A six-digit code does not care where you type it. If a fake login page asks for your password and then your code, you can still be fooled. So with codes, the habit of checking the address and never sharing codes stays essential.

NIST SP 800-63B, the US government's digital identity guidance, treats SMS as a "restricted" authenticator because of SIM swap and interception risk. That is a useful signal even though it is not Indian law.

## Step by step: turning it on

The menus differ, but the pattern is the same everywhere.

1. Open the account's **Security** or **Sign-in and security** page on a computer or in the app.
2. Find **2-Step Verification**, **Two-factor authentication** or **Login approvals**.
3. Choose **Authenticator app** if offered. The site shows a QR code.
4. Open your authenticator app, tap **Add**, and scan the QR code.
5. Type the six-digit code the app shows to confirm.
6. **Save the recovery codes** the site shows next. Write them on paper or print them.
7. If the site also offers **passkeys** or **security keys**, add one as well.
8. Sign out and sign in again once to confirm everything works.

```mermaid
flowchart LR
  A["Security page"] --> B["Turn on 2-step verification"]
  B --> C["Scan QR in authenticator app"]
  C --> D["Confirm with 6-digit code"]
  D --> E["Save recovery codes on paper"]
  E --> F["Add passkey or second method"]
  F --> G["Test: sign out and back in"]
```

### Where to start

| Account | Why first | Notes |
| --- | --- | --- |
| Gmail or Google account | Resets most other accounts; holds Android backups | Passkeys are the default for personal accounts; add a backup method too |
| Outlook or Microsoft account | Same, for Windows users | New accounts are passwordless by default since May 2025 |
| Apple Account | Controls iPhone backups and Find My | Uses trusted devices and recovery contacts |
| Password manager | Holds every password | Use an authenticator app or security key, not SMS, if possible |
| WhatsApp | Taken-over WhatsApp accounts are used to scam your contacts | Set a two-step verification PIN in Settings, Account |
| Instagram, Facebook, X, LinkedIn | Same scam risk, plus blackmail | Use an authenticator app |
| GitHub and developer accounts | Code and secrets | GitHub began requiring 2FA for code contributors in 2023 |
| Amazon, Flipkart, food and travel apps | Saved cards and addresses | Turn on 2FA where offered |

## Indian banks, UPI and the SMS reality

Most Indian banks still send an SMS OTP for net banking sign-in or for adding a payee. You usually cannot swap that for an authenticator app. RBI's authentication directions, in force since 1 April 2026, allow banks to use more methods, but they did not ban SMS OTP. UPI added on-device biometric approval as an option from October 2025 in supported apps.

So for banking the plan is different:

- **Protect the SIM.** Set a SIM PIN. If your phone loses network without reason, call your operator and bank from another phone. See [SIM swap fraud in India](../../scams-and-fraud/sim-swap-and-otp/sim-swap-fraud-india.md).
- **Keep alerts on email too.** A replaced SIM gets no SMS for 24 hours. Email alerts still arrive.
- **Use the bank app's own lock** and set the lowest daily limits you can live with.
- **Never share an OTP.** The OTP message itself usually tells you what it is for. Read it. "OTP to add beneficiary" means someone is adding a payee.

> [!WARNING]
> **Codes are for typing, not for telling**
>
> An OTP, an authenticator code or a UPI PIN is something you type into the real app yourself. It is never something you read out, forward or send to anyone, including someone who says they are from your bank, a courier company or the police.

## Choosing an authenticator app

| Option | Backup | Good to know |
| --- | --- | --- |
| Google Authenticator | Optional sync to your Google account since April 2023 | Simple; early sync was criticised for not being end-to-end encrypted, so protect the Google account well |
| Microsoft Authenticator | Cloud backup through your Microsoft account | Also does push approval for Microsoft accounts |
| Password manager with codes | Synced with the vault | Convenient, but puts password and code in one place; fine for most people, not ideal for your most critical accounts |
| Open-source authenticator apps | Usually encrypted export files | You manage the backup file yourself |

Two rules matter more than the brand. Turn on some form of backup. And protect whatever account that backup lives in with a strong second factor of its own.

## Security keys: when they are worth buying

A security key is a small device you plug in or tap. It is the strongest common option and resists phishing completely, because it checks the website's domain.

They make sense if you:

- run a business account, a large investment account or a popular social account,
- are a journalist, activist or public figure,
- manage company cloud or GitHub accounts.

Always buy **two** and register both, so a lost key does not lock you out. Buy from the manufacturer's official store or an authorised seller, never second hand. Many people now get similar protection for free with passkeys on their phone and laptop.

## Changing or losing your phone

### Planned phone change

1. On the old phone, open your authenticator app and use its **export** or **transfer** feature, or confirm cloud backup is on.
2. On the new phone, install the app and import or sign in.
3. Test codes for your three most important accounts on the new phone.
4. Only then reset the old phone.

For WhatsApp, back up chats and remember your two-step PIN before switching. Moving the SIM or switching to eSIM counts as a SIM replacement, so expect a 24-hour SMS block.

### Lost or stolen phone

1. From another device, sign in to your email using a recovery code or a second passkey.
2. Remove the lost phone from your trusted devices and sessions.
3. Block the SIM with your operator and the handset on CEIR. See [Lost or stolen phone in India](../phone-and-pc-hardening/lost-or-stolen-phone-india-ceir.md).
4. Re-enrol your authenticator on the new phone and generate fresh recovery codes. Old codes may still work, but new ones are cleaner.

## Recovery codes done right

- Print or write them the day you turn on 2FA.
- Store them with passports and property papers, not in your gallery or email.
- Cross off each one when used.
- Generate new codes if you think someone saw them.

> [!NOTE]
> **A five-minute test**
>
> Pick your main email. With your phone switched off, try to sign in from a laptop using only what is in your drawer. If you cannot, your recovery plan is not ready.

## Push fatigue and approval prompts

If you get a "Is this you?" prompt you did not start, your password is already known to someone. Tap **No**, then change that account's password at once and check its recovery settings. Do not approve a prompt "to make it stop".

## India vs the world

- **European Union and UK.** Payment rules require strong customer authentication, usually through an app approval, so SMS matters less for payments there.
- **United States.** Regulators and security agencies push phishing-resistant methods. Many banks offer app approval, and some offer passkeys.
- **India.** Payment authentication is strong at the transaction level (UPI PIN, limits, new biometric options), but account sign-in still leans on SMS. That puts more weight on the SIM and on your own habits.

## Common questions

**Is SMS 2FA pointless?**
No. It blocks most password-reuse attacks. It is weaker against targeted SIM swaps and phishing, so upgrade where you can and keep SMS where nothing else is offered.

**Can I use the same authenticator for my family?**
Each person should have their own app on their own phone. You can help parents set up, and keep their printed recovery codes in a sealed envelope if they agree.

**My authenticator codes are "wrong".**
Codes depend on the phone's clock. Turn on automatic date and time in phone settings and try again.

## Related

- [Account security in India: the full guide](../passwords-and-passkeys/account-security-india-guide.md)
- [KeePassXC: one password file synced across your phone and computer](../passwords-and-passkeys/keepassxc-password-sync-across-devices.md)
- [SIM swap fraud in India](../../scams-and-fraud/sim-swap-and-otp/sim-swap-fraud-india.md)
- [Phishing links and fake bank apps](../../scams-and-fraud/phishing-and-fake-apps/phishing-links-and-fake-bank-apps-india.md)

[Generate a strong password for an account before you turn on 2FA](https://oriz.in/tools/security/password/)<!-- tool: tools/security password label -->

## What changed from the old posts

This is a new post. It replaces no older article.
