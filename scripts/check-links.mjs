// Link checker. Reads every generated page and fails (exit 1) on a broken link.
//   node scripts/check-links.mjs            internal + external links
//   node scripts/check-links.mjs --internal internal only (no network)
// Internal: the file must exist and a #fragment must be an id on the target page.
// External: must answer below 400. A few hosts refuse automated requests whatever the
// link; they are listed in BLOCKS_BOTS and reported, not failed.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const internalOnly = process.argv.includes('--internal');
const BLOCKS_BOTS = ['linkedin.com', 'www.datacamp.com'];
const SKIP_DIRS = new Set(['node_modules', 'src', 'scripts', 'tests', 'review', 'test-results', 'playwright-report']);

function pages(dir = root, out = []) {
  for (const name of readdirSync(dir)) {
    if (name.startsWith('.') || SKIP_DIRS.has(name)) continue;
    const file = join(dir, name);
    if (statSync(file).isDirectory()) pages(file, out);
    else if (name.endsWith('.html')) out.push(file);
  }
  return out;
}
const urlPath = (file) => '/' + file.slice(root.length + 1).replace(/index\.html$/, '');
function resolveFile(path) {
  let file = join(root, decodeURIComponent(path));
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
  return existsSync(file) ? file : null;
}
const idsOf = (html) => new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));

const errors = [];
const external = new Map(); // url -> pages using it
let internalCount = 0;

for (const file of pages()) {
  const html = readFileSync(file, 'utf8');
  const from = urlPath(file);
  const refs = [...html.matchAll(/\s(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
  for (const set of html.matchAll(/\s(?:srcset|imagesrcset)="([^"]+)"/g)) refs.push(...set[1].split(',').map((x) => x.trim().split(/\s+/)[0]));
  for (const ref of refs) {
    if (/^(mailto:|tel:|data:)/.test(ref)) continue;
    if (/^https?:\/\//.test(ref)) {
      if (ref.startsWith('https://malikalnajjar.com')) {
        const u = new URL(ref);
        if (!resolveFile(u.pathname)) errors.push(`${from}: ${ref} is not a page of this site`);
        continue;
      }
      if (!external.has(ref)) external.set(ref, []);
      external.get(ref).push(from);
      continue;
    }
    internalCount++;
    const u = new URL(ref, 'https://x' + from);
    const target = resolveFile(u.pathname);
    if (!target) { errors.push(`${from}: ${ref} does not exist`); continue; }
    if (u.hash && target.endsWith('.html') && !idsOf(readFileSync(target, 'utf8')).has(decodeURIComponent(u.hash.slice(1)))) {
      errors.push(`${from}: ${ref} has no element with id "${u.hash.slice(1)}"`);
    }
  }
}
console.log(`internal: ${internalCount} links checked`);

if (!internalOnly) {
  const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36';
  const probe = async (url) => {
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const r = await fetch(url, { headers: { 'user-agent': UA, accept: 'text/html,*/*' }, redirect: 'follow', signal: AbortSignal.timeout(20000) });
        if (r.status < 400) return r.status;
        if (attempt === 2) return r.status;
      } catch (e) {
        if (attempt === 2) return String(e.cause?.code || e.name);
      }
      await new Promise((ok) => setTimeout(ok, 1500));
    }
  };
  const results = await Promise.all([...external.keys()].map(async (url) => [url, await probe(url)]));
  for (const [url, status] of results) {
    const host = new URL(url).host;
    if (typeof status === 'number' && status < 400) console.log(`  ok ${status}  ${url}`);
    else if (BLOCKS_BOTS.includes(host)) console.log(`  not verified (${status}, ${host} refuses automated requests)  ${url}`);
    else errors.push(`${external.get(url)[0]}: ${url} answered ${status}`);
  }
  console.log(`external: ${results.length} links checked`);
}

if (errors.length) { console.error('\nBroken links:\n' + errors.map((e) => '  ' + e).join('\n')); process.exit(1); }
console.log('No broken links.');
