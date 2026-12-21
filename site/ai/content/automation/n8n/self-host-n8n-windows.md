---
title: "Self-Host n8n on Windows Without Docker: Node.js, NSSM, PM2 and AI Workflows"
description: "How to install and run n8n natively on Windows using Node.js, fix the Windows settings-file permissions crash, run it as a background service with NSSM or PM2, expose webhooks safely and understand the Sustainable Use License."
slug: self-host-n8n-windows
hub: ai
category: automation
subcategory: n8n
tags: [n8n, self-hosting, windows, automation, workflows, nssm, pm2, webhooks, ai-automation]
type: supporting
tldr: "You can self-host n8n on Windows without Docker or WSL by installing Node.js LTS, installing n8n in its own folder, and setting N8N_ENFORCE_SETTINGS_FILE_PERMISSIONS=false so it does not fail on Windows NTFS permissions. Wrap it in NSSM (as a Windows service) or PM2 so it restarts on boot. Keep it bound to 127.0.0.1 and expose only webhooks through a reverse proxy or tunnel. n8n's Community Edition is free to self-host under the Sustainable Use License for internal business and personal use, not for reselling n8n itself."
author: "Chirag Singhal"
published: 2026-06-06
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://docs.n8n.io/deploy/host-n8n
  - https://docs.n8n.io/choose-how-to-use-n8n
  - https://docs.n8n.io/n8n-community-license/community-license/license-faq
  - https://docs.n8n.io/deploy/host-n8n/community-edition-features
  - https://support.n8n.io/article/can-i-use-your-license-for-my-use-case
  - https://github.com/n8n-io/n8n
  - https://nodejs.org/en/download
  - https://nssm.cc/
  - https://pm2.keymetrics.io/docs/usage/quick-start/
---

n8n is a visual workflow automation tool. You join triggers (a webhook, a schedule, a Telegram message, a new row in a sheet) to actions (calling an LLM API, querying a database, sending an email) on a canvas, and drop into JavaScript or Python whenever a node is not enough.

Most guides tell you to run n8n in Docker on Linux. On a Windows laptop or an old desktop used as a home server, Docker Desktop eats gigabytes of RAM just for its virtual machine. Running n8n directly on Windows with Node.js uses a fraction of the memory and has no virtualisation layer to break.

This post is the updated n8n half of an earlier oriz.in Windows home-server guide. The Uptime Kuma monitoring half belongs in the Tech hub. For the wider picture of AI workflows, read [AI automation and workflows: the complete guide](../zapier-and-make/ai-automation-workflows-guide.md).

## Why self-host n8n instead of paying for cloud plans

| | n8n self-hosted (Community) | n8n Cloud | Zapier Free |
| --- | --- | --- | --- |
| Monthly fee | Rs 0 (your own hardware and power) | Paid per month in EUR | $0 (100 tasks a month) |
| Execution limits | Only your CPU, RAM and disk | Plan execution caps | Strict task caps |
| Local access | Can call local Ollama, local files, local databases | Cloud only unless tunnelled | Cloud only |
| Data location | Stays on your own PC | Provider's servers | Provider's servers |
| Maintenance | You handle updates and backups | Managed for you | Managed for you |

For an Indian developer, freelancer or small shop running an old PC at home, electricity for a low-power Windows box is a few hundred rupees a year, and you avoid foreign-currency subscription billing and task caps.

### Know the licence before you build a product on it

n8n is **source-available**, not OSI open source. The self-hosted Community Edition is released under n8n's **Sustainable Use License (SUL)**. According to n8n's own licence FAQ:

- You can self-host the Community Edition for free for personal use, internal business workflows and client consulting where you build workflows for a client.
- You cannot offer n8n itself as a hosted service where customers bring their own credentials to run workflows on your multi-tenant n8n server, unless you buy a commercial licence.

Read n8n's official licence FAQ before building anything customer-facing.

## Architecture: keep the editor local, tunnel only what needs the web

```mermaid
flowchart LR
  U[Your browser on LAN] -->|127.0.0.1:5678| N[n8n on Node.js]
  W[Telegram or Stripe webhook] -->|HTTPS| T[Cloudflare Tunnel or Caddy]
  T -->|127.0.0.1:5678/webhook| N
  N --> DB[(SQLite in n8n_data)]
  N --> L[Local Ollama or Cloud AI API]
```

Never open port 5678 directly on your router. Bind n8n to `127.0.0.1` so only the local machine can reach it. When you need public webhooks (for Telegram bots, GitHub or payment notices), put a reverse proxy or a Cloudflare Tunnel in front of it, and protect the editor with strong login credentials.

## Step 1: install Node.js LTS and Git

Check n8n's current Node.js requirement in its docs before installing; n8n tracks active Node.js LTS releases (Node 20 or 22 LTS). Open PowerShell as Administrator:

