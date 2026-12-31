// Fail-closed Telegram webhook listener.
//
// Rules enforced here (and documented in
// content/developer-and-web/docker-and-homelab/home-server-webhooks-gitops-cron-email.md):
//
// 1. Require a configured secret. The listener refuses to start unless TG_WEBHOOK_SECRET
//    is set (1-256 chars: A-Za-z0-9_-).
// 2. Bound request body. Bodies above maxBodyBytes are rejected with HTTP 413.
// 3. Fail-closed: an authenticated update is durably queued (and, when provided, handed to
//    onUpdate) before any HTTP 200 is sent. Missing or mismatched secrets get HTTP 403.
//
// No network calls are made by this module, so it can be tested fully offline.

import crypto from 'node:crypto';
import { createWriteStream, mkdirSync } from 'node:fs';
import http from 'node:http';
import { join } from 'node:path';

export interface TelegramWebhookOptions {
  /** Configured Telegram webhook secret_token (1-256 chars). Required. */
  secret: string;
  /** Max request body bytes. Default 1 MB. */
  maxBodyBytes?: number;
  /** Directory for durably queued updates. Defaults to ./queue. */
  queueDir?: string;
  /** Optional handler run after an update is durably queued, before replying 200. */
  onUpdate?: (update: unknown) => Promise<void> | void;
}

export interface TelegramWebhookResult {
  server: http.Server;
  queueDir: string;
}

export function createTelegramWebhook(options: TelegramWebhookOptions): TelegramWebhookResult {
  const { secret, maxBodyBytes = 1_000_000, queueDir = join(process.cwd(), 'queue'), onUpdate } = options;

  // Fail-closed: refuse to start if the secret is not configured.
  if (!secret || secret.length < 1 || secret.length > 256) {
    throw new Error('TG_WEBHOOK_SECRET must be set (1-256 chars: A-Za-z0-9_-)');
  }
  if (!/^[A-Za-z0-9_-]+$/.test(secret)) {
    throw new Error('TG_WEBHOOK_SECRET must contain only A-Za-z0-9_-');
  }

  const secretBuf = Buffer.from(secret, 'utf8');
  mkdirSync(queueDir, { recursive: true });

  function validSecret(headerVal: string | undefined): boolean {
    if (typeof headerVal !== 'string') return false;
    const got = Buffer.from(headerVal, 'utf8');
    return got.length === secretBuf.length && crypto.timingSafeEqual(got, secretBuf);
  }

  /** Durably queue one authenticated update to disk. Resolves once flushed. */
  function durableQueue(update: unknown): Promise<void> {
    const id = `${Date.now()}-${crypto.randomBytes(4).toString('hex')}.json`;
    return new Promise((resolve, reject) => {
      const stream = createWriteStream(join(queueDir, id));
      stream.on('error', reject);
      stream.on('finish', resolve);
      stream.write(JSON.stringify(update));
      stream.end();
    });
  }

  const server = http.createServer((req, res) => {
    if (req.method !== 'POST' || req.url !== '/tg-hook') {
      res.writeHead(404).end();
      return;
    }
    if (!validSecret(req.headers['x-telegram-bot-api-secret-token'])) {
      res.writeHead(403).end();
      return;
    }

    const chunks: Buffer[] = [];
    let size = 0;
    req.on('data', (chunk: Buffer) => {
      chunks.push(chunk);
      size += chunk.length;
      if (size > maxBodyBytes) {
        res.writeHead(413).end();
        req.destroy();
      }
    });
    req.on('end', async () => {
      if (res.writableEnded) return;
      let update: unknown;
      try {
        update = JSON.parse(Buffer.concat(chunks).toString('utf8'));
      } catch {
        res.writeHead(400).end();
        return;
      }
      // Fail-closed: durably queue (and run onUpdate) before replying success.
      try {
        await durableQueue(update);
        if (onUpdate) await onUpdate(update);
        res.writeHead(200).end('ok');
      } catch {
        res.writeHead(500).end();
      }
    });
    req.on('error', () => {
      if (!res.writableEnded) res.writeHead(500).end();
    });
  });

  return { server, queueDir };
}
