// Renders the share images (og-banner.png, og-banner-ar.png) and the favicon set from their sources.
// Needs the preview server running: npm run serve, then node scripts/make-images.mjs
import { chromium } from '@playwright/test';
import { readFileSync, writeFileSync } from 'node:fs';

const base = process.env.BASE || 'http://localhost:4173';
const b = await chromium.launch();

// one share image per language, with the words taken from the copy file
const { site, hero, og: ogCopy } = await import('../src/content.mjs');
for (const lang of ['en', 'ar']) {
  const og = await b.newPage({ viewport: { width: 1200, height: 630 } });
  await og.route('**/og-banner-src', (r) => r.fulfill({ contentType: 'text/html', body: readFileSync('src/og-banner.html', 'utf8') }));
  await og.goto(`${base}/og-banner-src`);
  await og.evaluate(([l, t]) => {
    document.documentElement.lang = l; document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
    for (const [id, html] of Object.entries(t)) document.getElementById(id).innerHTML = html;
  }, [lang, { eyebrow: hero.eyebrow[lang], name: site.name[lang], lead: ogCopy.lead[lang], foot: ogCopy.foot[lang] }]);
  await og.evaluate(() => document.fonts.ready);
  await og.waitForTimeout(300);
  await og.locator('.banner').screenshot({ path: lang === 'ar' ? 'og-banner-ar.png' : 'og-banner.png' });
  await og.close();
}

const svg = readFileSync('favicon.svg', 'utf8');
for (const [file, size] of [['assets/icon-512.png', 512], ['assets/icon-192.png', 192], ['apple-touch-icon.png', 180], ['assets/favicon-32.png', 32]]) {
  const p = await b.newPage({ viewport: { width: size, height: size } });
  await p.setContent(`<style>*{margin:0}svg{display:block;width:${size}px;height:${size}px}</style>${svg}`);
  await p.screenshot({ path: file, omitBackground: true });
  await p.close();
}
await b.close();

// favicon.ico: one 32px PNG inside an ICO container
const png = readFileSync('assets/favicon-32.png');
const h = Buffer.alloc(22);
h.writeUInt16LE(0, 0); h.writeUInt16LE(1, 2); h.writeUInt16LE(1, 4);
h.writeUInt8(32, 6); h.writeUInt8(32, 7); h.writeUInt8(0, 8); h.writeUInt8(0, 9);
h.writeUInt16LE(1, 10); h.writeUInt16LE(32, 12); h.writeUInt32LE(png.length, 14); h.writeUInt32LE(22, 18);
writeFileSync('favicon.ico', Buffer.concat([h, png]));
console.log('og-banner.png, og-banner-ar.png, favicon.ico, apple-touch-icon.png, assets/icon-*.png written');
