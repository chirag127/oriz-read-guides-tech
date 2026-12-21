---
title: "Browser extensions: how to tell a safe one from a risky one, and how to clean up the ones you have"
description: "A plain guide to browser extension safety on Chrome, Edge, Firefox and Brave: what permissions like 'read and change all your data on all websites' really mean, how good extensions get sold and turned bad, coupon and price-tracker risks, a 10-minute audit of the extensions you already have, and safer settings for family computers."
slug: browser-extension-safety-guide
hub: tech
category: privacy-and-security
subcategory: browser-and-dns-privacy
tags: [browser-extensions, chrome, edge, firefox, permissions, privacy, malware, coupon-extensions, safety-check]
type: supporting
tldr: "An extension with permission to 'read and change all your data on all websites' can see every page you open, including your bank, email and UPI web pages. Install as few extensions as you can, only from the official store, only from developers you can identify, and only when the permissions match the job. Good extensions are sometimes sold to new owners who add tracking or ad injection in an update, so review your list every few months. Remove anything you do not use, limit site access to 'on click' or to specific sites where the browser allows it, and use a separate browser profile with no extensions for banking. Chrome's Safety Check and the Edge and Firefox add-on pages help you find extensions that were removed from the store."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://developer.chrome.com/docs/extensions/develop/migrate/mv2-deprecation-timeline
  - https://support.google.com/chrome_webstore/answer/2664769
  - https://support.google.com/chrome/answer/187443
  - https://support.mozilla.org/en-US/kb/tips-assessing-safety-extension
  - https://support.microsoft.com/en-us/microsoft-edge/add-turn-off-or-remove-extensions-in-microsoft-edge-9c0ec68c-2fbc-2f2c-9ff0-bdc76f46b026
  - https://github.com/uBlockOrigin/uBOL-home
  - https://bitwarden.com/help/integrated-authenticator/
  - https://darkreader.org/
  - https://github.com/gildas-lormeau/SingleFile
  - https://www.zotero.org/download/
  - https://joplinapp.org/help/apps/clipper/
---

## In short

- **Extensions can see a lot.** The broad "all websites" permission means the extension can read and change every page you open.
- **Fewer is safer.** Each extension is code from another company running inside your browser.
- **Permissions should match the job.** A colour picker does not need your browsing history.
- **Good extensions can turn bad.** Popular extensions are sometimes sold, and the new owner pushes a harmful update.
- **Audit every few months.** Remove what you do not use and restrict site access for the rest.
- **Bank in a clean profile.** A browser profile with no extensions removes the risk for your most sensitive pages.

This post is part of [Account security in India](../passwords-and-passkeys/account-security-india-guide.md), the main guide for privacy and security.

## Glossary

- **Extension or add-on**: a small program that adds features to a browser.
- **Permission**: what the extension is allowed to access, such as tabs, history, downloads or website data.
- **Host permission or site access**: which websites the extension can read and change.
- **Manifest V3**: the current Chrome extension platform. Google says Manifest V2 extensions were disabled for all Chrome users from Chrome 138 in July 2025.
- **Browser profile**: a separate set of history, cookies, passwords and extensions inside the same browser.

## 1. What an extension can actually do

Browsers ask you to approve permissions when you install an extension. The wording is short and easy to skip. Here is what the common ones mean in practice:

| Permission text (Chrome style) | What it allows | Who really needs it |
| --- | --- | --- |
| Read and change all your data on all websites | See and edit every page, including forms you type into | Ad blockers, password managers, some accessibility tools |
| Read and change your data on a few named sites | Same, but only on those sites | Tools for one service, such as a GitHub helper |
| Read your browsing history | See every URL you have visited | History search tools; rarely anything else |
| Manage your downloads | See and start downloads | Download managers |
| Change your search settings | Replace your search engine | Search engine extensions only |
| Manage your apps, extensions and themes | Turn other extensions on or off | Very few; be wary |
| Communicate with cooperating native applications | Talk to a program installed on your computer | Password managers, smart card and signing tools |

> [!WARNING]
> **All websites means your bank too**
>
> An extension that can read and change data on all websites can, in principle, read what you type on a bank login page or change a UPI ID shown on a payment page. Most such extensions are honest. The permission is still the same, so trust only well-known ones with it.

