---
title: "Home server webhooks, GitOps auto-deploy, scheduled jobs and email alerts: Telegram, GitHub, cron and Cloudflare Email Routing"
description: "How to host secure Telegram bot webhooks using X-Telegram-Bot-Api-Secret-Token, trigger HMAC-verified GitHub auto-deploys on a home server, wrap Windows Task Scheduler or systemd timers with failure alerts, and combine Cloudflare Email Routing with Mailrise for free inbound and outbound notifications."
slug: home-server-webhooks-gitops-cron-email
hub: tech
category: developer-and-web
subcategory: docker-and-homelab
tags: [homelab, telegram-bot, webhooks, github-webhooks, gitops, cron, task-scheduler, cloudflare-email-routing, mailrise, self-hosting]
type: supporting
tldr: "A home server behind Cloudflare Tunnel and Caddy can receive real HTTPS webhooks without opening a single router port. For Telegram bots, register your HTTPS endpoint on port 443 with setWebhook and a secret_token, then verify the X-Telegram-Bot-Api-Secret-Token header on every request. For GitOps auto-deploys, verify GitHub's X-Hub-Signature-256 HMAC header using a constant-time comparison before running a locked-down deploy script. Wrap every scheduled job (systemd timer on Linux or Task Scheduler on Windows) so non-zero exit codes send an alert. Never run a raw outbound SMTP server on a residential IP; use Cloudflare Email Routing for free inbound forwarding and a relay or Mailrise gateway for server alerts."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://core.telegram.org/bots/api
  - https://docs.github.com/en/webhooks/using-webhooks/validating-webhook-deliveries
  - https://developers.cloudflare.com/email-routing/
  - https://github.com/YoRyan/mailrise
  - https://caddyserver.com/docs/
  - https://learn.microsoft.com/en-us/windows/win32/taskschd/task-scheduler-start-page
---

## In short

- **Verify every inbound webhook cryptographically.** Anyone on the internet can POST to a public URL. Check Telegram's `X-Telegram-Bot-Api-Secret-Token` header and GitHub's `X-Hub-Signature-256` HMAC signature before acting.
- **Reply fast, work asynchronously.** Both Telegram and GitHub expect a quick HTTP `200`. Acknowledge the webhook immediately and run builds or heavy work in the background.
- **Wrap scheduled jobs so failures scream.** A cron job or Task Scheduler entry that fails silently at 03:00 is invisible until you need a backup that never ran.
- **Skip self-hosted outbound mail servers.** Residential Indian IPs sit on global spam blocklists. Use **Cloudflare Email Routing** for free inbound domain forwarding (`you@yourdomain.com` to Gmail) and **Mailrise** (or a direct Telegram/ntfy webhook) to turn legacy SMTP alerts into chat notifications.

This post supports [Turn an old laptop into a home server in India](old-laptop-home-server-india-guide.md).

## 1. Secure Telegram bot webhooks

Polling (`getUpdates`) works for quick tests, but webhooks let your bot sit idle at near-zero CPU until a message arrives. Telegram's Bot API delivers HTTPS webhooks on ports **443, 80, 88 or 8443** — port **443** behind Caddy and Cloudflare Tunnel is the cleanest choice.

### The two security rules

1. **Set a `secret_token` when calling `setWebhook`.** Telegram accepts a token of 1 to 256 characters (`A-Z`, `a-z`, `0-9`, `_`, `-`) and sends it on every delivery in the `X-Telegram-Bot-Api-Secret-Token` HTTP header.
2. **Compare with constant-time equality** (`crypto.timingSafeEqual` in Node.js or `hmac.compare_digest` in Python) and reject anything missing or mismatched with HTTP `403`.

```javascript
import crypto from "node:crypto";
import http from "node:http";

const SECRET = Buffer.from(process.env.TG_WEBHOOK_SECRET || "", "utf8");

function validSecret(headerVal) {
  if (typeof headerVal !== "string") return false;
  const got = Buffer.from(headerVal, "utf8");
  return got.length === SECRET.length && crypto.timingSafeEqual(got, SECRET);
}

http.createServer((req, res) => {
  if (req.method !== "POST" || req.url !== "/tg-hook") {
    res.writeHead(404).end();
    return;
  }
  if (!validSecret(req.headers["x-telegram-bot-api-secret-token"])) {
    res.writeHead(403).end();
    return;
  }
  // Read bounded body (e.g. max 1 MB), respond 200 fast, then handle update
  res.writeHead(200).end("ok");
}).listen(3100, "127.0.0.1");
```

Never put your bot token inside the URL path in logged reverse-proxy configs if you can avoid it; the secret header stays out of default access logs.

## 2. GitHub webhook auto-deploy (lightweight GitOps)

Instead of paying for a PaaS just to run `git pull && npm run build`, a 60-line webhook listener on your home server can deploy personal projects automatically on push to `main`.

```mermaid
sequenceDiagram
  participant G as GitHub
  participant C as Cloudflare Tunnel + Caddy
  participant D as Local deployer (127.0.0.1:3101)
  participant S as Deploy script (locked)
  G->>C: POST /deploy + X-Hub-Signature-256
  C->>D: Forward over localhost
  D->>D: Verify HMAC-SHA256 on raw body + branch == refs/heads/main
  D-->>G: 202 Accepted (immediate)
  D->>S: Acquire lockfile, git fetch/reset, build, restart service
  S-->>D: Send Telegram alert on success or failure
```

### Guardrails that prevent a bad deploy from wrecking your server

