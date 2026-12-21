---
title: "KeePassXC: one encrypted password file synced across your phone and computer, for free"
description: "How to set up KeePassXC on Windows, Mac or Linux, open the same vault on Android and iPhone, sync it with a cloud folder, Syncthing or your own WebDAV server, fill passwords in the browser, and back it up so you never lose it."
slug: keepassxc-password-sync-across-devices
hub: tech
category: privacy-and-security
subcategory: passwords-and-passkeys
tags: [keepassxc, password-manager, kdbx, keepassdx, keepass2android, strongbox, keepassium, webdav, syncthing, self-hosting]
type: supporting
tldr: "KeePassXC is a free, open-source password manager that keeps every password in one encrypted .kdbx file on your own devices. The file is locked with a master password (and optionally a key file), so any cloud folder can sync it without the provider being able to read it. Use KeePassXC on the computer, KeePassDX or KeePass2Android on Android, and Strongbox or KeePassium on iPhone. Sync with Google Drive, OneDrive, Dropbox, Syncthing or a WebDAV server you run. Edit on one device at a time to avoid sync conflicts, and keep at least two offline backups of the file and the master password on paper."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://keepassxc.org/docs/
  - https://keepassxc.org/docs/KeePassXC_UserGuide
  - https://keepass.info/help/kb/kdbx_4.html
  - https://github.com/Kunzisoft/KeePassDX
  - https://www.keepassium.com/
  - https://strongboxsafe.com/
  - https://docs.syncthing.net/
---

## In short

- **One file, your rules.** KeePassXC stores all your passwords in a single encrypted `.kdbx` file. No company account is needed.
- **The cloud cannot read it.** The file is encrypted on your device before it is synced, so Google Drive, OneDrive or your own server only ever sees scrambled data.
- **Every platform has an app.** KeePassXC on Windows, macOS and Linux; KeePassDX or KeePass2Android on Android; Strongbox or KeePassium on iPhone and iPad.
- **Sync is your job.** Any folder sync works. Edit on one device at a time, and let the apps merge when conflicts happen.
- **Backups are your job too.** Keep extra copies of the file and write the master password on paper.

This post goes deeper on one option from [Account security in India](account-security-india-guide.md).

## Who this is for

KeePassXC suits you if you want a free password manager, do not want your vault held by a company, and are happy to handle sync and backups yourself. If you want something that just works for parents, the built-in Google or Apple password manager is easier. Both are far better than reusing passwords.

| Need | KeePassXC | Built-in Google or Apple | Cloud manager (Bitwarden, 1Password) |
| --- | --- | --- | --- |
| Cost | Free | Free | Free tier or paid |
| Works across Android, iPhone and Windows | Yes, with separate apps | Partly | Yes |
| Vault held by a company | No | Yes | Yes, encrypted |
| Sync and backup effort | You do it | Automatic | Automatic |
| Family sharing | Shared file, manual | Limited | Built in on family plans |
| Passkeys | Supported in recent versions | Yes | Yes |

## How the file stays safe

```mermaid
flowchart LR
  A["KeePassXC on laptop"] -- "encrypts locally" --> F["vault.kdbx"]
  F -- "sync folder<br/>(Drive, OneDrive, Syncthing, WebDAV)" --> C["Cloud or home server<br/>sees only encrypted bytes"]
  C --> M["Phone app<br/>KeePassDX / Strongbox"]
  M -- "decrypts locally<br/>with master password" --> P["Your passwords"]
```

The KDBX 4 format encrypts the whole database with AES-256 or ChaCha20, and slows down password guessing with the Argon2 key derivation function. That means each guess at your master password costs real time and memory. A long passphrase then makes brute force hopeless.

You can also add a **key file**: a small random file that must be present to open the vault. It adds a second factor, but if you lose the key file, you lose the vault. Most people are better served by a long master password plus good backups.

## Step 1: set up KeePassXC on the computer

1. Download KeePassXC from the official site (`keepassxc.org`) or install it with your system's package manager. On Windows, `winget install KeePassXC.KeePassXC` works.
2. Choose **Create new database**. Name it, for example `vault.kdbx`.
3. Keep the default encryption settings. KeePassXC picks KDBX 4 with Argon2.
4. Set a master password: a passphrase of five or more random words. Do not reuse any other password.
5. Save the file inside the folder you will sync (see Step 3).
6. Write the master password on paper. Store it with your important documents.

