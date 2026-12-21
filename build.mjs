// Generates the site from src/ into the repo root, which is what Cloudflare serves
// (wrangler.jsonc: assets directory "./"). The generated files are committed, so a
// push deploys without a build step on Cloudflare. Run: npm run build
// Never hand-edit the generated files: index.html, ar/, projects/, 404.html,
// styles.css, site.js, sitemap.xml. Edit src/ and build again.
import { mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as content from './src/content.mjs';
import { createHash } from 'node:crypto';
import { homePage, studyPage, notFoundPage, paths, HEAD_LINE } from './src/render.mjs';

const root = dirname(fileURLToPath(import.meta.url));

// { en, ar } -> the string for one language, all the way down
function pick(v, lang) {
  if (Array.isArray(v)) return v.map((x) => pick(x, lang));
  if (v && typeof v === 'object') {
    const keys = Object.keys(v);
    if (keys.length === 2 && 'en' in v && 'ar' in v) return v[lang];
    return Object.fromEntries(keys.map((k) => [k, pick(v[k], lang)]));
  }
  return v;
}

function write(rel, text) {
  const file = join(root, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, text);
}

for (const dir of ['ar', 'projects']) rmSync(join(root, dir), { recursive: true, force: true });

const urls = [];
for (const lang of ['en', 'ar']) {
  const ctx = { lang, c: pick({ ...content }, lang) };
  write(`${paths.home(lang)}index.html`, homePage(ctx));
  urls.push({ path: paths.home(lang), other: paths.home(lang === 'ar' ? 'en' : 'ar'), lang, priority: lang === 'en' ? '1.0' : '0.9' });
  for (const p of ctx.c.projects.list.filter((x) => x.slug)) {
    write(`${paths.study(lang, p.slug)}index.html`, studyPage(ctx, p));
    urls.push({ path: paths.study(lang, p.slug), other: paths.study(lang === 'ar' ? 'en' : 'ar', p.slug), lang, priority: '0.7' });
  }
  write(paths.notFound(lang).slice(1), notFoundPage(ctx));
}

const origin = content.site.origin;
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.map((u) => `  <url>
    <loc>${origin}${u.path}</loc>
    <xhtml:link rel="alternate" hreflang="${u.lang}" href="${origin}${u.path}"/>
    <xhtml:link rel="alternate" hreflang="${u.lang === 'ar' ? 'en' : 'ar'}" href="${origin}${u.other}"/>
    <lastmod>${content.site.updated}</lastmod>
    <priority>${u.priority}</priority>
  </url>`).join('\n')}
</urlset>
`);

write('styles.css', readFileSync(join(root, 'src/fonts.css'), 'utf8') + readFileSync(join(root, 'src/styles.css'), 'utf8'));
write('site.js', readFileSync(join(root, 'src/site.js'), 'utf8'));

// The inline line in each page's <head> must be allowed by its hash in _headers.
const hash = `'sha256-${createHash('sha256').update(HEAD_LINE).digest('base64')}'`;
if (!readFileSync(join(root, '_headers'), 'utf8').includes(hash)) {
  console.error(`_headers does not allow the head line. Its script-src needs ${hash}`);
  process.exit(1);
}

console.log(`Built ${urls.length} pages + two 404 pages, sitemap.xml, styles.css, site.js`);