- **Verify `X-Hub-Signature-256` against the raw request bytes**, not re-serialized JSON. GitHub computes `sha256=<hex>` using your shared webhook secret.
- **Allowlist repositories and branches.** Map `owner/repo` to a hardcoded local directory and fixed script. Never pass fields from the webhook JSON payload into a shell command string — that turns a leaked secret into remote code execution.
- **Use a lockfile.** If you push two commits 20 seconds apart, two builds running at once will corrupt `node_modules` or `dist/`. Queue or skip if a deploy lock is held.
- **Keep build artifacts separate from live files** (build into a temp dir or run `npm ci --ignore-scripts` where safe, then restart the service only if the build exits `0`).
- **Send a failure alert** containing the last 20 lines of build output so you know immediately when a deploy broke.

## 3. Scheduled jobs that actually tell you when they fail

Whether you use `systemd` timers on Linux or **Windows Task Scheduler** on Windows, the schedule itself is easy (see [Cron expressions explained](../terminal-and-shell/cron-expressions-guide.md)). The part people get wrong is **silent failure**.

A simple wrapper script around every scheduled job solves four problems at once:

1. **Logging:** writes stdout and stderr with timestamps to a rotating log file.
2. **Overlap protection:** exits cleanly if yesterday's job is still running.
3. **Failure alerting:** if the command returns a non-zero exit code, posts the job name, exit code and tail of stderr to Telegram or email.
4. **Dead-man's switch:** on exit `0`, pings an Uptime Kuma Push URL so you still get alerted if the scheduler service itself died or the laptop was unplugged.

| OS | Best native scheduler | Advantage over `node-cron` inside an app |
| --- | --- | --- |
| Linux | `systemd` `.service` + `.timer` (`Persistent=true`) | Runs missed jobs after reboot, logs to `journald`, no extra daemon |
| Windows | Task Scheduler (`schtasks` / PowerShell `Register-ScheduledTask`) | Starts without user login, retries on failure, zero idle RAM |
| Cross-platform app jobs | `cron` inside a container or `node-cron` | Only when the schedule must travel with the app codebase |

[Verify your cron schedule and next run times on your device](https://oriz.in/dev-tools/cron/)<!-- tool: dev-tools cron label -->

## 4. Free domain email forwarding and SMTP alert gateways

Hosting a full mail server (Postfix/Dovecot) on a home internet connection is a trap: residential IP ranges are listed on Spamhaus and similar blocklists, so Gmail and Outlook silently drop or spam-folder your outbound mail.

Split inbound domain email from outbound server alerts:

| Direction | Recommended free setup | Why it works |
| --- | --- | --- |
| **Inbound** (`hello@yourdomain.com` -> your Gmail/Proton) | **Cloudflare Email Routing** | Free on Cloudflare DNS, handles MX/SPF/DKIM cleanly, zero home-server maintenance |
| **Outbound server alerts** (apps that only speak SMTP) | **Mailrise** on `127.0.0.1:8025` | Accepts local SMTP from legacy tools (SMART disk monitors, Grafana, Uptime Kuma) and translates them into Telegram, Discord, Slack or ntfy notifications via Apprise |
| **Outbound transactional mail** (user signup/reset emails for a public app) | Dedicated transactional SMTP/API relay (Resend, Brevo, Postmark, AWS SES) | Proper IP reputation, DKIM/SPF/DMARC alignment |

### Setting up Cloudflare Email Routing in 5 minutes

1. In Cloudflare Dashboard for your domain, open **Email, Email Routing**.
2. Add and verify your destination address (for example your personal Gmail).
3. Let Cloudflare add the required `MX` and `TXT` (SPF) records automatically.
4. Create custom rules such as `alerts@yourdomain.com` or `contact@yourdomain.com` forwarding to your destination.

### Translating legacy SMTP alerts with Mailrise

Bind Mailrise **strictly to `127.0.0.1:8025`** — never expose an unauthenticated SMTP relay to the LAN or internet. Point local services (like Grafana alerting or a disk-health monitor) at `127.0.0.1:8025`, and configure Mailrise's `mailrise.conf` to forward messages to your Telegram bot chat ID. Now every tool that only knows how to send email pings your phone instantly without touching external SMTP servers.

## India vs the world

Residential lines worldwide often have outbound port **25** blocked or filtered to curb botnet spam, so test before you plan anything around it. Indian home broadband also commonly shares IPv4 addresses behind CGNAT. That makes self-hosted SMTP doubly impractical in India, and makes the **Cloudflare Email Routing (inbound) + Mailrise to Telegram (local alerts)** combination the cleanest zero-rupee architecture.

## Related guides and tools

- [Turn an old laptop into a home server in India](old-laptop-home-server-india-guide.md)
- [Home server security, monitoring, logs and status pages](home-server-auth-monitoring-logs-status.md)
- [Cron expressions explained](../terminal-and-shell/cron-expressions-guide.md)
- [Self-hosted PostgreSQL, R2 backups and server migration](self-host-postgres-r2-backups-migration.md)

[Check SHA-256 hashes and webhook HMAC signatures on your device](https://oriz.in/dev-tools/hash/)<!-- tool: dev-tools hash label -->

## What changed from the old posts

- Merged `windows-native-home-server` parts 8 (Telegram bot webhooks), 9 (GitOps webhook deployer), 16 (cron/Task Scheduler wrappers) and 18 (Cloudflare Email Routing and Mailrise) into one OS-neutral automation guide.
- Updated Telegram webhook verification to use the official `X-Telegram-Bot-Api-Secret-Token` header with constant-time comparison, and hardened the GitOps deployer rules against shell injection and concurrent deploys.