## 2. How good extensions turn bad

The pattern has repeated for years across Chrome, Edge and Firefox:

1. A developer builds a useful free extension and gets many users.
2. A buyer offers money for it. The developer sells.
3. The new owner pushes an update that adds tracking, affiliate link swapping, ad injection or worse.
4. The update installs automatically on every user's browser.

You did nothing, but your browser now runs different code. That is why a one-time check at install is not enough.

Warning signs after an update:

- New ads or pop-ups on sites that never had them.
- Your search engine or new tab page changed by itself.
- Links on shopping sites redirect through odd domains.
- The extension asks for new permissions.
- The store listing now shows a different developer name.

## 3. Coupon, cashback and price-tracker extensions

These are popular during Indian sale seasons. They need to read shopping pages to work, so they usually ask for broad site access. Some also rewrite affiliate links, which can take the commission from the creator or site that sent you there. Some have been found collecting browsing data.

If you use one:

- Pick a well-known one with a clear privacy policy and a named company.
- Limit its site access to the shopping sites you use, where your browser allows it.
- Turn it off when you are not shopping.

For checking real sale prices without an extension, see [Festival sales: fake discounts and dark patterns](../../smart-buying-india/sale-seasons-and-deals/festival-sale-fake-discounts-dark-patterns-india.md).

## 4. Before you install: a two-minute check

1. **Install only from the official store**: Chrome Web Store, Microsoft Edge Add-ons, Firefox Add-ons (addons.mozilla.org). Never from a link in an email, an ad or a chat message, and never as a file someone sends you.
2. **Check the developer.** Is there a real website, a company name and a contact address? Does the name match the product it claims to be?
3. **Read the permissions.** Do they match the job? A dark mode extension needs page access; a calculator does not.
4. **Read recent reviews**, especially low ones. Sort by newest. Complaints about new ads or redirects are a red flag.
5. **Check when it was last updated.** Very old extensions may stop working; very new ones from unknown developers are unproven.
6. **Prefer the browser's built-in feature** if one exists. Modern browsers have built-in password managers, screenshot tools, reading modes, translation and PDF viewers.

> [!NOTE]
> **Store badges help, but are not a guarantee**
>
> The Chrome Web Store marks some extensions as Featured or from an Established Publisher, and Firefox marks Recommended add-ons that Mozilla reviews more closely. These lower the risk. They do not remove the need to read the permissions.

## 5. A 10-minute audit of your current extensions

### Open the extension page

- **Chrome**: type `chrome://extensions` in the address bar.
- **Edge**: `edge://extensions`.
- **Firefox**: `about:addons`.
- **Brave**: `brave://extensions`.

### For each extension, ask three questions

1. **Did I install this, and do I still use it?** If not, remove it.
2. **Do I recognise the developer?** If not, look it up. If you cannot find a real developer, remove it.
3. **Does it need access to all sites?** If not, restrict it.

### Restrict site access

In Chrome and Edge, open an extension's **Details** and set **Site access** to:

- **On click**: the extension works only when you click its icon on a page.
- **On specific sites**: list only the sites where you need it.
- **On all sites**: only for tools that truly need it, such as an ad blocker or password manager.

Firefox shows permissions on each add-on's page, and Manifest V3 add-ons in Firefox let you control site access per site.

### Use Safety Check

Chrome's **Settings > Privacy and security > Safety Check** reviews passwords, updates and extensions. It can point out extensions that were removed from the Chrome Web Store, for example for breaking policy or containing malware, so you can review and remove them [LIKELY: wording varies by Chrome version].

## 6. A clean profile for banking and government sites

Create a second browser profile with **no extensions** and use it only for:

- net banking and card portals,
- tax, Aadhaar, EPFO and other government portals,
- your main email account's security settings.

In Chrome and Edge, click your profile picture and choose **Add profile**. In Firefox, use `about:profiles`. Give it a different colour so you always know which one you are in.

This one habit removes extension risk from the pages where it would hurt most.

## 7. Family and shared computers

- Parents and older relatives often have toolbars and "PDF converter" extensions installed by accident through ads. Check their browsers when you visit.
- On a shared family PC, give each person their own browser profile.
- Turn on the browser's enhanced or standard safe browsing protection.
- Teach one rule: if a site says "install this extension to continue", close the tab.

