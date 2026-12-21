---
title: "Home server security, monitoring, logs and status pages: Authelia, Umami, Prometheus, Loki, Alloy and Uptime Kuma"
description: "How to protect self-hosted dashboards behind Authelia single sign-on, track privacy-friendly site visits with Umami, collect metrics and logs with Prometheus, Grafana, Loki and Grafana Alloy (replacing EOL Promtail), watch structured JSON errors, and publish an Uptime Kuma status page."
slug: home-server-auth-monitoring-logs-status
hub: tech
category: developer-and-web
subcategory: docker-and-homelab
tags: [homelab, authelia, umami, prometheus, grafana, loki, grafana-alloy, uptime-kuma, observability, self-hosting]
type: supporting
tldr: "Once a home server runs more than two apps, you need two things: a single login gate in front of admin tools and lightweight monitoring that tells you before a disk fills or a service dies. Put Authelia behind Caddy's forward_auth (or keep admin panels on Tailscale only). For site analytics without third-party trackers, run Umami on your existing PostgreSQL database. For metrics and logs, Prometheus plus Grafana and Loki run comfortably on a 16 GB laptop — use Grafana Alloy as the log collector, because Promtail reached end of life on 2 March 2026. Add Uptime Kuma for heartbeat checks and a clean public status page, and log app errors as structured JSON so alerts are easy to filter."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://www.authelia.com/integration/proxies/caddy/
  - https://umami.is/docs
  - https://prometheus.io/docs/introduction/overview/
  - https://grafana.com/docs/loki/latest/send-data/promtail/
  - https://grafana.com/docs/alloy/latest/set-up/migrate/from-promtail/
  - https://github.com/louislam/uptime-kuma
  - https://caddyserver.com/docs/caddyfile/directives/forward_auth
---

## In short

- **Do not expose naked admin panels.** Put internal tools behind Tailscale only, or gate them with **Authelia** via Caddy's `forward_auth` directive.
- **Privacy-friendly analytics.** **Umami** tracks page views without cookies or invasive scripts, and shares your existing PostgreSQL database.
- **Replace Promtail with Grafana Alloy.** Grafana Promtail reached official end of life on **2 March 2026** and is no longer maintained. New Loki setups should collect logs with **Grafana Alloy**.
- **Structured JSON logs beat heavy error-tracking suites.** Full Sentry self-hosting can eat gigabytes of RAM; on a 16 GB laptop, structured JSON logs shipped to Loki (or watched by a small script) catch crashes at a fraction of the memory.
- **Uptime Kuma for heartbeats and status pages.** One small Node.js process checks every endpoint and sends Telegram or email alerts when something drops.

This post supports [Turn an old laptop into a home server in India](old-laptop-home-server-india-guide.md).

## 1. Putting single sign-on in front of self-hosted apps (Authelia + Caddy)

Many self-hosted tools ship with basic or no authentication, or no two-factor sign-in. Before exposing any dashboard on a subdomain, ask first whether it needs to be public at all: if only you use it, keeping it on **Tailscale** is safer and simpler than putting it on the internet.

When a subdomain does need browser access from outside your tailnet, **Authelia** acts as a single authentication portal with TOTP or passkey two-factor sign-in. Caddy checks every incoming request against Authelia before forwarding it to your app.

```mermaid
flowchart LR
  U["Browser"] --> C["Caddy<br/>(HTTPS reverse proxy)"]
  C -- "forward_auth check" --> A["Authelia<br/>(session + 2FA)"]
  A -- "200 OK" --> C
  C --> App["Protected app<br/>(Grafana, FileBrowser, etc.)"]
  A -- "401 -> login page" --> U
```

A minimal Caddy snippet using `forward_auth`:

```caddyfile
metrics.yourdomain.com {
    forward_auth 127.0.0.1:9091 {
        uri /api/authz/forward-auth
        copy_headers Remote-User Remote-Groups Remote-Name Remote-Email
    }
    reverse_proxy 127.0.0.1:3000
}
```

Rules that avoid lockouts:

- Store Authelia's session secret, storage encryption key and user password hashes outside any Git repository.
- Always test `auth.yourdomain.com` in a private window before locking down your main dashboards.
- Keep SSH or Tailscale access open so a broken reverse-proxy rule never locks you out of the laptop.

## 2. Privacy-friendly website analytics (Umami)

If you run personal sites or documentation pages and want traffic counts without shipping visitor data to third-party ad networks, **Umami** is light, open source and runs on Node.js plus PostgreSQL.

- Point `DATABASE_URL` at a dedicated database inside your existing home-server PostgreSQL instance (see [Self-hosted PostgreSQL and R2 backups](self-host-postgres-r2-backups-migration.md)).
- Serve Umami's small tracking script behind Caddy with HTTPS and short cache headers.
- Remember that if your home broadband goes down, a self-hosted analytics script will time out unless the tracker loads asynchronously (`defer`) — always include `defer` so a home power cut never slows down a public static site hosted on Cloudflare Pages or GitHub Pages.

## 3. Metrics and logs without starving a 16 GB laptop

