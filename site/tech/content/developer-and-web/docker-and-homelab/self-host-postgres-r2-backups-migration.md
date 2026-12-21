---
title: "Self-hosted PostgreSQL, Cloudflare R2 offsite backups and cloud-to-home-server migration"
description: "How to tune PostgreSQL and MariaDB on a 16 GB home server, what to use for local S3 storage after MinIO community edition went source-only and maintenance-only in late 2025, how to automate encrypted backups to Cloudflare R2's 10 GB free tier, and a zero-panic checklist for migrating apps from cloud PaaS to your own machine."
slug: self-host-postgres-r2-backups-migration
hub: tech
category: developer-and-web
subcategory: docker-and-homelab
tags: [postgresql, backups, restic, cloudflare-r2, minio, s3, homelab, migration, database-tuning, self-hosting]
type: supporting
tldr: "Running your own PostgreSQL on a 16 GB home laptop is easy if you cap shared_buffers (around 512 MB to 1 GB) and max_connections so the database never starves other services. For local S3 object storage, do not start a new setup on MinIO Community Edition: MinIO stopped publishing official community binaries in October 2025 and moved the repository into maintenance mode in December 2025; use Garage, SeaweedFS or direct Cloudflare R2 instead. Automate encrypted nightly dumps with Restic to Cloudflare R2 (10 GB storage, 1 million Class A ops, 10 million Class B ops and egress free every month). When moving an app off a paid cloud host, migrate data first, verify on a staging subdomain, lower DNS TTL to 60 seconds, then cut over."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://www.postgresql.org/docs/current/runtime-config-resource.html
  - https://www.postgresql.org/docs/current/backup-dump.html
  - https://developers.cloudflare.com/r2/pricing/
  - https://restic.net/
  - https://github.com/minio/minio/tree/RELEASE.2025-10-15T17-29-55Z
  - https://garagehq.deuxfleurs.fr/
---

## In short

- **Keep databases lean on a shared laptop.** Cap PostgreSQL memory (`shared_buffers`, `work_mem`, `max_connections`) so a rogue query cannot trigger the OS out-of-memory killer.
- **Skip MinIO for new home servers.** MinIO Community Edition dropped official binaries in October 2025 and entered maintenance mode in December 2025. For local S3, look at **Garage** or **SeaweedFS**, or skip local S3 and write straight to **Cloudflare R2** for small buckets.
- **Cloudflare R2's free tier is generous for backups.** Standard storage includes **10 GB-month**, **1 million Class A operations**, **10 million Class B operations** and **zero egress fees** every month.
- **Always dump before backing up.** Use `pg_dump` or `pg_dumpall`, then push encrypted snapshots with **Restic**.
- **Migrate in four calm phases.** Database sync, file/secret sync, parallel verification on a temporary subdomain, then low-TTL DNS cutover.

This post supports [Turn an old laptop into a home server in India](old-laptop-home-server-india-guide.md).

## 1. Memory-safe PostgreSQL on a 16 GB home laptop

Default PostgreSQL settings assume a tiny machine, while cloud tuning guides assume a dedicated database server. On a shared 16 GB home server running 8 to 12 apps, give PostgreSQL a clear ceiling in `postgresql.conf`:

```ini
# Reasonable starting point for a shared 16 GB home server
shared_buffers = 512MB
effective_cache_size = 2GB
work_mem = 8MB
maintenance_work_mem = 128MB
max_connections = 50
wal_compression = on
checkpoint_completion_target = 0.9
```

Why `max_connections = 50` matters: each idle connection holds several megabytes of RAM, and each active sort can allocate `work_mem`. Fifty connections with `8MB` `work_mem` keeps worst-case query RAM bounded. If you run many small microservices, create **separate databases and roles** inside one PostgreSQL instance rather than spinning up five separate Postgres containers.

If a legacy app requires MySQL, run **MariaDB** with `innodb_buffer_pool_size = 256M` to `512M` rather than the heavy Oracle MySQL defaults.

## 2. What happened to MinIO — and what to use for S3 now

> [!WARNING]
> **Do not start a new homelab on MinIO Community Edition**
>
> Our older home-server post recommended MinIO for local S3 storage. In 2025, MinIO removed the full admin UI from its community edition, switched to source-only distribution (ending official precompiled binaries and Docker images) in October 2025, and put the community repository into maintenance mode in December 2025. Do not build new homelab workflows around it.

| Need | Better choice in 2026 | Why |
| --- | --- | --- |
| Small buckets (under 10 GB) for app uploads or backups | **Cloudflare R2 directly** | Zero local upkeep, free egress, 10 GB free |
| Self-hosted S3-compatible storage on a home server | **Garage** (open source, lightweight Rust binary) | Tiny RAM footprint, actively maintained, S3 API |
| Self-hosted S3 + POSIX filesystem for large media | **SeaweedFS** | Scales cleanly on commodity drives |
| Single-app file uploads on a personal project | Local disk folder + Restic backup | Simplest; skip S3 until you actually need it |

## 3. Offsite backups to Cloudflare R2 with Restic

Cloudflare R2 Standard storage gives you **10 GB/month free**, **1 million Class A (write/list) operations**, **10 million Class B (read) operations**, and **$0 egress** — which means testing a full restore costs nothing. (Note: the free tier applies to Standard storage, not Infrequent Access.)

```mermaid
flowchart LR
  PG["PostgreSQL<br/>(pg_dumpall)"] --> Stage["Local staging folder<br/>/srv/backups/dumps/"]
  Files["App configs & .kdbx vaults"] --> Restic["Restic<br/>(deduplicated + AES-256 encrypted)"]
  Stage --> Restic
  Restic -- "nightly S3 upload" --> R2["Cloudflare R2<br/>(10 GB free tier, $0 egress)"]
  Restic -- "monthly copy" --> USB["Offline USB drive"]
```

