// No trackers and no consent banner in the build output (owner 2026-12-20: Cloudflare Web Analytics only,
// added at deploy time by oriz-site's scripts/deploy.mjs; no GA4, Clarity, PostHog or cookie banner).
// Usage: node scripts/check-trackers.ts [outDir]   (default: out)
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';

export const FORBIDDEN: readonly { readonly name: string; readonly re: RegExp }[] = [
  { name: 'googletagmanager', re: /googletagmanager/i },
  { name: 'gtag(', re: /gtag\(/ },
  { name: 'google-analytics', re: /google-analytics\.com/i },
  { name: 'clarity.ms', re: /clarity\.ms/i },
  { name: 'posthog', re: /posthog/i },
  { name: 'data-consent', re: /data-consent/i },
];

export function findTrackers(text: string): string[] {
  return FORBIDDEN.filter((f) => f.re.test(text)).map((f) => f.name);
}

function walk(dir: string, files: string[] = []): string[] {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else if (/\.(html|js|mjs|txt)$/.test(entry.name)) files.push(full);
  }
  return files;
}

if (import.meta.main) {
  const out = resolve(process.cwd(), process.argv[2] ?? 'out');
  if (!existsSync(out)) {
    console.error(`Missing ${out}. Run the build first.`);
    process.exit(1);
  }
  const files = walk(out);
  const hits = files
    .map((f) => ({ file: relative(out, f), found: findTrackers(readFileSync(f, 'utf8')) }))
    .filter((h) => h.found.length > 0);
  if (hits.length > 0) {
    for (const h of hits.slice(0, 10)) console.error(`  ${h.file}: ${h.found.join(', ')}`);
    console.error(
      `Trackers FAILED: ${hits.length} of ${files.length} files in ${out} have tracker or banner code.`,
    );
    process.exit(1);
  }
  console.log(`Trackers OK: 0 of ${files.length} files in ${out} have tracker or banner code.`);
}
