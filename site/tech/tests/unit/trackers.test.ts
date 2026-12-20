import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { findTrackers } from '../../scripts/check-trackers.ts';

// Owner 2026-12-20: Cloudflare Web Analytics only, injected at deploy time by oriz-site.
// No GA4, Clarity, PostHog or consent banner in this hub.
const root = process.cwd();

function listFiles(dir: string, files: string[] = []): string[] {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) listFiles(full, files);
    else if (/\.(html|js|mjs|txt|tsx?)$/.test(entry.name)) files.push(full);
  }
  return files;
}

describe('no trackers and no consent banner', () => {
  it('flags tracker and banner markup', () => {
    expect(findTrackers('<script src="https://www.googletagmanager.com/gtag/js"></script>')).toContain(
      'googletagmanager',
    );
    expect(findTrackers('gtag("config","G-1")')).toContain('gtag(');
    expect(findTrackers('<button data-consent-accept="">Accept</button>')).toContain('data-consent');
    expect(findTrackers('<p>Plain page</p>')).toEqual([]);
  });

  it('does not depend on @chirag127/consent', () => {
    const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')) as {
      dependencies?: Record<string, string>;
    };
    expect(pkg.dependencies?.['@chirag127/consent']).toBeUndefined();
    expect(existsSync(join(root, 'vendor/chirag127-consent-0.2.0.tgz'))).toBe(false);
  });

  it('source has no tracker, GA4 or banner code', () => {
    const files = ['app', 'components', 'lib'].flatMap((d) => listFiles(join(root, d)));
    const hits = files.filter((f) => {
      const text = readFileSync(f, 'utf8');
      return findTrackers(text).length > 0 || /@chirag127\/consent|ConsentBanner|GA4_ID/.test(text);
    });
    expect(hits).toEqual([]);
  });

  it.runIf(existsSync(join(root, 'out')))(
    'build output has no tracker or banner code',
    { timeout: 30_000 },
    () => {
      const hits = listFiles(join(root, 'out')).filter(
        (f) => findTrackers(readFileSync(f, 'utf8')).length > 0,
      );
      expect(hits).toEqual([]);
    },
  );
});
