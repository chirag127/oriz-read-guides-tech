import { mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { request as httpRequest } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { createTelegramWebhook } from '../../scripts/tg-webhook';

function post(
  port: number,
  path: string,
  headers: Record<string, string>,
  body: string | Buffer,
): Promise<{ status: number; body: string }> {
  return new Promise((resolve, reject) => {
    const data = typeof body === 'string' ? Buffer.from(body, 'utf8') : body;
    const httpReq = httpRequest(
      {
        hostname: '127.0.0.1',
        port,
        path,
        method: 'POST',
        headers: { ...headers, 'content-length': String(data.length) },
      },
      (res) => {
        let out = '';
        res.setEncoding('utf8');
        res.on('data', (c: string) => (out += c));
        res.on('end', () => resolve({ status: res.statusCode ?? 0, body: out }));
        res.on('error', reject);
      },
    );
    httpReq.on('error', reject);
    httpReq.write(data);
    httpReq.end();
    httpReq.setTimeout(3000, () => httpReq.destroy(new Error('request timed out')));
  });
}

function queueCount(dir: string): number {
  try {
    return readdirSync(dir).filter((f) => f.endsWith('.json')).length;
  } catch {
    return 0;
  }
}

describe('fail-closed Telegram webhook', () => {
  it('refuses to start without a configured secret', () => {
    expect(() => createTelegramWebhook({ secret: '' } as never)).toThrow(/TG_WEBHOOK_SECRET/);
    expect(() => createTelegramWebhook({ secret: 'bad!' } as never)).toThrow(/TG_WEBHOOK_SECRET/);
  });

  it('rejects missing and mismatched secrets with 403, then queues only authenticated updates', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'tg-webhook-'));
    const { server } = createTelegramWebhook({ secret: 'tg-secret', queueDir: dir });
    await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
    const port = (server.address() as { port: number }).port;

    try {
      const missing = await post(port, '/tg-hook', {}, '{"update_id":1}');
      const mismatch = await post(
        port,
        '/tg-hook',
        {
          'x-telegram-bot-api-secret-token': 'wrong',
        },
        '{"update_id":2}',
      );
      const ok = await post(
        port,
        '/tg-hook',
        {
          'x-telegram-bot-api-secret-token': 'tg-secret',
        },
        '{"update_id":3}',
      );

      expect(missing.status).toBe(403);
      expect(mismatch.status).toBe(403);
      expect(ok.status).toBe(200);
      expect(queueCount(dir)).toBe(1);
      const files = readdirSync(dir).filter((f) => f.endsWith('.json'));
      expect(JSON.parse(readFileSync(join(dir, files[0]), 'utf8')).update_id).toBe(3);
    } finally {
      server.close();
      rmSync(dir, { recursive: true, force: true });
    }
  });

  it('rejects oversized bodies with 413 and does not queue', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'tg-webhook-'));
    const { server } = createTelegramWebhook({
      secret: 'tg-secret',
      queueDir: dir,
      maxBodyBytes: 10,
    });
    await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
    const port = (server.address() as { port: number }).port;

    try {
      const tooBig = await post(
        port,
        '/tg-hook',
        {
          'x-telegram-bot-api-secret-token': 'tg-secret',
        },
        Buffer.alloc(100, 'x'),
      );
      expect(tooBig.status).toBe(413);
      expect(queueCount(dir)).toBe(0);
    } finally {
      server.close();
      rmSync(dir, { recursive: true, force: true });
    }
  });

  it('queues deterministically offline: queued file survives, no network calls', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'tg-webhook-'));
    let queued = false;
    const { server } = createTelegramWebhook({
      secret: 'tg-secret',
      queueDir: dir,
      onUpdate: () => {
        queued = true;
      },
    });
    await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
    const port = (server.address() as { port: number }).port;

    try {
      const res = await post(
        port,
        '/tg-hook',
        {
          'x-telegram-bot-api-secret-token': 'tg-secret',
        },
        '{"update_id":9,"message":{"text":"hi"}}',
      );
      expect(res.status).toBe(200);
      expect(queued).toBe(true);
      expect(queueCount(dir)).toBe(1);
      const files = readdirSync(dir).filter((f) => f.endsWith('.json'));
      expect(JSON.parse(readFileSync(join(dir, files[0]), 'utf8')).update_id).toBe(9);
    } finally {
      server.close();
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