```powershell
winget install --id Git.Git -e --accept-source-agreements --accept-package-agreements
winget install --id OpenJS.NodeJS.LTS -e --accept-source-agreements --accept-package-agreements
```

Close and reopen PowerShell so `PATH` updates, then verify:

```powershell
node --version
npm --version
```

## Step 2: install n8n in an isolated folder

Installing n8n globally with `npm install -g n8n` often runs into Windows permission issues and makes upgrades messy. Install it inside its own folder instead:

```powershell
New-Item -ItemType Directory -Force -Path "C:\Server\n8n"
New-Item -ItemType Directory -Force -Path "C:\Server\data\n8n_data"
New-Item -ItemType Directory -Force -Path "C:\Server\logs"

Set-Location C:\Server\n8n
npm init -y
npm install n8n
```

To upgrade later, you stop the service, run `npm install n8n@latest` in `C:\Server\n8n`, and start the service again, after backing up `C:\Server\data\n8n_data`.

## Step 3: fix the Windows settings-file crash

> [!WARNING]
> **The Windows NTFS permissions gotcha**
>
> n8n checks Unix-style file permissions (such as `0600`) on its config file so other OS users cannot read your encryption key. Windows uses NTFS Access Control Lists rather than Unix mode bits, so that check can fail on startup. Set `N8N_ENFORCE_SETTINGS_FILE_PERMISSIONS=false` and lock down the `C:\Server\data\n8n_data` folder using Windows NTFS permissions instead.

Create `C:\Server\n8n\start-n8n.ps1`:

```powershell
$env:N8N_PORT = "5678"
$env:N8N_LISTEN_ADDRESS = "127.0.0.1"
$env:N8N_ENFORCE_SETTINGS_FILE_PERMISSIONS = "false"
$env:N8N_USER_FOLDER = "C:\Server\data\n8n_data"
$env:GENERIC_TIMEZONE = "Asia/Kolkata"
$env:TZ = "Asia/Kolkata"

# Set this once you have a public HTTPS URL for webhooks
# $env:WEBHOOK_URL = "https://n8n.example.com/"

& "C:\Server\n8n\node_modules\.bin\n8n.cmd" start
```

Setting `GENERIC_TIMEZONE` and `TZ` to `Asia/Kolkata` avoids the classic mistake where a "9 AM daily report" runs at 2:30 PM IST because n8n defaulted to UTC.

Test it manually first:

```powershell
powershell -ExecutionPolicy Bypass -File C:\Server\n8n\start-n8n.ps1
```

Open `http://127.0.0.1:5678` in your browser and create the owner account. Press `Ctrl+C` in PowerShell once you confirm it loads cleanly.

## Step 4: run n8n in the background on boot

You have two solid choices on Windows: **NSSM** (a real Windows service) or **PM2** (a Node.js process manager).

### Option A: NSSM (recommended for servers)

NSSM (the Non-Sucking Service Manager) wraps any executable as a true Windows Service. It starts before any user logs in and restarts n8n automatically if it crashes.

```powershell
winget install --id NSSM.NSSM -e --accept-source-agreements --accept-package-agreements
nssm install n8n
```

In the NSSM dialog:

- **Application Path:** `C:\Windows\System32\WindowsPowerShell\v1.0\powershell.exe`
- **Startup directory:** `C:\Server\n8n`
- **Arguments:** `-NoProfile -ExecutionPolicy Bypass -File C:\Server\n8n\start-n8n.ps1`
- **Details tab, Startup type:** `Automatic`
- **I/O tab, Output (stdout):** `C:\Server\logs\n8n.log`
- **I/O tab, Error (stderr):** `C:\Server\logs\n8n-errors.log`
- **File rotation tab:** enable rotation so logs do not fill your drive.

Start and check the service:

```powershell
nssm start n8n
nssm status n8n
```

### Option B: PM2 (easier if you run several Node apps)

If you already manage Node.js apps with PM2, create `C:\Server\ecosystem.config.js`:

```javascript
module.exports = {
  apps: [
    {
      name: "n8n",
      script: "./n8n/node_modules/n8n/bin/n8n",
      args: "start",
      cwd: "C:/Server",
      env: {
        N8N_PORT: 5678,
        N8N_LISTEN_ADDRESS: "127.0.0.1",
        N8N_ENFORCE_SETTINGS_FILE_PERMISSIONS: "false",
        N8N_USER_FOLDER: "C:/Server/data/n8n_data",
        GENERIC_TIMEZONE: "Asia/Kolkata",
        TZ: "Asia/Kolkata"
      }
    }
  ]
};
```

Start it and check logs:

```powershell
npm install -g pm2
pm2 start C:\Server\ecosystem.config.js
pm2 save
pm2 status
pm2 logs n8n --lines 50
```

