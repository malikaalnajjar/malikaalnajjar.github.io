// Small static server for local preview and the tests: serves the repo root the way
// Cloudflare does (folder -> index.html, unknown path -> 404.html). Run: npm run serve
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { dirname, extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const port = Number(process.env.PORT || 4173);
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.pdf': 'application/pdf', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.woff2': 'font/woff2' };
// not deployed (see .assetsignore), so not served here either
const hidden = /^\/(src|scripts|tests|node_modules|review|test-results|playwright-report|\.[^/]+)(\/|$)|^\/(package(-lock)?\.json|build\.mjs|playwright\.config\.mjs|wrangler\.jsonc|README\.md|og-banner\.html)$/;

createServer(async (req, res) => {
  let path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const send = async (file, code = 200) => {
    const body = await readFile(file);
    res.writeHead(code, { 'content-type': types[extname(file)] || 'application/octet-stream', 'cache-control': 'no-store' });
    res.end(body);
  };
  try {
    if (hidden.test(path) || normalize(path).includes('..')) throw new Error('hidden');
    let file = join(root, path);
    const s = await stat(file);
    if (s.isDirectory()) {
      if (!path.endsWith('/')) { res.writeHead(308, { location: path + '/' }); return res.end(); }
      file = join(file, 'index.html');
    }
    await send(file);
  } catch {
    // the nearest 404.html, as Cloudflare's "404-page" handling does
    await send(join(root, path.startsWith('/ar/') ? 'ar/404.html' : '404.html'), 404);
  }
}).listen(port, () => console.log(`http://localhost:${port}`));
