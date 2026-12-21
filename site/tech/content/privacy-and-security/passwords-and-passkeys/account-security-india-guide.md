---
title: "Account security in India: passwords, passkeys, two-factor sign-in and recovery, explained end to end"
description: "A complete, practical guide to protecting your email, bank, UPI, Aadhaar-linked and social accounts in India. It covers which account to protect first, password managers, passkeys, authenticator apps, recovery codes, SIM and phone risks, family setups, and what to do after a breach."
slug: account-security-india-guide
hub: tech
category: privacy-and-security
subcategory: passwords-and-passkeys
tags: [account-security, passwords, passkeys, two-factor, password-manager, recovery-codes, email-security, upi, aadhaar, data-breach]
type: pillar
tldr: "Protect your main email account first, because it can reset almost every other account. Use a password manager so every account has a long, unique password. Turn on passkeys where they are offered: Google made them the default for personal accounts, and Microsoft made new accounts passwordless by default in May 2025. Add a second step that is not SMS where you can, such as an authenticator app or a security key, and save the recovery codes offline. In India the mobile number is still the master key for banks and UPI, so keep a SIM PIN, keep alerts on email too, and react fast if your phone loses network. After a breach, change the reused password everywhere, sign out of other sessions and check recovery settings."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://support.google.com/accounts/answer/13548313
  - https://blog.google/innovation-and-ai/technology/safety-security/passkeys-default-google-accounts/
  - https://www.microsoft.com/en-us/security/blog/2025/05/01/pushing-passkeys-forward-microsofts-latest-updates-for-simpler-safer-sign-ins/
  - https://security.googleblog.com/2023/04/google-authenticator-now-supports.html
  - https://fidoalliance.org/passkeys/
  - https://pages.nist.gov/800-63-4/sp800-63b.html
  - https://www.cert-in.org.in/
  - https://sancharsaathi.gov.in/
  - https://uidai.gov.in/en/authentication
  - https://www.sebi.gov.in/legal/circulars/jan-2024/ease-of-doing-investments-by-investors-facility-of-voluntary-freezing-blocking-of-trading-accounts-by-clients_80597.html
  - https://bitwarden.com/help/two-step-recovery-code/
  - https://bitwarden.com/help/integrated-authenticator/
  - https://keepassxc.org/
  - https://ente.com/auth/
  - https://cryptomator.org/
  - https://cybercrime.gov.in/
---

## In short

- **Start with email.** Your main email account can reset your bank login, your social accounts, your cloud storage and your shopping accounts. If you protect only one account well, protect that one.
- **Unique passwords beat clever passwords.** Most account takeovers reuse a password leaked from some other site. A password manager lets every account have its own long password without you remembering any of them.
- **Passkeys are the biggest upgrade in years.** A passkey cannot be typed into a fake website, so most phishing stops working. Google offers passkeys by default for personal accounts, and Microsoft made new accounts passwordless by default on 1 May 2025.
- **Add a second step, and make it better than SMS where you can.** Authenticator apps and security keys are stronger than SMS codes. In India many banks still rely on SMS OTP, so the phone number itself needs protection.
- **Recovery is part of security.** Save recovery codes offline, keep a backup email and phone current, and know the official recovery path before you need it.
- **The mobile number is India's master key.** Banks, UPI, Aadhaar OTPs and DigiLocker all hang off it. A SIM PIN, alerts on email, and fast action when the network drops matter more here than in many countries.

This is the main guide for the privacy and security category. Each section links to a shorter post that goes deeper on one task.

## Glossary

- **Account takeover**: someone else signs in to your account and changes the password or recovery details so you cannot get back in.
- **Credential stuffing**: criminals take email and password pairs leaked from one site and try them on many other sites. It works because people reuse passwords.
- **Password manager**: an app that creates, stores and fills passwords for you. It is locked by one master password, a PIN, or your fingerprint or face.
- **Passkey**: a sign-in method based on a key pair. The private key stays on your device or in your password manager. The website keeps only the public key. You unlock the passkey with your fingerprint, face or screen lock.
- **Two-factor authentication (2FA)**: signing in needs two different things, usually something you know (a password) and something you have (a phone or key).
- **TOTP**: time-based one-time password, the six-digit codes that authenticator apps show and change every 30 seconds.
- **Security key**: a small USB or NFC device that acts as a very strong second factor or passkey.
- **Recovery codes**: one-time codes a service gives you to get back in if you lose your phone or key.
- **Phishing**: a fake message or website that tricks you into typing your password or code.

