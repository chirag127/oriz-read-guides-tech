import { spawn, type ChildProcessWithoutNullStreams } from 'node:child_process';
import { once } from 'node:events';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { request } from 'node:http';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const guide = resolve('content/developer-and-web/docker-and-homelab/home-server-webhooks-gitops-cron-email.md');
const source = readFileSync(guide, 'utf8').match(/```javascript\n([\s\S]*?)\n```/)?.[1];
if (!source) throw new Error('Telegram example not found');
// Use an ephemeral port for isolation; run the rest of the published example unchanged.
const executable = source.replace(
  '.listen(3100, "127.0.0.1");',
  '.listen(0, "127.0.0.1", function () { console.log(`ready:${this.address().port}`); });',
);
if (executable === source) throw new Error('Example listen statement not found');

function post(port: number, body: string, secret?: string): Promise<number | undefined> {
  const { promise, resolve: resolveStatus, reject } = Promise.withResolvers<number | undefined>();
  const req = request({
    hostname: '127.0.0.1', port, path: '/tg-hook', method: 'POST',
    headers: secret === undefined ? {} : { 'x-telegram-bot-api-secret-token': secret },
  }, (res) => {
    res.resume();
    res.on('end', () => resolveStatus(res.statusCode));
    res.on('error', reject);
  });
  req.on('error', reject);
  // Socket deadline bounds a stalled integration request; it does not delay successful requests.
  req.setTimeout(2000, () => req.destroy(new Error('Webhook request timed out')));
  req.end(body);
  return promise;
}

function fixture(): string {
  const dir = mkdtempSync(join(tmpdir(), 'telegram-example-'));
  mkdirSync(join(dir, 'telegram-data'));
  writeFileSync(join(dir, 'example.mjs'), executable);
  return dir;
}

function launch(dir: string, secret?: string): ChildProcessWithoutNullStreams {
  const env = { ...process.env };
  delete env.TG_WEBHOOK_SECRET;
  if (secret !== undefined) env.TG_WEBHOOK_SECRET = secret;
  return spawn(process.execPath, [join(dir, 'example.mjs')], { cwd: dir, env });
}

async function start(dir: string): Promise<{ child: ChildProcessWithoutNullStreams; port: number }> {
  const child = launch(dir, 'test_secret');
  const { promise, resolve: resolvePort, reject } = Promise.withResolvers<number>();
  let output = '';
  let errors = '';
  child.stderr.on('data', chunk => { errors += chunk.toString(); });
  child.once('error', reject);
  child.once('exit', code => reject(new Error(`Example exited (${code}): ${errors}`)));
  child.stdout.on('data', chunk => {
    output += chunk.toString();
    const match = output.match(/ready:(\d+)/);
    if (match) resolvePort(Number(match[1]));
  });
  return { child, port: await promise };
}

async function stop(child: ChildProcessWithoutNullStreams): Promise<void> {
  if (child.exitCode !== null || child.signalCode !== null) return;
  const exited = once(child, 'exit');
  child.kill();
  await exited;
}

// The article explicitly requires Linux directory fsync semantics.
describe.skipIf(process.platform !== 'linux')('published Telegram webhook example', () => {
  it('refuses to start without a valid configured secret', async () => {
    const dir = fixture();
    try {
      for (const secret of [undefined, '', 'bad secret']) {
        const child = launch(dir, secret);
        let errors = '';
        child.stderr.on('data', chunk => { errors += chunk.toString(); });
        const [code] = await once(child, 'exit');
        expect(code).not.toBe(0);
        expect(errors).toContain('TG_WEBHOOK_SECRET');
      }
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  it('rejects unauthorized, malformed, invalid and oversized requests without queuing them', async () => {
    const dir = fixture();
    let child: ChildProcessWithoutNullStreams | undefined;
    try {
      const running = await start(dir);
      child = running.child;
      const { port } = running;
      const valid = JSON.stringify({ update_id: 1, message: { text: 'hello' } });
      expect(await post(port, valid)).toBe(403);
      expect(await post(port, valid, 'wrong')).toBe(403);
      expect(await post(port, '{', 'test_secret')).toBe(400);
      for (const invalid of ['null', '[]', '{"update_id":1}', '{"update_id":-1,"message":{}}', '{"update_id":1.5,"message":{}}', '{"update_id":1,"unknown":{}}', '{"update_id":1,"message":{},"poll":{}}', '{"update_id":1,"message":[]}']) {
        expect(await post(port, invalid, 'test_secret')).toBe(400);
      }
      expect(await post(port, 'x'.repeat(1024 * 1024 + 1), 'test_secret')).toBe(413);
      expect(readFileSync(join(dir, 'telegram-data', 'updates.jsonl'), 'utf8')).toBe('');
      expect(await post(port, valid, 'test_secret')).toBe(200);
    } finally {
      if (child) await stop(child);
      rmSync(dir, { recursive: true, force: true });
    }
  });

  it('rejects new updates when the journal is full but acknowledges known IDs', async () => {
    const dir = fixture();
    let child: ChildProcessWithoutNullStreams | undefined;
    try {
      const records = Array.from({ length: 16 }, (_, update_id) => {
        const prefix = JSON.stringify({ update_id, message: { text: '' } });
        const record = JSON.stringify({ update_id, message: { text: 'x'.repeat(1024 * 1024 - 2 - Buffer.byteLength(prefix)) } });
        return `${record}\n`;
      });
      const queue = join(dir, 'telegram-data', 'updates.jsonl');
      writeFileSync(queue, records.join(''));
      const running = await start(dir);
      child = running.child;
      expect(await post(running.port, JSON.stringify({ update_id: 0, message: {} }), 'test_secret')).toBe(200);
      expect(await post(running.port, JSON.stringify({ update_id: 16, message: {} }), 'test_secret')).toBe(503);
      expect(readFileSync(queue, 'utf8')).toBe(records.join(''));
    } finally {
      if (child) await stop(child);
      rmSync(dir, { recursive: true, force: true });
    }
  });

  it('persists before acknowledgement and deduplicates concurrent and restarted deliveries', async () => {
    const dir = fixture();
    let child: ChildProcessWithoutNullStreams | undefined;
    try {
      let running = await start(dir);
      child = running.child;
      const body = JSON.stringify({ update_id: 42, message: { text: 'hello' } });
      expect(await Promise.all(Array.from({ length: 4 }, () => post(running.port, body, 'test_secret')))).toEqual([200, 200, 200, 200]);
      const queue = join(dir, 'telegram-data', 'updates.jsonl');
      expect(readFileSync(queue, 'utf8')).toBe(`${body}\n`);
      await stop(child);
      child = undefined;
      // Simulate an unacknowledged partial append after a crash.
      writeFileSync(queue, `${body}\n{"update_id":`, 'utf8');
      running = await start(dir);
      child = running.child;
      expect(await post(running.port, body, 'test_secret')).toBe(200);
      const next = JSON.stringify({ update_id: 43, message: { text: 'next' } });
      expect(await post(running.port, next, 'test_secret')).toBe(200);
      expect(readFileSync(queue, 'utf8')).toBe(`${body}\n${next}\n`);
    } finally {
      if (child) await stop(child);
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
