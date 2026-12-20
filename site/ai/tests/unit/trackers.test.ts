import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

// Owner 2026-12-20: Cloudflare Web Analytics only, injected at deploy time by oriz-site.
// No GA4, Clarity, PostHog or consent banner in this hub.
const FORBIDDEN = [
  /googletagmanager/i,
  /gtag\(/,
  /google-analytics\.com/i,
  /clarity\.ms/i,
  /posthog/i,
  /data-consent/i,
];
const dist = join(process.cwd(), 'dist');

function listFiles(dir: string, files: string[] = []): string[] {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) listFiles(full, files);
    else if (/\.(html|js|mjs)$/.test(entry.name)) files.push(full);
  }
  return files;
}

describe('no trackers and no consent banner', () => {
  it.runIf(existsSync(dist))('build output has no tracker or banner code', { timeout: 30_000 }, () => {
    const hits = listFiles(dist).filter((f) => {
      const text = readFileSync(f, 'utf8');
      return FORBIDDEN.some((re) => re.test(text));
    });
    expect(hits).toEqual([]);
  });
});