## 1. Why accounts get taken over

Most account losses are not clever hacking. They follow a few simple routes.

| Route | How it works | What stops it |
| --- | --- | --- |
| Reused password | A password leaked from a small site is tried on your email, bank and social accounts | A unique password for every account |
| Phishing page | A link sends you to a fake login page that copies your password and OTP | Passkeys, a password manager that refuses to fill on a fake site, typing addresses yourself |
| OTP shared on a call | A caller pretending to be the bank, courier or police asks for "the code you just got" | Never sharing any code, for any reason |
| SIM swap | Your number is moved to a new SIM, and SMS codes go to the criminal | SIM PIN, app or key-based 2FA, fast reaction to lost network |
| Malware or remote-access apps | An APK or screen-sharing app reads your screen and codes | Installing apps only from the official store, never on request from a caller |
| Weak recovery | Old backup email, an old number, or easy security questions | Current recovery details, recovery codes stored offline |
| Session theft | A stolen browser cookie or a shared computer that stayed signed in | Signing out of shared devices, reviewing active sessions |

The pattern is clear. The attacker either has your password from somewhere else, tricks you into handing over a secret, or abuses the recovery path. Good account security closes each door in turn.

```mermaid
flowchart TD
  A["Attacker wants your account"] --> B{"Has your password?"}
  B -- "From a leak elsewhere" --> C["Tries it on email and bank"]
  B -- "No" --> D["Phishing page or fake call"]
  C --> E{"Second step needed?"}
  D --> E
  E -- "No 2FA" --> F["Account taken over"]
  E -- "SMS OTP" --> G["Tricks you into sharing OTP, or SIM swap"]
  E -- "Passkey or security key" --> H["Attack fails on a fake site"]
  G --> F
```

> [!WARNING]
> **The one rule that beats most scams**
>
> No genuine bank, company, courier, police officer or government office will ever ask you to read out an OTP, a PIN or a code from an authenticator app. If anyone asks, it is a scam. Hang up. See the main fraud guide: [Online fraud and scams in India](../../scams-and-fraud/reporting-and-recovery/online-fraud-scams-india-guide.md).

## 2. Which accounts to protect first

You may have more than a hundred accounts. You do not need to fix them all today. Fix them in this order.

| Priority | Account | Why it matters |
| --- | --- | --- |
| 1 | Main email (Gmail, Outlook, Yahoo, iCloud) | Resets almost everything else |
| 2 | Phone account (Google account on Android, Apple Account on iPhone) | Controls backups, Find My Device, passkeys and saved passwords |
| 3 | Mobile number and SIM | Receives bank and UPI OTPs |
| 4 | Bank and UPI apps, credit cards | Direct money access |
| 5 | Password manager | Holds all your other passwords |
| 6 | Investment and broker accounts, EPFO, income tax portal | Large balances and identity data |
| 7 | WhatsApp, Instagram, Facebook, X, LinkedIn | Used to scam your contacts if taken over |
| 8 | Shopping, food delivery, travel and OTT accounts | Saved cards, addresses and order history |
| 9 | Work accounts | Follow your employer's rules |

A good first evening is: secure your email, secure your phone account, set a SIM PIN, and install a password manager. That takes about an hour and removes most of the risk.

## 3. Passwords that actually protect you

### 3.1 What a good password looks like in 2026

Old advice said to mix symbols, change passwords every 90 days and avoid writing them down. Current guidance from the US National Institute of Standards and Technology (NIST SP 800-63B) is simpler and better:

- **Length matters more than symbols.** A long passphrase of four or five random words is stronger than a short jumble.
- **No forced regular changes.** Change a password when there is a reason, such as a breach, not on a calendar.
- **Check against known leaked passwords.** Sites should block passwords that appear in breach lists.
- **Allow paste and password managers.** A site that blocks paste pushes people towards weaker passwords.

For you, this means two kinds of password:

1. **A few you remember.** Your password manager's master password, your phone screen lock, and your main email password if you choose to remember it. Use a long passphrase of random words, for example five unrelated words with a number. Do not use song lyrics, film dialogues, names, birthdays or vehicle numbers.
2. **Everything else is generated.** Let the password manager create a random 16 to 20 character password for each site and fill it for you.

