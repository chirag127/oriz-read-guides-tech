---
title: "Self-host file sync and photo backup on a home server: Immich, FileBrowser, Syncthing and PocketBase"
description: "How to replace Google Drive and Google Photos at home on a retired laptop or mini-PC: comparing Immich, FileBrowser, ownCloud Infinite Scale and Syncthing, setting up phone camera sync, adding a small SQLite backend with PocketBase, and backing up the server itself."
slug: self-host-file-sync-photo-backup
hub: tech
category: developer-and-web
subcategory: docker-and-homelab
tags: [self-hosting, homelab, immich, syncthing, filebrowser, ocis, pocketbase, photo-backup, webdav, storage]
type: supporting
tldr: "Self-hosting files and photos cuts cloud storage bills once your family passes 200 GB, as long as you still keep an offsite backup. For photos, Immich reached its first stable release (v2.0.0) on 1 October 2025 and is the closest open-source match to Google Photos. For plain file sync between devices, Syncthing needs no central server, while FileBrowser gives a light web interface over any folder and ownCloud Infinite Scale (OCIS) offers WebDAV and cloud-style sharing without a heavy database. For small personal apps, PocketBase packs SQLite, auth and file storage into one binary. Never treat a single home drive as your only copy."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://immich.app/blog/v2.0.0-release
  - https://immich.app/docs/overview/introduction
  - https://docs.syncthing.net/
  - https://filebrowser.org/
  - https://doc.owncloud.com/ocis/next/
  - https://pocketbase.io/docs/
  - https://restic.net/
---

## In short

- **Pick the tool for the job.** One giant suite is rarely the best fit on a 16 GB home laptop. Pair a dedicated photo app with a light file browser or folder sync.
- **Immich for photos.** Immich hit its first stable release (`v2.0.0`) on 1 October 2025. It has mobile background upload, albums, search and face grouping.
- **Syncthing or OCIS for files.** Syncthing syncs folders directly between devices with no central database. FileBrowser puts a fast web UI on any folder. ownCloud Infinite Scale (OCIS) gives you WebDAV and share links in one Go binary.
- **PocketBase for small app data.** If your personal projects need a database, auth and file uploads without running PostgreSQL and an object store, PocketBase ships as a single executable backed by SQLite.
- **One home drive is not a backup.** Your home server is copy 2. You still need an offsite copy for photos and documents you cannot replace.

This post is a supporting guide to [Turn an old laptop into a home server in India](old-laptop-home-server-india-guide.md) and [Back up your phone and computer: the 3-2-1 guide](../../devices-and-apps/backups-and-migration/backup-phone-and-computer-india-guide.md).

## Choosing the right stack

| Tool | Best for | Typical RAM | Runs without Docker? | Main trade-off |
| --- | --- | --- | --- | --- |
| Immich | Family photo and video library with mobile apps | 1.5 to 4 GB (more during ML jobs) | Docker Compose is the supported path | Needs PostgreSQL + Redis; heavier than a plain gallery |
| Syncthing | Syncing folders between phone, laptop and server | 50 to 150 MB | Yes (single binary on Linux and Windows) | Not a web gallery; syncs deletions too unless versioning is on |
| FileBrowser | Fast web file manager over existing folders | 30 to 80 MB | Yes (single binary) | No desktop sync client |
| ownCloud Infinite Scale (OCIS) | WebDAV, desktop/mobile sync and share links | 250 to 600 MB | Yes (single binary) | Smaller plugin ecosystem than Nextcloud |
| Nextcloud | Full office suite, calendar, contacts, files | 1 to 2+ GB | Docker recommended | Heavier to tune and upgrade |
| PocketBase | Backend (SQLite + auth + files) for personal web apps | 30 to 100 MB | Yes (single binary) | Single-node SQLite; not for clustered writes |

On a retired 16 GB laptop, a clean split works well: **Immich** for photos (if running Linux/Docker), or **Syncthing + FileBrowser** if you want a very light native Windows or Linux setup. RAM figures in the table are rough observations, not vendor numbers; check your own with Task Manager or `htop`.

```mermaid
flowchart LR
  Ph["Phone<br/>(Immich or Syncthing app)"] -- "over LAN or Tailscale" --> Srv["Home server<br/>(SSD for DB, HDD for media)"]
  Lap["Laptop"] -- "WebDAV / Syncthing / browser" --> Srv
  Srv -- "nightly Restic encrypted backup" --> Off["Offsite copy<br/>(Cloudflare R2 or USB drive at family home)"]
```

## 1. Storage layout before you install anything

Put databases and thumbnails on the **SSD**, and bulk photos and videos on the **large HDD** (internal or USB 3.0). On a single-drive laptop, at least separate them into clean top-level directories so your backup script knows what is irreplaceable and what is regenerable cache.

```text
/srv/data/          (or D:\HomeServer\Data on Windows)
  photos/           # Irreplaceable originals -> back up offsite
  documents/        # Irreplaceable PDFs, vaults -> back up offsite
  media/            # Movies/shows -> do NOT pay to back up offsite
  apps/
    immich-db/      # Database dump nightly -> back up offsite
    pocketbase/     # SQLite data -> back up offsite
```

> [!WARNING]
> **USB drives and power cuts in India**
>
> External USB hard drives disconnect cleanly only when unmounted. If your area has brief power cuts, a laptop battery (capped at 60 to 80 percent) keeps the laptop alive, but a wall-powered 3.5-inch external HDD will still lose power and risk filesystem corruption. Prefer a bus-powered 2.5-inch drive plugged into the laptop, or put the desktop HDD on a small UPS.

