import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { get } from 'node:http';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

type Reply = { status: number | undefined; body: string; location: string | undefined };

function request(port: number, path: string): Promise<Reply> {
  return new Promise((resolveReply, reject) => {
    const req = get({ hostname: '127.0.0.1', port, path }, (res) => {
      let body = '';
      res.setEncoding('utf8');
      res.on('data', (chunk: string) => {
        body += chunk;
      });
      res.on('end', () => resolveReply({ status: res.statusCode, body, location: res.headers.location }));
      res.on('error', reject);
    });
    req.on('error', reject);
    // Real socket deadline only; completion is driven by the response, never a fixed wait.
    req.setTimeout(2000, () => req.destroy(new Error('Preview request timed out')));
  });
}

async function withPreview(check: (port: number) => Promise<void>): Promise<void> {
  const fixture = mkdtempSync(join(tmpdir(), 'tech-preview-'));
  const root = join(fixture, 'out');
  mkdirSync(join(root, 'guide'), { recursive: true });
  mkdirSync(join(fixture, 'out-sibling'));
  writeFileSync(join(root, 'index.html'), '<h1>Synthetic home</h1>');
  writeFileSync(join(root, '404.html'), '<h1>Synthetic not found</h1>');
  writeFileSync(join(root, 'guide', 'index.html'), '<h1>Synthetic guide</h1>');
  writeFileSync(join(root, 'flat.html'), '<h1>Synthetic flat page</h1>');
  writeFileSync(join(root, 'space name.txt'), 'Synthetic asset');
  writeFileSync(join(fixture, 'out-sibling', 'outside.txt'), 'Outside export');
  const child = spawn(process.execPath, [resolve('scripts/serve-out.ts'), root], {
    env: { ...process.env, PORT: '0' },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  const exited = once(child, 'exit');
  let errors = '';
  child.stderr.on('data', (chunk) => {
    errors += chunk.toString();
  });
  try {
    const port = await new Promise<number>((resolvePort, reject) => {
      let output = '';
      child.once('error', reject);
      child.once('exit', (code) => reject(new Error(`Preview exited (${code}): ${errors}`)));
      child.stdout.on('data', (chunk) => {
        output += chunk.toString();
        const match = output.match(/http:\/\/127\.0\.0\.1:(\d+)\/blog\/tech\//);
        if (match) resolvePort(Number(match[1]));
      });
    });
    await check(port);
  } finally {
    if (child.exitCode === null && child.signalCode === null) child.kill();
    await exited;
    rmSync(fixture, { recursive: true, force: true });
  }
}

describe('static preview request boundaries', () => {
  it('returns 400 for malformed escapes and remains available for the next request', async () => {
    await withPreview(async (port) => {
      for (const path of ['/blog/tech/%', '/blog/tech/%E0%A4%A']) {
        expect((await request(port, path)).status).toBe(400);
        expect(await request(port, '/blog/tech/')).toMatchObject({
          status: 200,
          body: '<h1>Synthetic home</h1>',
        });
      }
    });
  });

  it('returns 400 for an invalid URL and continues serving requests', async () => {
    await withPreview(async (port) => {
      expect((await request(port, 'http://[invalid')).status).toBe(400);
      expect((await request(port, '/blog/tech/')).status).toBe(200);
    });
  });

  it('rejects traversal into a sibling whose name starts with the export root', async () => {
    await withPreview(async (port) => {
      const response = await request(port, '/blog/tech/..%2fout-sibling/outside.txt');
      expect(response.status).toBe(400);
      expect(response.body).not.toContain('Outside export');
      expect((await request(port, '/blog/tech/')).status).toBe(200);
    });
  });

  it('preserves in-root files, redirects, flat pages and the custom not-found page', async () => {
    await withPreview(async (port) => {
      expect(await request(port, '/?q=one')).toMatchObject({ status: 307, location: '/blog/tech/?q=one' });
      expect(await request(port, '/blog/tech/guide?q=two')).toMatchObject({
        status: 307,
        location: '/blog/tech/guide/?q=two',
      });
      expect(await request(port, '/blog/tech/guide/')).toMatchObject({
        status: 200,
        body: '<h1>Synthetic guide</h1>',
      });
      expect(await request(port, '/blog/tech/flat')).toMatchObject({
        status: 200,
        body: '<h1>Synthetic flat page</h1>',
      });
      expect(await request(port, '/blog/tech/space%20name.txt')).toMatchObject({
        status: 200,
        body: 'Synthetic asset',
      });
      for (const path of ['/blog/tech/missing', '/elsewhere']) {
        expect(await request(port, path)).toMatchObject({
          status: 404,
          body: '<h1>Synthetic not found</h1>',
        });
      }
    });
  });
});
