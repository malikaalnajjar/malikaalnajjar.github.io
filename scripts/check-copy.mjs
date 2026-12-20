// Fails if retired wording is back in the copy: NFC, IELTS, "85+" or an em dash.
// Checks the copy source and every generated page. Run: npm run check:copy
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const banned = [/\bNFC\b/i, /\bIELTS\b/i, /85\+/, /\u2014/];
const files = ['src/content.mjs', 'src/render.mjs', 'src/og-banner.html', 'site.webmanifest'];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    if (name.startsWith('.') || ['node_modules', 'src', 'scripts', 'tests', 'review', 'test-results', 'playwright-report'].includes(name)) continue;
    const file = join(dir, name);
    if (statSync(file).isDirectory()) walk(file);
    else if (name.endsWith('.html')) files.push(file.slice(root.length + 1));
  }
})(root);

let bad = 0;
for (const rel of files) {
  readFileSync(join(root, rel), 'utf8').split('\n').forEach((line, i) => {
    for (const re of banned) {
      const m = line.match(re);
      if (m) { bad++; console.error(`${rel}:${i + 1}: "${m[0]}" in: ${line.trim().slice(0, 120)}`); }
    }
  });
}
if (bad) process.exit(1);
console.log(`Copy check passed: no NFC, IELTS, 85+ or em dash in ${files.length} files.`);
