// Writes review/arabic-copy.html: every English string next to its Arabic one, for
// proofreading. The folder is not committed and not deployed. Run: npm run copy:ar
import { mkdirSync, writeFileSync } from 'node:fs';
import * as content from '../src/content.mjs';

const rows = [];
(function walk(v, path) {
  if (Array.isArray(v)) return v.forEach((x, i) => walk(x, `${path}[${i + 1}]`));
  if (v && typeof v === 'object') {
    const k = Object.keys(v);
    if (k.length === 2 && 'en' in v && 'ar' in v) { if (v.en !== v.ar) rows.push([path, v.en, v.ar]); return; }
    for (const key of k) walk(v[key], path ? `${path}.${key}` : key);
  }
})({ ...content }, '');

const esc = (s) => s.replace(/&(?!\w+;)/g, '&amp;').replace(/</g, '&lt;');
mkdirSync('review', { recursive: true });
writeFileSync('review/arabic-copy.html', `<!DOCTYPE html><html lang="en"><meta charset="utf-8"><title>Arabic copy for review</title>
<style>body{font:15px/1.6 system-ui,sans-serif;margin:2rem;color:#111}table{border-collapse:collapse;width:100%}td,th{border:1px solid #ccc;padding:.5rem .7rem;vertical-align:top;text-align:start}th{background:#f3f3f3}td:first-child{font:12px ui-monospace,monospace;color:#666;width:16%}td{width:42%}td[dir=rtl]{font-size:16px}</style>
<h1>Arabic copy for review (${rows.length} strings)</h1><p>Source: src/content.mjs. Tags such as &lt;strong&gt; are shown as written.</p>
<table><tr><th>Where</th><th>English</th><th>Arabic</th></tr>
${rows.map(([p, en, ar]) => `<tr><td>${p}</td><td>${esc(en)}</td><td dir="rtl" lang="ar">${esc(ar)}</td></tr>`).join('\n')}
</table></html>`);
console.log(`review/arabic-copy.html written (${rows.length} strings)`);