Related advice on fake sites and downloads is in [Phishing links and fake bank apps](../../scams-and-fraud/phishing-and-fake-apps/phishing-links-and-fake-bank-apps-india.md).

## 8. If you think an extension misbehaved

1. **Remove it** from the extensions page.
2. **Reset browser settings** if your search engine, home page or new tab page changed. Chrome and Edge have a "Reset settings" option.
3. **Change passwords** for sites you used while it was installed, starting with email and banking. Do this from the clean profile.
4. **Check bank and card statements** for unknown transactions. If money moved, follow the steps in [Online fraud and scams in India](../../scams-and-fraud/reporting-and-recovery/online-fraud-scams-india-guide.md).
5. **Report it** to the store from the extension's listing page.
6. **Scan the computer** with the built-in security tool, such as Microsoft Defender on Windows.

## A small starter set, one job each

An extension should earn its place by solving a problem you really have. These six free extensions each do one clear job. They are candidates to check, not a list to install in full.

| Job | Candidate | Limit to know |
| --- | --- | --- |
| Block unwanted content | uBlock Origin Lite | A separate, Manifest V3 product; not identical to full uBlock Origin |
| Fill unique passwords | Bitwarden | Storing TOTP keys is free; generating the codes needs Premium or a paid organisation |
| Dark themes for bright pages | Dark Reader | Can break forms or hide controls on some sites; it is not an eye-strain treatment |
| Save an offline copy of a page | SingleFile | A saved form page is not proof that you submitted it |
| Save research references | Zotero Connector | Needs the Zotero desktop app; check the imported title, author and date |
| Clip pages into notes | Joplin Web Clipper | Needs the Joplin desktop app with its clipper service turned on |

Install each one from the link on the project's own website, so you do not pick up a lookalike clone. Then:

1. Check the publisher and the permissions shown at install.
2. Narrow site access where the browser allows it, without breaking the feature you need.
3. Test with public, non-sensitive pages before you use it on signed-in accounts.
4. If a payment or sign-in page breaks, change the setting for that site only.

For research, start with Zotero Connector and add SingleFile only if offline copies matter. For passwords, set up recovery for the vault before you add more extensions. See [Account security in India](../passwords-and-passkeys/account-security-india-guide.md) for that.

## Extensions and Manifest V3

Chrome moved all extensions to Manifest V3. Google's timeline says Manifest V2 extensions were disabled for all users on all channels by July 2025, from Chrome 138, and Chrome 139 removed the remaining enterprise exception. Some older ad blockers were replaced by "Lite" versions with fewer filtering options. Firefox continues to support its own extension platform with broader blocking abilities. If an old extension stopped working, look for its Manifest V3 version from the same developer, not a lookalike from someone else.

## India vs the world

Extension risks are the same everywhere, because the stores are global. Two India-specific points:

- Many Indian users bank, file taxes and use government portals from a desktop browser on a shared family computer, so a clean profile matters more.
- Sale-season shopping extensions are heavily promoted in India; treat their permissions with the same care as any other.

## Common questions

**Is an ad blocker safe?**
A well-known open-source ad blocker from the official store is generally considered low risk and can block malicious ads. It needs all-sites access to work, so pick one with a long, public track record.

**Do extensions slow down the browser?**
Yes, many do, especially ones that run on every page. Removing unused ones often makes the browser faster.

**Are extensions on phones a risk?**
Most mobile browsers support few or no extensions. Some do, and the same rules apply.

## Related

- [Account security in India](../passwords-and-passkeys/account-security-india-guide.md)
- [Two-factor authentication in India](../two-factor-and-recovery/two-factor-authentication-guide-india.md)
- [Phishing links and fake bank apps](../../scams-and-fraud/phishing-and-fake-apps/phishing-links-and-fake-bank-apps-india.md)
- [KeePassXC password sync across devices](../passwords-and-passkeys/keepassxc-password-sync-across-devices.md)
- [Pick a free browser and move to it safely](../../devices-and-apps/browsers/free-browser-choice-and-safe-migration.md)

## What changed from the old posts

- New post.
- The unpublished blog-oriz-in draft "Six free Chrome extensions worth installing for a specific job" is merged as the starter set section, with its free-plan limits kept.
