# malikalnajjar.com

Personal portfolio of Malik AlNajjar. A static site in English (`/`) and Arabic (`/ar/`), with four case study pages under `/projects/`.

## How it is built

The pages are generated from `src/` into the repo root, and the generated files are committed. Cloudflare serves the repo root on every push to `main` (see `wrangler.jsonc`), so there is no build step on Cloudflare.

Never hand-edit the generated files: `index.html`, `ar/`, `projects/`, `404.html` (and `ar/404.html`), `styles.css`, `site.js`, `sitemap.xml`.

| To change | Edit |
|---|---|
| Any text, English or Arabic | `src/content.mjs` |
| Page structure | `src/render.mjs` |
| Styles | `src/styles.css` |
| Behaviour (theme, menu, form) | `src/site.js` |
| Share images (one per language) | `src/og-banner.html` and `og` in `src/content.mjs`, then `npm run serve` and `node scripts/make-images.mjs` |

Then:

```
npm run build        # regenerate the pages
npm run serve        # preview at http://localhost:4173
npm test             # Playwright and axe accessibility tests
npm run check:links  # fails on a broken link
npm run check:copy   # fails if NFC, IELTS, 85+ or an em dash is back
npm run copy:ar      # review/arabic-copy.html: English next to Arabic
```

CI (`.github/workflows/ci.yml`) runs all of these on every push and fails if the committed pages do not match `src/`.

## Rules for the copy

- No em dashes. Use commas, colons or full stops.
- Only facts Malik has supplied. No invented numbers, dates or titles.
- A new folder of pages needs a Content-Security-Policy line in `_headers`.