PM2 on Windows needs a startup hook (such as a Windows Task Scheduler entry running `pm2 resurrect` at boot) if you want it to survive a reboot without logging in. NSSM handles boot-time startup natively, which is why it is usually less trouble on a headless Windows box.

## Step 5: connect n8n to local AI or cloud APIs

One of the best reasons to self-host n8n on Windows is pairing it with a local model running on the same machine:

1. **Local Ollama.** Run Ollama on `http://127.0.0.1:11434` (see [Run an LLM locally on a 16 GB laptop](../../local-ai/hardware-ram-gpu-and-quantization/run-llm-locally-16gb-laptop.md)). In n8n, add the Ollama Chat Model node and point Base URL at `http://127.0.0.1:11434`. Because both are on the same machine without Docker networking, `127.0.0.1` works directly with no `host.docker.internal` hacks.
2. **Cloud APIs.** Use your own Gemini, OpenAI, Anthropic or Groq key in n8n's Credentials screen. Credentials are encrypted on disk using the encryption key stored inside `N8N_USER_FOLDER/.n8n/config`.
3. **Structured JSON output.** When chaining an LLM node into a database or email node, validate the JSON shape before acting on it. You can test sample JSON payloads in [JSON Formatter & Validator](https://oriz.in/dev-tools/json/)<!-- tool: dev-tools json -->.

## Backups, encryption key and safety

If your hard drive fails, three things let you rebuild in ten minutes:

1. **The encryption key** in `C:\Server\data\n8n_data\.n8n\config` (or set explicitly via `N8N_ENCRYPTION_KEY`). Without this key, backed-up credentials cannot be decrypted.
2. **The SQLite database** (`database.sqlite` in the same folder), which holds all workflows, credentials and execution history. Stop the service or use SQLite's online backup command before copying it so you do not copy a half-written file.
3. **Exported workflow JSON files.** Export important workflows to a private Git repository so you have clean version history and diffs.

Also prune old execution data by setting `EXECUTIONS_DATA_PRUNE=true` and `EXECUTIONS_DATA_MAX_AGE=168` (7 days) in your startup script. Without pruning, a workflow that runs every five minutes will slowly fill your disk.

## Common Windows issues and fixes

| Problem | Cause | Fix |
| --- | --- | --- |
| Startup error mentioning settings file permissions | Unix `0600` check failing on NTFS | Set `N8N_ENFORCE_SETTINGS_FILE_PERMISSIONS=false` and restrict NTFS folder ACLs to your account |
| Webhooks show `http://localhost:5678/...` instead of your domain | `WEBHOOK_URL` not set | Set `$env:WEBHOOK_URL = "https://your-domain/"` and restart n8n |
| Scheduled workflows run 5.5 hours off | UTC default timezone | Set both `GENERIC_TIMEZONE` and `TZ` to `Asia/Kolkata` |
| SQLite `SQLITE_BUSY` errors under heavy load | Too many concurrent workflows on SQLite | Switch `DB_TYPE=postgresdb` with a local PostgreSQL instance |
| Disk fills up over months | Execution logs never pruned | Enable `EXECUTIONS_DATA_PRUNE=true` and set `EXECUTIONS_DATA_MAX_AGE` |

## Frequently asked questions

### How much RAM does native n8n use on Windows?

Idle n8n on Node.js typically sits around a few hundred megabytes of RAM, far less than running Docker Desktop plus a Linux VM. Heavy workflows that process large files or binary attachments need more memory temporarily.

### Is n8n really free to self-host?

The Community Edition is free to self-host indefinitely under the Sustainable Use License for personal and internal business use. Some enterprise features (such as SSO, external secrets vaults and advanced environments) require a paid licence key.

### Should I use SQLite or PostgreSQL?

SQLite is fine for personal automations and a handful of workflows. Move to PostgreSQL once you run many concurrent webhooks or want stronger backup tooling.

### Can n8n trigger from WhatsApp or Telegram without a static IP?

Yes. For Telegram, you can either use polling (no public URL needed) or expose the webhook path over HTTPS using a Cloudflare Tunnel. For WhatsApp Cloud API, you need a public HTTPS webhook URL, which a tunnel provides without opening router ports. See [WhatsApp and Telegram AI bots](../whatsapp-and-telegram-bots/whatsapp-telegram-ai-bots.md).

## Related

- Pillar: [AI automation and workflows: the complete guide](../zapier-and-make/ai-automation-workflows-guide.md)
- [Zapier vs Make vs n8n: free limits and India costs](../zapier-and-make/zapier-vs-make-vs-n8n.md)
- [Run an LLM locally on a 16 GB laptop](../../local-ai/hardware-ram-gpu-and-quantization/run-llm-locally-16gb-laptop.md)
- [WhatsApp and Telegram AI bots: APIs, rules and costs in India](../whatsapp-and-telegram-bots/whatsapp-telegram-ai-bots.md)