### Step-by-step setup

1. In the Cloudflare dashboard, create an **R2 bucket** (for example `homelab-backups`) in Standard storage class.
2. Create an **R2 API Token** scoped strictly to **Object Read & Write** on that single bucket. Note the Account ID, Access Key ID and Secret Access Key.
3. Install **Restic** (`apt install restic` on Linux, or `winget install restic.restic` on Windows).
4. Set environment variables in a root/admin-only file (never commit it to Git):
   - `AWS_ACCESS_KEY_ID`
   - `AWS_SECRET_ACCESS_KEY`
   - `RESTIC_REPOSITORY=s3:https://<ACCOUNT_ID>.r2.cloudflarestorage.com/homelab-backups`
   - `RESTIC_PASSWORD=<long random passphrase stored on paper>`
5. Initialize once: `restic init`.
6. Schedule a nightly script (via `systemd` timer or Windows Task Scheduler):

```bash
#!/usr/bin/env bash
set -euo pipefail
source /etc/restic/env

# 1. Logical database dump (safe while Postgres is live)
pg_dumpall -U postgres | gzip > /srv/backups/dumps/postgres-all.sql.gz

# 2. Push encrypted, deduplicated snapshot to R2
restic backup /srv/backups/dumps /srv/apps/configs /srv/data/documents

# 3. Prune old snapshots to stay well inside the 10 GB free tier
restic forget --keep-daily 7 --keep-weekly 4 --keep-monthly 6 --prune

# 4. Verify repository integrity (subset check)
restic check --read-data-subset=5%
```

Because Restic deduplicates blocks across snapshots and compresses them, 7 daily + 4 weekly + 6 monthly snapshots of databases, configs and personal PDFs usually occupy well under 2 to 4 GB.

## 4. Cloud-to-home-server migration checklist

Moving a live side project off a paid VPS or PaaS (Render, Railway, Fly.io) onto your home laptop goes smoothly when you never cut over until the new copy is proven.

### Phase A: Prepare and lower DNS TTL (24 hours before)

- Drop the DNS record TTL for the app's subdomain to **60 seconds** (or **Auto** on Cloudflare) a day ahead so cutover propagates fast.
- Confirm your home server's Restic backup job and UPS/battery cap are already running.
- Check that the app is a good fit for a home server (personal tools, hobby projects, staging — not revenue-critical storefronts that cannot tolerate a broadband cut).

### Phase B: Rehearse the database and asset copy

1. Run a dry-run dump from the cloud database (`pg_dump --format=custom --no-owner --no-acl`) and restore it (`pg_restore`) into your local PostgreSQL instance.
2. Copy uploaded assets and `.env` secrets to the home server. Never commit `.env` files to Git; rotate any API keys that lived on the old host after cutover.
3. Point a temporary subdomain (such as `test.yourdomain.com`) through Caddy and Cloudflare Tunnel (or Tailscale) at the home copy and test login, writes and file uploads.

### Phase C: Cutover window

1. Put the cloud app into brief read-only or maintenance mode so no writes are lost mid-dump.
2. Take the final `pg_dump` and restore it to the home server.
3. Switch the production DNS / Cloudflare Tunnel route to the home server.
4. Watch Caddy access logs and app logs for 30 minutes.

### Phase D: Weekly and monthly stability habits

| Cadence | Check | Why |
| --- | --- | --- |
| Automated daily | Restic backup + failure alert (Telegram or email) | Silent backup failures are worse than no backup |
| Automated hourly | Uptime Kuma ping on critical endpoints | Know when home broadband or an app drops |
| Monthly | `restic restore` of one DB dump into a scratch database | Proves the backup actually restores |
| Monthly | OS security patches + SMART disk health + battery check | Prevents sudden drive failure and swollen batteries |
| Quarterly | Verify `RESTIC_PASSWORD` paper copy is still safe | Without it, R2 snapshots are unreadable |

## India vs the world

Cloudflare R2 bills in US dollars once you pass 10 GB, and Indian debit/credit cards sometimes fail international recurring mandates unless international e-commerce is enabled. Staying inside the 10 GB free tier (by backing up databases, configs, code and critical documents to R2 while keeping multi-hundred-GB photo archives on a second local HDD at a relative's house) gives you zero-billing offsite resilience without card-mandate headaches.

## Related guides and tools

- [Turn an old laptop into a home server in India](old-laptop-home-server-india-guide.md)
- [Database indexing internals](../apis-and-data-formats/database-indexing-internals.md)
- [MVCC and isolation levels](../apis-and-data-formats/mvcc-and-isolation-levels.md)
- [Home server auth, monitoring, logs and status pages](home-server-auth-monitoring-logs-status.md)
- [Back up your phone and computer: the 3-2-1 guide](../../devices-and-apps/backups-and-migration/backup-phone-and-computer-india-guide.md)

[Build and test your nightly backup cron schedule on your device](https://oriz.in/dev-tools/cron/)<!-- tool: dev-tools cron label -->

## What changed from the old posts

- Merged `windows-native-home-server` parts 10 (databases, MinIO, R2 backups) and 25 (migration and maintenance checklist) into one OS-neutral guide.
- Replaced the MinIO setup with an explicit 2025 status warning (source-only October 2025, maintenance mode December 2025) and current alternatives (Garage, SeaweedFS, direct R2).
- Replaced plain `aws s3 sync` with **Restic** so offsite backups are encrypted before leaving the home laptop and deduplicated to fit inside R2's 10 GB free tier.