| Layer | Tool | What it answers | Memory discipline |
| --- | --- | --- | --- |
| Host metrics | `node_exporter` (Linux) or `windows_exporter` (Windows) | CPU temp/load, RAM, disk free space, network | Tiny (< 30 MB) |
| Time-series store | **Prometheus** | Keeps 15 to 30 days of metrics and evaluates alert rules | Cap retention with `--storage.tsdb.retention.time=15d` and `--storage.tsdb.retention.size=2GB` |
| Log store | **Grafana Loki** | Indexes labels only, stores compressed log chunks | Keep label cardinality low (app name, level — never user ID or request ID as a label) |
| Log collector | **Grafana Alloy** | Ships app logs and journal/event logs to Loki | Replaces deprecated Promtail |
| Dashboards & alerts | **Grafana** | Charts, log search and alert routing to Telegram/email | One instance reads both Prometheus and Loki |

> [!WARNING]
> **Do not install Promtail on a new setup**
>
> Our older `windows-native-home-server` guide installed **Promtail** alongside Loki. Grafana moved Promtail into long-term support in February 2025 and ended its life on **2 March 2026**; it is no longer maintained. Install **Grafana Alloy** instead, which reads Promtail-style pipelines and ships both logs and metrics.

### Four alerts every home server actually needs

Do not build twenty noisy dashboards you never open. Four alerts prevent almost every real homelab failure:

1. **Root or data disk above 85% full** — full disks corrupt databases and stop logs.
2. **Sustained CPU temperature or high load** — catches runaway transcodes or stuck jobs during Indian summers.
3. **Nightly Restic backup did not report success in 26 hours** — catches silent credential or network failures.
4. **Key service down for more than 2 minutes** — catches crashed processes or expired tunnels.

## 4. Lightweight error tracking with structured JSON logs

Self-hosting full error trackers like Sentry requires Kafka, ClickHouse, Postgres, Redis and several gigabytes of RAM — overkill for a single retired laptop.

Instead, emit one JSON object per log line from your own apps:

```json
{"ts":"2026-12-11T09:15:02Z","level":"error","service":"webhook-bot","msg":"db timeout","err":"ECONNREFUSED","reqId":"9f3a"}
```

Then either:

- **Ship the log files to Loki via Grafana Alloy**, and create one Grafana alert rule that fires to Telegram whenever `level="error"` count exceeds a threshold in 5 minutes; or
- **Run a tiny watcher script** (Python, Node.js or PowerShell on a 5-minute timer) that reads newly appended lines using a byte-offset cursor, filters `level === "error"`, batches up to 10 errors into one message, and posts to your Telegram bot or Mailrise email gateway.

Batching is essential: a crashing loop can write 5,000 errors a minute, and unbatched alerts will hit Telegram rate limits and flood your phone.

## 5. Heartbeat monitoring and public status pages (Uptime Kuma)

**Uptime Kuma** monitors HTTP endpoints, TCP ports, DNS records, SSL certificate expiry and cron push heartbeats, and can publish a clean read-only status page on a subdomain such as `status.yourdomain.com`.

- **Watch from the right vantage point.** An Uptime Kuma running *inside* your home laptop cannot alert you if your home broadband or electricity goes out! Pair it with a free external ping (for example a scheduled GitHub Actions check or a free external monitor) that checks whether your home server itself is reachable, while local Uptime Kuma monitors every internal service, local port and cron job.
- **Use Push monitors for cron jobs.** Give your nightly Restic backup script an Uptime Kuma Push URL to `curl` only when the backup exits `0`. If the job crashes or the laptop was off, Uptime Kuma alerts you automatically.
- **Route status pages cleanly in Caddy.** Reverse-proxy `status.yourdomain.com` to Uptime Kuma, and keep the admin dashboard `/dashboard` restricted to LAN/Tailscale or Authelia so only the public `/status/<slug>` page is open to visitors.

## India vs the world

Indian residential broadband has brief fibre cuts and power fluctuations, so status pages hosted *only* on a home laptop tend to go offline at the exact moment visitors check them. If you run a public status page for a real project, keep the public page on static edge hosting (like a GitHub Action updating a static page on Cloudflare Pages) and use Uptime Kuma on the home server for private monitoring and local LAN/Tailscale services.

## Related guides and tools

- [Turn an old laptop into a home server in India](old-laptop-home-server-india-guide.md)
- [Self-hosted PostgreSQL, R2 backups and server migration](self-host-postgres-r2-backups-migration.md)
- [Home server webhooks, GitOps auto-deploy, cron alerts and email routing](home-server-webhooks-gitops-cron-email.md)
- [A reliability budget for small backend teams](../apis-and-data-formats/backend-reliability-budget.md)

[Validate and inspect structured JSON log lines on your device](https://oriz.in/dev-tools/json/)<!-- tool: dev-tools json label -->

## What changed from the old posts

- Merged `windows-native-home-server` parts 11 (Authelia and Umami), 12 (Prometheus, Grafana and Loki), 21 (structured JSON error watcher) and 22 (Uptime Kuma status pages) into one OS-neutral observability and auth guide.
- Replaced deprecated **Promtail** (EOL 2 March 2026) with **Grafana Alloy**.
- Added the critical caveat about monitoring your home server from *outside* your home network so power or fibre cuts still trigger alerts.