## 2. Option A: Immich for a full Google Photos replacement

Immich reached its first stable release (`v2.0.0`) on 1 October 2025, which moved it out of the "breaking changes every month" phase. It runs via Docker Compose on Linux (or WSL2 on Windows).

### Practical settings for an old laptop

- **Keep machine learning on CPU or offload it.** Smart search and face recognition spike CPU during the first bulk import of 20,000 photos. In **Administration, Jobs**, lower concurrency to `1` or `2` so the laptop stays cool and responsive.
- **Set a storage template.** Turn on a readable folder template such as `{{y}}/{{MM}}/{{filename}}`. If you ever stop using Immich, your originals sit in clean year/month folders.
- **Use Tailscale for remote upload.** Instead of opening your photo library to the public internet, install Tailscale on the server and family phones. Set the Immich app's local server URL to your LAN IP and external URL to the Tailscale IP or MagicDNS name.
- **Do not stream huge videos through Cloudflare's free CDN proxy.** If you expose Immich on a domain, see the Cloudflare terms note in [Turn an old laptop into a home server](old-laptop-home-server-india-guide.md).

## 3. Option B: lightweight file sync without Docker

If you run native Windows (from the older `windows-native-home-server` setup) or a low-RAM Linux machine, single-binary tools avoid Docker overhead completely.

### Syncthing for automatic phone and laptop sync

1. Install Syncthing on the server and on your laptop (`winget install Syncthing.Syncthing` on Windows, or `apt install syncthing` on Debian/Ubuntu).
2. Add your phone's DCIM/Camera folder as **Send Only** on the phone and **Receive Only** (or **Send & Receive** with **Simple File Versioning** enabled) on the server.
3. Turn on **File Versioning** on the server folder. Without versioning, deleting a photo on your phone deletes it on the server too — sync is not a backup.

### FileBrowser for web access and quick shares

FileBrowser is one small binary that turns any directory into a clean web drive with user accounts, image previews and expiring share links.

- Point its root directory at your `documents` or `photos` folder.
- Bind it to `127.0.0.1:8081` and put Caddy in front with HTTPS (or keep it on Tailscale only).
- On Windows, wrap it with NSSM (or a scheduled task at startup); on Linux, use a `systemd` unit.

### ownCloud Infinite Scale (OCIS) for WebDAV

If you need a **WebDAV** endpoint — for example to sync a KeePassXC vault or mount a drive on Windows and macOS — OCIS runs as a single Go binary with no MySQL or PHP stack.

- Initialize it once (`ocis init`), keep its data directory on the main storage drive, and put it behind Caddy.
- Pair it with [KeePassXC across devices](../../privacy-and-security/passwords-and-passkeys/keepassxc-password-sync-across-devices.md) if you want self-hosted password sync.

## 4. PocketBase for small personal apps

Many home-server owners spin up PostgreSQL, Redis and an S3 server just to host a tiny expense tracker or bookmark app. **PocketBase** bundles an embedded SQLite database (in WAL mode), user authentication, a REST API, realtime subscriptions and local file storage into a single executable under 50 MB.

- Start it with `./pocketbase serve --http="127.0.0.1:8090"`.
- Back it up safely by using PocketBase's built-in **Backups** schedule (which uses SQLite's online backup API rather than copying a live `.db` file mid-write) and letting Restic push the zip archives offsite.

## 5. Backups: do not skip this

Self-hosting moves the risk from a cloud provider's billing page to your own hard drive.

1. **Database dumps first.** Dump Immich's PostgreSQL database daily (`pg_dumpall`) before backing up the folder. Copying raw Postgres data files while the server is running can produce a corrupt backup.
2. **Encrypted offsite copy.** Use **Restic** to back up your `documents/`, `photos/` (or the most important years if the library is huge) and database dumps to an external drive kept at a relative's house or to object storage. See [Self-hosted PostgreSQL, R2 backups and server migration](self-host-postgres-r2-backups-migration.md).
3. **Test one restore** every six months.

## India vs the world

In the US and Europe, residential upload speeds and cheap multi-terabyte cloud plans make offsite backup of a 2 TB photo library straightforward. In India, many city fibre plans now advertise equal upload and download speeds, which makes home photo upload fast; check your own plan, because upload speed varies by ISP and plan. Cloud storage plans still add up across a 4-person family. On the other hand, power cuts and summer heat (38 to 45 C in rooms without AC) shorten hard-drive life. Keep the server in a ventilated spot and monitor drive SMART temperatures.

## Related guides and tools

- [Turn an old laptop into a home server in India](old-laptop-home-server-india-guide.md)
- [Back up your phone and computer: the 3-2-1 guide](../../devices-and-apps/backups-and-migration/backup-phone-and-computer-india-guide.md)
- [Self-hosted PostgreSQL, R2 backups and server migration](self-host-postgres-r2-backups-migration.md)
- [KeePassXC: one password file synced across devices](../../privacy-and-security/passwords-and-passkeys/keepassxc-password-sync-across-devices.md)

[Resize or compress photos on your device before sharing a link](https://oriz.in/images/compress/)<!-- tool: images compress label -->

## What changed from the old posts

- Merged `windows-native-home-server` parts 3 (OCIS, FileBrowser, PocketBase) and 14 (photo storage and mobile sync) into one OS-neutral guide.
- Added **Immich** (now at stable v2.0.0, released 1 October 2025) and **Syncthing** with file versioning alongside the lighter single-binary Windows tools.
- Removed the raw PowerShell image-recompression loop from part 14, because overwriting original camera files destroys quality; keep originals intact and let the gallery generate thumbnails.