[Generate a long passphrase for your master password on your device](https://oriz.in/tools/security/password/)<!-- tool: tools/security password label -->

### Import your old passwords

Chrome, Edge, Firefox and most password managers can export to a CSV file. KeePassXC can import CSV through **Database, Import**. After importing:

- delete the CSV file at once, and empty the recycle bin, because it holds every password in plain text,
- run **Database, Reports, Health Check** to find weak and reused passwords,
- fix the most important accounts first: email, bank, broker, phone account.

## Step 2: browser auto-fill

1. In KeePassXC open **Settings, Browser Integration** and tick your browser.
2. Install the **KeePassXC-Browser** extension from the browser's official store.
3. Click the extension, choose **Connect** and give the connection a name.

The extension fills only when the website address matches the saved entry. That is a useful phishing check: if it does not offer to fill, look hard at the address bar.

## Step 3: pick a sync method

| Method | Effort | Good to know |
| --- | --- | --- |
| Google Drive, OneDrive or Dropbox folder | Low | Simple. The provider holds the encrypted file only. Mobile apps can open the file through the provider. |
| Syncthing | Medium | Device-to-device sync with no cloud. Devices must be online at the same time to sync. |
| WebDAV on your own server or NAS | High | Full control. Needs a server with HTTPS and backups. |
| Manual copy to a USB drive | Low, but easy to forget | Fine as a backup, poor as daily sync |

For most people a cloud folder is the right start. The file is encrypted, and the cloud account just stores bytes. Protect that cloud account with two-factor sign-in anyway, so nobody can delete your file.

### Using your own WebDAV server

If you already run a home server, a WebDAV share is a neat way to sync. The older version of this post set up ownCloud Infinite Scale as the WebDAV server on Windows. Any WebDAV server works, including Nextcloud and a small Caddy or rclone setup. Rules:

- Serve it only over HTTPS. Do not expose plain HTTP.
- Use a separate username and password for the WebDAV share, not your vault master password.
- Back up the server. A home server is a single box in one house.

The home server setup is covered in [Turn an old laptop into a home server in India](../../developer-and-web/docker-and-homelab/old-laptop-home-server-india-guide.md) and file sync in [Self-host file sync and photo backup](../../developer-and-web/docker-and-homelab/self-host-file-sync-photo-backup.md).

## Step 4: open the vault on your phone

### Android

- **KeePassDX** (open source) opens the file through Android's file picker, which can reach Google Drive, OneDrive and local Syncthing folders.
- **KeePass2Android** can also connect directly to WebDAV and several clouds, and caches a local copy.

Turn on biometric unlock in the app so you do not type the long master password every time. Set the app to lock after a few minutes, and turn on its **auto-fill service** in Android settings so it can fill apps and websites.

### iPhone and iPad

- **Strongbox** and **KeePassium** both open KDBX files from iCloud Drive, other cloud providers and WebDAV, and work with iOS password AutoFill.
- Some features in these apps need a paid tier. The free tiers are enough to open and use a vault.

## Step 5: avoid sync conflicts

Two devices editing the same file at the same time is the main risk. If your laptop and phone both save changes before syncing, the cloud may keep both copies with names like `vault (conflict).kdbx`.

- Edit on one device, wait for sync, then use another.
- If a conflict file appears, open the main vault in KeePassXC and use **Database, Merge from database** to merge the conflict copy in. Then delete the conflict copy.
- Many mobile apps merge automatically when they detect the file changed.

## Step 6: backups you can trust

Your vault is precious. Losing it can lock you out of everything.

1. **Automatic versions.** Most cloud folders keep old versions of files for some days. Check that yours does.
2. **KeePassXC backup on save.** In Settings, turn on backup before saving. It keeps a copy next to the vault.
3. **Offline copy.** Every month, copy the vault to a USB drive kept at home. It is useless without the master password, so this is safe.
4. **Paper.** The master password, and the key file location if you use one.

See the full backup routine in [Back up your phone and computer: the 3-2-1 guide for India](../../devices-and-apps/backups-and-migration/backup-phone-and-computer-india-guide.md).

## Passkeys and TOTP codes in KeePassXC

Recent KeePassXC versions can store passkeys and fill them through the browser extension, and can also hold TOTP secrets and show six-digit codes. That is convenient. But it puts your password and your second factor in one file. For your main email and banking, keeping the authenticator codes in a separate app is a reasonable extra layer. See [Two-factor authentication in India](../two-factor-and-recovery/two-factor-authentication-guide-india.md).

## Sharing with family

- **Separate vaults are cleanest.** Each person has their own file and master password.
- **A shared vault for shared accounts** (OTT, electricity board, gas booking) can sit in a shared folder, with a master password the family agrees on.
- **Emergency access.** Seal the master password in an envelope with a trusted person, or note in your will where it is kept.

## India vs the world

Password manager advice is the same everywhere. The Indian twist is that the most important logins, bank and UPI, still rely on the SIM for OTPs, so the vault protects your email and app passwords, while the SIM PIN and quick reporting protect the money side. Self-hosting sync is also cheaper in India than a paid cloud manager for a large family, but only if someone in the family will maintain it.

## Common questions

**What if I forget the master password?**
There is no reset. That is the point of the design. This is why the paper copy matters.

**Is it safe to keep the vault on Google Drive?**
Yes, if the master password is long and unique. Google sees only encrypted data.

**Can KeePassXC be hacked?**
The file format is strong. The weak points are a short master password, malware on your computer that reads the screen or keyboard, or a phone with no screen lock. Keep devices updated and locked.

## Related

- [Account security in India: the full guide](account-security-india-guide.md)
- [Two-factor authentication in India](../two-factor-and-recovery/two-factor-authentication-guide-india.md)
- [Back up your phone and computer: the 3-2-1 guide](../../devices-and-apps/backups-and-migration/backup-phone-and-computer-india-guide.md)
- [Self-host file sync and photo backup](../../developer-and-web/docker-and-homelab/self-host-file-sync-photo-backup.md)

## What changed from the old posts

- Rewritten from `windows-native-home-server` part 15 ("Replacing paid password managers"). The old post required an ownCloud WebDAV server; now any sync folder works and self-hosting is optional.
- Added: Android and iPhone app choices, conflict handling, the KDBX 4 and Argon2 detail, passkeys and TOTP storage, and family sharing.
- Removed: the claim that commercial cloud managers are inherently riskier. Good cloud managers encrypt vaults on the device too; the trade-off is control, not basic safety.
