// Local preview server for out/ mounted at /blog/tech, matching wrangler.jsonc assets.base_path,
// html_handling "auto-trailing-slash" and not_found_handling "404-page".
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer, type ServerResponse } from 'node:http';
import type { AddressInfo } from 'node:net';
import { extname, isAbsolute, join, normalize, relative, resolve, sep } from 'node:path';

const BASE = '/blog/tech';
const root = resolve(process.cwd(), process.argv[2] ?? 'out');
const requestedPort = Number(process.env.PORT ?? 4335);

const TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.pf_fragment': 'application/octet-stream',
  '.pf_index': 'application/octet-stream',
  '.pf_meta': 'application/octet-stream',
  '.pagefind': 'application/octet-stream',
};

function isFile(path: string): boolean {
  return existsSync(path) && statSync(path).isFile();
}

function send(res: ServerResponse, path: string, status = 200): void {
  res.writeHead(status, { 'content-type': TYPES[extname(path)] ?? 'application/octet-stream' });
  createReadStream(path).pipe(res);
}

if (!existsSync(root)) {
  console.error(`Missing ${root}. Run pnpm build first.`);
  process.exit(1);
}

const server = createServer((req, res) => {
  let url: URL;
  let raw: string;
  try {
    url = new URL(req.url ?? '/', 'http://localhost');
    raw = decodeURIComponent(url.pathname);
  } catch {
    res.writeHead(400).end('Bad path');
    return;
  }
  if (raw === '/' || raw === BASE) {
    res.writeHead(307, { location: `${BASE}/${url.search}` }).end();
    return;
  }
  if (!raw.startsWith(`${BASE}/`)) {
    send(res, join(root, '404.html'), 404);
    return;
  }
  const rel = raw.slice(BASE.length);
  const target = normalize(join(root, rel));
  const fromRoot = relative(root, target);
  if (fromRoot === '..' || fromRoot.startsWith(`..${sep}`) || isAbsolute(fromRoot)) {
    res.writeHead(400).end('Bad path');
    return;
  }
  if (rel.endsWith('/') && isFile(join(target, 'index.html'))) {
    send(res, join(target, 'index.html'));
    return;
  }
  if (isFile(target)) {
    send(res, target);
    return;
  }
  if (!rel.endsWith('/') && isFile(join(target, 'index.html'))) {
    res.writeHead(307, { location: `${raw}/${url.search}` }).end();
    return;
  }
  if (isFile(`${target}.html`)) {
    send(res, `${target}.html`);
    return;
  }
  send(res, join(root, '404.html'), 404);
});

server.listen(requestedPort, '127.0.0.1', () => {
  const addr = server.address() as AddressInfo | null;
  const actualPort = addr?.port ?? requestedPort;
  console.log(`Serving ${root} at http://127.0.0.1:${actualPort}${BASE}/`);
});