[Generate a strong random password or passphrase on your device](https://oriz.in/tools/security/password/)<!-- tool: tools/security password label -->

### 3.2 Why reuse is the real danger

When a site is breached, its list of emails and passwords spreads quickly. Criminals feed that list into software that tries each pair on popular services. If your food delivery password is the same as your email password, the email falls too.

The fix is not a smarter password. It is a different password everywhere. A human cannot remember a hundred unique passwords, which is why a password manager is not optional any more.

### 3.3 Security questions

Questions like "your mother's maiden name" or "your first school" are easy to find on social media or by asking relatives. Where a site forces you to set them, treat the answer like a password: give a random answer and store it in your password manager.

## 4. Password managers

### 4.1 What a password manager does

A password manager stores your passwords in an encrypted vault. You unlock it with a master password, and on phones usually with your fingerprint or face. It then:

- creates strong, unique passwords,
- fills them only on the real website or app, which helps against fake login pages,
- syncs them across your phone and computer,
- warns you about reused, weak or leaked passwords,
- increasingly stores passkeys as well.

### 4.2 Types of password manager

| Type | Examples | Good for | Watch out for |
| --- | --- | --- | --- |
| Built into the phone or browser | Google Password Manager, Apple Passwords, Microsoft Edge | Free, already installed, easy for parents | Harder to move between Android, iPhone and Windows |
| Cloud password manager | Bitwarden, 1Password, Proton Pass | Works on every device and browser, family sharing | Paid tiers for some features; trust in the company |
| Local file you sync yourself | KeePassXC and compatible apps | Full control, no account with a company, free | You handle sync and backups yourself |

There is no single right answer. The best manager is the one you will actually use on every device. For many Indian families, the built-in Google or Apple manager is a large step up from reused passwords, and it costs nothing.

If you want a free setup that you control, with one encrypted file synced between your devices, see [KeePassXC: one password file synced across your phone and computer](keepassxc-password-sync-across-devices.md).

### 4.3 The master password and the emergency kit

Your vault is only as safe as its master password and recovery.

- Make the master password a long passphrase you have never used elsewhere.
- Turn on two-factor sign-in for the password manager account itself, if it has one.
- Write the master password and any recovery key on paper. Keep the paper somewhere safe at home, such as with property papers. Do not save it as a photo in your gallery.
- Decide who in the family can get into your vault if something happens to you. Some managers have an emergency access feature. Otherwise, a sealed note with a trusted person works.

Three things are often mixed up. The **master password** opens the vault. A **two-step recovery code** helps when you lose your second factor. A **backup** is another copy of the data. Having one does not replace the other two.

- **Bitwarden:** its help page says the two-step recovery code needs your email, your master password and the code. It is not a master-password reset. Using it turns off your two-step methods and makes a new code, so set two-step again afterwards and replace the old record.
- **KeePassXC:** a copy of the database does not help if you forget the database password. A shortcut is not a backup, and a copy on the same drive does not survive a drive failure. If you use a key file, back that up as well.

Check for loops: if your phone is gone, is your email password only inside the locked vault, and is the vault's second step on that same phone? Keep the recovery information somewhere you can reach without the vault.

### 4.4 A small free setup that you can recover

You need one password manager, an authenticator where a site supports it, and file encryption only if you keep sensitive files in cloud folders. More tools do not mean more safety.

| Job | Free option | Limit to know |
| --- | --- | --- |
| Password manager with sync | Bitwarden free plan | Storing TOTP secrets is free; generating codes in Bitwarden needs Premium |
| Password file you control | KeePassXC | Desktop only; you handle sync and backups yourself |
| Authenticator codes | Ente Auth | Works offline or with end-to-end encrypted backup; decide which before you rely on it |
| Encrypt files in cloud folders | Cryptomator desktop | Mobile apps have paid limits; encryption is not a backup |

Practise with a test account and a dummy file first. Lock and unlock the vault. For Cryptomator, put a dummy file in a vault, lock it, unlock it and open the file again before you move real documents into it.

Authenticator codes do not replace a bank's SMS OTP. Never share any code with someone who says they are helping with a refund.

## 5. Passkeys: the end of most phishing

### 5.1 How a passkey works

When you create a passkey, your device makes two linked keys. The private key never leaves your device or password manager. The website stores only the public key. When you sign in, the website sends a challenge, your device signs it with the private key after you unlock with your fingerprint, face or PIN, and the website checks the signature.

Three things make this powerful:

1. **Nothing to steal from the website.** A breach of the website leaks only public keys, which are useless to attackers.
2. **Nothing to type.** You cannot be tricked into typing a passkey into a fake page.
3. **Bound to the real site.** Your device will only use the passkey on the website it was created for. A lookalike domain gets nothing.

```mermaid
sequenceDiagram
  participant U as You
  participant D as Your phone or laptop
  participant S as Real website
  U->>S: Tap "Sign in with passkey"
  S->>D: Challenge for site example.com
  D->>U: Unlock with fingerprint, face or PIN
  U-->>D: Unlocked
  D->>S: Signed challenge (private key never leaves the device)
  S-->>U: Signed in
  Note over D: A fake site with a different domain gets no signature
```

### 5.2 Where passkeys work today

| Service | Status, checked December 2026 |
| --- | --- |
| Google accounts | Passkeys are the default sign-in option for personal accounts. You can still turn off "Skip password when possible". |
| Microsoft accounts | New accounts are passwordless by default since 1 May 2025; existing accounts can add passkeys. |
| Apple Account | Supports passkeys stored in iCloud Keychain and Apple Passwords. |
| Many large sites | Amazon, PayPal, GitHub, WhatsApp on many phones, and others offer passkeys. Check each account's security page. |
| Indian banks | Few offer passkeys for net banking yet. Most still use password plus SMS OTP or app-based approval. |

### 5.3 Setting up your first passkey

1. Open your Google account security page, or the Microsoft or Apple equivalent.
2. Choose "Passkeys" and create one on your phone.
3. Create a second passkey on your laptop, or store one in your password manager, so you are not locked out if the phone is lost.
4. Keep your password and recovery options for now. Remove the password only when you are confident you have more than one passkey.

### 5.4 Common worries

**What if I lose my phone?** Passkeys stored in Google Password Manager, Apple Passwords or a cloud password manager sync to your other devices. Keep at least two devices or a recovery method.

**Can my family member use my phone to sign in?** Anyone who can unlock your phone can use its passkeys. Do not share your phone PIN, and use a separate user profile for children where possible.

**Does a passkey replace my UPI PIN?** No. UPI has its own PIN and, since October 2025, optional on-device biometric approval in supported apps. Passkeys are for website and app sign-in.

## 6. Two-factor authentication

### 6.1 The second factor, ranked

| Method | Strength | Notes |
| --- | --- | --- |
| Passkey or hardware security key | Strongest | Resists phishing because it is tied to the real site |
| Authenticator app (TOTP) | Strong | Codes stay on your phone; can still be phished if you type them into a fake page |
| Push approval in an app | Strong, if you read the prompt | Never approve a prompt you did not start |
| SMS or call OTP | Weakest | Exposed to SIM swap, phishing and callers who ask for it |
| Email code | Depends on your email security | Fine only if the email itself is well protected |

SMS OTP is still far better than no second factor. But where a service offers an authenticator app or a passkey, prefer it.

### 6.2 Authenticator apps and backups

Google Authenticator added optional sync to your Google account in April 2023, so codes survive a lost phone. Other apps, such as Microsoft Authenticator and many password managers, also back up codes. Whatever you choose:

- Turn on the app's backup, or save each account's recovery codes.
- When you change phones, move the codes before you reset the old phone.
- Never keep the only copy of your authenticator on a phone you might drop in a river on a trip.

The full walk-through, including which Indian services support authenticator apps, is in [Two-factor authentication in India: apps, keys, SMS and recovery codes](../two-factor-and-recovery/two-factor-authentication-guide-india.md).

### 6.3 Push fatigue

Some attackers who already have your password send dozens of approval prompts at night, hoping you tap "Yes" to make them stop. If you get a sign-in prompt you did not start, deny it and change that account's password at once. It means your password is already known.

## 7. Recovery: plan it before you need it

Account recovery is where good security often breaks. An attacker who cannot guess your password may still reset it through an old phone number or an email you no longer use.

Do this for your main accounts:

1. **Check the recovery phone and email.** Remove numbers you no longer own. Recycled numbers are reissued to new people in India after a period of inactivity.
2. **Save recovery codes.** Print them or write them down. Store them with your important papers, not in your email.
3. **Add a second passkey or security key.** One device is a single point of failure.
4. **Know the official recovery page.** Bookmark it. Never search for "Gmail customer care number"; there is no phone support that will ask for your codes.
5. **Review active sessions.** Every big service has a page that lists signed-in devices. Sign out of anything you do not recognise.

> [!NOTE]
> **A recovery drill**
>
> Once a year, pretend you lost your phone. Can you sign in to your email from a laptop using only what is in your drawer at home? If not, fix that before it happens for real.

Before you wipe, sell or trade in a phone or laptop:

1. Open the vault on the new device with the method you plan to use.
2. Confirm the second step for important accounts works without the old device.
3. Find your recovery codes without the old device.
4. Check that important saved entries are present.
5. Keep the old device until the new setup works.

## 8. India-specific risks: the number, Aadhaar and UPI

### 8.1 Your mobile number

In India the number is linked to bank accounts, UPI, Aadhaar OTPs, income tax, EPFO and DigiLocker. That makes it a bigger target than in countries where banks use apps or cards for sign-in.

- **Set a SIM PIN** so a stolen phone's SIM cannot be used in another handset.
- **Check connections in your name** on Sanchar Saathi (TAFCOP) and report numbers that are not yours.
- **Keep bank alerts on email as well as SMS.** After a SIM replacement, SMS is barred for 24 hours, so email alerts may be your only warning.
- **React within minutes** if your phone shows "No service" for no reason. Call your operator and your bank from another phone.

The details, rules and steps are in [SIM swap fraud in India](../../scams-and-fraud/sim-swap-and-otp/sim-swap-fraud-india.md). If the phone itself is lost or stolen, see [Lost or stolen phone in India: block it on CEIR and protect your accounts](../phone-and-pc-hardening/lost-or-stolen-phone-india-ceir.md).

### 8.2 Aadhaar

Aadhaar authentication can use OTP, fingerprint, iris or face. You can lock your biometrics through UIDAI so they cannot be used until you unlock them. Most people need biometric authentication rarely, so the lock costs little. The steps are in [Lock your Aadhaar biometrics](../data-rights-and-laws/aadhaar-biometric-lock-guide.md).

Share Aadhaar copies only when needed, and use the masked Aadhaar, which hides the first eight digits.

### 8.3 UPI and banking apps

- Use the bank's or the UPI app's own lock in addition to the phone lock.
- Set daily UPI and card limits that match how you actually spend.
- Never install a "support" app at a caller's request. Screen-sharing and remote-access apps let a caller see your PIN and OTP.
- Turn off international and online card use when you do not need it. Most bank apps have a switch.

### 8.4 Broker, demat and mutual fund accounts

Investment accounts are rarely broken by clever hacking. They are taken over with credentials the broker already trusts: a reused password, a phished OTP, or a reset through an email address someone else controls.

- **Treat the registered email as the master key.** Brokers, depositories and fund houses send resets and confirmations there. Give that mailbox your strongest second factor before anything else.
- **Use a different password** for the trading account, the demat login and the bank account that settles trades. They sit behind one payout route.
- **Keep the registered mobile and email current** with every broker, depository and fund house. An old number blocks your own recovery and may help someone else.
- **Use one known bank account for payouts.** A separate account just for market settlements makes an unexpected change easy to spot and limits the damage if the payout route is redirected.
- **Turn on login and trade alerts, and read them.** Check contract notes and your NSDL or CDSL statement against what you expect.
- **Switch off segments you do not use**, such as derivatives or margin, and cancel old mandates and standing instructions.
- **Know the freeze button.** Under a SEBI circular effective 1 July 2024, brokers must let you freeze online access to your trading account through their published channels. During trading hours they must act within 15 minutes and cancel pending orders. Find your broker's freeze option now, before you need it.
- **Install broker apps only from the broker's own website link** or the official store listing it points to. See [Fake trading apps and deepfake investment ads](../../scams-and-fraud/job-and-investment-scams/fake-trading-apps-investment-groups-india.md).
- **Write down the access and recovery details** (broker, depository account, folio numbers, registered contacts) for a trusted family member, kept with your other papers. It helps both after a takeover and if you cannot act yourself.

If you think an investment account was taken over: freeze it with the broker, block the payout bank account, reset email first from a clean device, then report on 1930. The full first-hour plan is in [OTP fraud and account takeover](../../scams-and-fraud/sim-swap-and-otp/otp-fraud-account-takeover-india.md).

## 9. Your phone and computer are part of your accounts

Your accounts are only as safe as the devices that stay signed in to them.

| Device step | Why |
| --- | --- |
| Screen lock with a 6-digit PIN or longer | A stolen unlocked phone exposes everything |
| Automatic updates on | Most attacks use flaws that are already fixed |
| Apps only from Play Store or App Store | APK files sent on WhatsApp are a top fraud route in India |
| Find My Device or Find My turned on | Lets you lock and erase a lost phone |
| Separate user or child profile for kids | Children do not need your banking apps |
| Full-disk encryption on laptops | BitLocker, FileVault or Linux disk encryption protects data if the laptop is stolen |
| An operating system that still gets security updates | Windows 10 reached end of support on 14 October 2025; only enrolled PCs get Extended Security Updates |

If you still use Windows 10, read [Windows 10 after end of support](../../devices-and-apps/windows/windows-10-end-of-support-options.md) for the options.

## 10. Your data rights in India

India's Digital Personal Data Protection Act, 2023, and the DPDP Rules notified in November 2025, give you rights over data that companies hold about you, such as asking for a summary of it, correcting it, erasing it and complaining. The main duties for companies phase in by 13 May 2027. See [The DPDP Act and your data rights](../data-rights-and-laws/dpdp-act-your-data-rights-india.md) for what you can ask for and how.

Data rights do not stop a breach. But they help you know what a company holds, ask it to delete data you no longer want it to keep, and complain if it mishandles it.

## 11. After a data breach

You will receive breach emails, and sometimes you will read about one in the news first. Here is a calm routine.

1. **Find out what leaked.** Email and password? Phone number? Card details? Aadhaar or PAN? The steps differ.
2. **If a password leaked,** change it on that site and on every site where you used the same password. Your password manager's security check can find reuse.
3. **If card details leaked,** block and reissue the card through your bank app. Watch statements for small test charges.
4. **If your phone number leaked,** expect more scam calls and messages. Be extra careful with anyone who already knows your name and order details. Breached order data is how fake courier and refund calls sound so convincing.
5. **If identity documents leaked,** check Sanchar Saathi for SIMs in your name, watch your credit report for loans you did not take, and lock Aadhaar biometrics.
6. **Sign out of other sessions** and review recovery details on the affected account.
7. **Report fraud fast** on 1930 or cybercrime.gov.in if any money moved.

CERT-In is India's national agency for cyber security incidents. It publishes advisories that are useful if you want to check whether a vulnerability affects your devices.

## 12. Setting this up for parents and older relatives

Older relatives are targeted more by scam calls, and they find complex security tiring. Keep it simple.

- Use the phone's built-in password manager and turn on passkeys for their Google or Apple account.
- Add yourself as a recovery contact or a trusted recovery email where the service allows.
- Set daily UPI limits low and keep a larger balance in an account without UPI.
- Write the "never share a code" rule on a card near the phone.
- Agree on a family code word to check that a caller who says they are a relative in trouble is real. Voice cloning makes this worthwhile.
- Visit once in a while and check updates, app installs and active sessions together.

## 13. Children and teens

- Give younger children a supervised account (Google Family Link or Apple Family Sharing) rather than your own phone with your banking apps.
- Teach teens that a password is personal, even with best friends. Many teen account takeovers start with a shared password after a fight.
- Turn on two-factor sign-in for their gaming and social accounts, which are often sold or used for scams.
- Talk about sextortion and blackmail scams openly. The fix is always to tell an adult and report, never to pay.

## 14. A one-hour security plan

```mermaid
flowchart LR
  A["10 min: email<br/>passkey + 2FA + recovery"] --> B["10 min: phone account<br/>passkey + Find My Device"]
  B --> C["5 min: SIM PIN<br/>and email alerts at bank"]
  C --> D["20 min: password manager<br/>import, fix top 10 reused"]
  D --> E["10 min: recovery codes<br/>printed and stored"]
  E --> F["5 min: Aadhaar biometric lock<br/>and Sanchar Saathi check"]
```

| Step | Time | Done when |
| --- | --- | --- |
| Email: passkey, second factor, recovery details | 10 minutes | You can sign in with a passkey and the recovery phone is current |
| Phone account: passkey, Find My Device | 10 minutes | Find My Device shows the phone |
| SIM PIN, bank email alerts | 5 minutes | Phone asks for SIM PIN on restart |
| Password manager: install, import, fix the ten most important reused passwords | 20 minutes | Email, bank, broker and social accounts have unique passwords |
| Recovery codes printed and stored | 10 minutes | Codes are on paper with your important documents |
| Aadhaar biometric lock and Sanchar Saathi check | 5 minutes | Lock is on; no unknown SIMs in your name |

Then, once a month, fix five more accounts in the password manager's reuse list until none are left.

## 15. India vs the world

- **United States.** NIST guidance (SP 800-63B) drives the modern rules: long passwords, no forced changes, phishing-resistant authentication for higher risk. US banks increasingly offer passkeys and app-based approval, but SMS codes are still common.
- **European Union and UK.** Strong customer authentication rules for online payments mean most card and bank payments need two factors, often through a banking app approval rather than SMS. That reduces the value of a stolen SIM.
- **India.** India has strong payment-level protections, such as the UPI PIN, RBI authentication directions in force since 1 April 2026 and per-transaction limits. But sign-in still leans heavily on the mobile number. That makes SIM security and fast reporting more important for Indian users than for most others.

## 16. Common questions

**Is it safe to save passwords in Chrome or on my iPhone?**
Yes, for most people it is far safer than reusing passwords. Protect the Google or Apple account with a passkey and a strong second factor, because it now guards everything.

**Should I write passwords in a notebook?**
A notebook at home is safer than one reused password, because a burglar is a smaller risk than an online breach. But a password manager is better, and the notebook should hold only the master password and recovery codes.

**My bank only offers SMS OTP. What can I do?**
Keep email alerts on, set a SIM PIN, set low limits, and keep most money in an account without UPI or cards. React fast to a dead network.

**Are free VPNs needed for account security?**
No. HTTPS already encrypts your traffic to banks and email. A VPN helps on untrusted networks in some cases, but a bad free VPN can see more of your traffic than the café Wi-Fi does.

**I got a "your account will be blocked" SMS with a link. What now?**
Do not tap the link. Open the bank's official app or type the address yourself. Indian banks are moving to the `.bank.in` domain, which RBI made available only to banks. See [Phishing links and fake bank apps](../../scams-and-fraud/phishing-and-fake-apps/phishing-links-and-fake-bank-apps-india.md).

## Related guides and tools

- [Two-factor authentication in India: apps, keys, SMS and recovery codes](../two-factor-and-recovery/two-factor-authentication-guide-india.md)
- [KeePassXC: one password file synced across your phone and computer](keepassxc-password-sync-across-devices.md)
- [Lock your Aadhaar biometrics](../data-rights-and-laws/aadhaar-biometric-lock-guide.md)
- [The DPDP Act and your data rights](../data-rights-and-laws/dpdp-act-your-data-rights-india.md)
- [How to remove location and other hidden data from photos before sharing](../photo-and-file-metadata/remove-location-from-photos-before-sharing.md)
- [SIM swap fraud in India](../../scams-and-fraud/sim-swap-and-otp/sim-swap-fraud-india.md)
- [Lost or stolen phone in India: block it on CEIR and protect your accounts](../phone-and-pc-hardening/lost-or-stolen-phone-india-ceir.md)
- [Phishing links and fake bank apps](../../scams-and-fraud/phishing-and-fake-apps/phishing-links-and-fake-bank-apps-india.md)
- [OTP fraud and account takeover](../../scams-and-fraud/sim-swap-and-otp/otp-fraud-account-takeover-india.md)
- [Online fraud and scams in India: the full guide](../../scams-and-fraud/reporting-and-recovery/online-fraud-scams-india-guide.md)

[Check a file's hash on your device before you trust a download](https://oriz.in/dev-tools/hash/)<!-- tool: dev-tools hash label -->

## What changed from the old posts

- The old `windows-native-home-server` part 15 (KeePassXC with WebDAV) is now a supporting post linked above, rewritten for current apps and with the self-hosted sync made optional.
- The old Arthanomy article on security hygiene for investment accounts is merged as section 8.4 (broker, demat and mutual fund accounts), with SEBI's voluntary trading account freeze added. Its illustrative interest-cost calculation was dropped.
- Two unpublished blog-oriz-in drafts are merged: "Make a password-manager recovery plan before you lose your phone" (end of section 4.3 and the device checklist in section 7) and "Protect accounts and documents with five free tools" (section 4.4). Firefox advice from the second draft is in the browser choice post.
- The rest of this guide is new.
