import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const SECTIONS = ['hero', 'about', 'experience', 'projects', 'skills', 'certifications', 'leadership', 'awards', 'contact'];
const STUDIES = ['micromobility', 'auj', 'sadeed', 'tayseer'];
const PAGES = ['/', '/ar/', ...STUDIES.flatMap((s) => [`/projects/${s}/`, `/ar/projects/${s}/`])];

// the scroll-in animation hides cards until they are on screen: show them all at once
const reveal = (page) => page.evaluate(() => document.querySelectorAll('.fi').forEach((el) => el.classList.add('show')));

test.describe('home page', () => {
  for (const [lang, path] of [['en', '/'], ['ar', '/ar/']]) {
    test(`every section renders (${lang})`, async ({ page }) => {
      await page.goto(path);
      await reveal(page);
      for (const id of SECTIONS) {
        const sec = page.locator(`main > section#${id}`);
        await expect(sec, id).toHaveCount(1);
        await sec.scrollIntoViewIfNeeded();
        await expect(sec.locator('h1, h2').first(), `${id} heading`).toBeVisible();
      }
      await expect(page.locator('#experience .exp-card')).toHaveCount(2);
      await expect(page.locator('#leadership .exp-card')).toHaveCount(3);
      await expect(page.locator('#projects .proj-card')).toHaveCount(6);
      await expect(page.locator('#certifications .cert-card')).toHaveCount(12);
      await expect(page.locator('#awards .aw-card')).toHaveCount(3);
    });
  }

  test('experience holds the two jobs, leadership holds the volunteering', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#experience .exp-org')).toContainText(['MicroMobility', 'Sela']);
    await expect(page.locator('#experience .exp-title')).toHaveText(['Software Engineer', 'IT Co-op Trainee']);
    await expect(page.locator('#experience .exp-card').first().locator('li')).toHaveCount(7);
    await expect(page.locator('#experience .exp-card').nth(1).locator('li')).toHaveCount(4);
    await expect(page.locator('#leadership .exp-org')).toContainText(['AFC', 'Google Developer Groups', 'ACM']);
    await expect(page.locator('#leadership .vol-name')).toHaveText(['Falling Walls Foundation', 'APCG 2026']);
    await expect(page.locator('#experience')).not.toContainText('AFC');
  });

  test('nav links scroll to the right section', async ({ page, isMobile }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    for (const id of SECTIONS.slice(1)) {
      if (isMobile) await page.locator('#hbg').click();
      await page.locator(`#navLinks a[data-sec="${id}"]`).click();
      await expect.poll(async () => Math.abs(await page.locator(`#${id}`).evaluate((el) => el.getBoundingClientRect().top)), { message: `#${id} at the top` }).toBeLessThan(140);
      await expect(page).toHaveURL(new RegExp(`#${id}$`));
    }
  });

  test('CV buttons in the header and hero return the PDF', async ({ page, request }) => {
    await page.goto('/');
    for (const sel of ['#navCv', '#heroCv']) {
      const link = page.locator(sel);
      await expect(link).toBeVisible();
      await expect(link).toHaveAttribute('href', '/Malik-AlNajjar-CV.pdf');
      await expect(link).toHaveAttribute('download', '');
    }
    const res = await request.get('/Malik-AlNajjar-CV.pdf');
    expect(res.status()).toBe(200);
    expect(res.headers()['content-type']).toContain('application/pdf');
    expect((await res.body()).subarray(0, 5).toString()).toBe('%PDF-');
  });

  test('project cards link to their case study pages', async ({ page, request }) => {
    await page.goto('/');
    for (const s of STUDIES) {
      const link = page.locator(`#project-${s} a.proj-study`);
      await expect(link).toHaveAttribute('href', `/projects/${s}/`);
      expect((await request.get(`/projects/${s}/`)).status()).toBe(200);
    }
    await expect(page.locator('#project-micromobility-sa')).toContainText('Next.js');
    await expect(page.locator('#project-micromobility-sa')).toContainText('16 languages');
    await expect(page.locator('.proj-priv')).toHaveText(Array(3).fill('Private repo, demo on request'));
  });

  test('certificate labels name each issuer once', async ({ page }) => {
    await page.goto('/');
    const aws = page.locator('#certifications .cert-card').first();
    expect((await aws.innerText()).match(/AWS/g) || []).toHaveLength(0);
    await expect(aws).toContainText('Amazon Web Services');
    await expect(page.locator('#certifications')).toContainText('McKinsey Forward Program');
    await expect(page.locator('#certifications')).not.toContainText(/McKin\s+sey/);
  });
});

test.describe('contact form', () => {
  test('empty and invalid fields show messages and nothing is sent', async ({ page }) => {
    let sent = 0;
    await page.route('https://formspree.io/**', (r) => { sent++; return r.fulfill({ status: 200, json: { ok: true } }); });
    await page.goto('/#contact');
    await page.locator('#fbtn').click();
    await expect(page.locator('#e-name')).toHaveText('Please enter your name.');
    await expect(page.locator('#e-email')).toHaveText('Please enter a valid email address.');
    await expect(page.locator('#e-msg')).toHaveText('Please write a message.');
    await expect(page.locator('#f-name')).toBeFocused();
    await page.locator('#f-name').fill('Test Sender');
    await page.locator('#f-email').fill('not-an-email');
    await page.locator('#f-msg').fill('Hello');
    await page.locator('#fbtn').click();
    await expect(page.locator('#e-name')).toBeHidden();
    await expect(page.locator('#e-email')).toBeVisible();
    await expect(page.locator('#f-email')).toHaveAttribute('aria-invalid', 'true');
    expect(sent).toBe(0);
  });

  test('a valid message is posted and the success message shows', async ({ page }) => {
    let body = '';
    await page.route('https://formspree.io/**', (r) => { body = r.request().postData() || ''; return r.fulfill({ status: 200, json: { ok: true } }); });
    await page.goto('/#contact');
    await page.locator('#f-name').fill('Test Sender');
    await page.locator('#f-email').fill('sender@example.com');
    await page.locator('#f-msg').fill('Hello from the tests');
    await page.locator('#fbtn').click();
    await expect(page.locator('#fstatus')).toHaveText('Thank you, your message was sent. I will reply by email.');
    await expect(page.locator('#fstatus')).toHaveClass(/ok/);
    await expect(page.locator('#f-msg')).toHaveValue('');
    expect(body).toContain('sender@example.com');
    expect(body).toContain('_gotcha');
  });

  test('a failed send shows the error message and keeps the text', async ({ page }) => {
    await page.route('https://formspree.io/**', (r) => r.fulfill({ status: 500, json: { error: 'x' } }));
    await page.goto('/#contact');
    await page.locator('#f-name').fill('Test Sender');
    await page.locator('#f-email').fill('sender@example.com');
    await page.locator('#f-msg').fill('Keep me');
    await page.locator('#fbtn').click();
    await expect(page.locator('#fstatus')).toContainText('could not be sent');
    await expect(page.locator('#fstatus')).toHaveClass(/err/);
    await expect(page.locator('#f-msg')).toHaveValue('Keep me');
    await expect(page.locator('#fbtn')).toBeEnabled();
  });

  test('the spam trap field is hidden from people', async ({ page }) => {
    await page.goto('/#contact');
    const trap = page.locator('input[name="_gotcha"]');
    await expect(trap).toHaveAttribute('tabindex', '-1');
    const box = await page.locator('.hp').boundingBox();
    expect(box.width).toBeLessThanOrEqual(1);
  });
});

test.describe('Arabic', () => {
  test('the Arabic page renders right-to-left', async ({ page }) => {
    await page.goto('/ar/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    expect(await page.locator('body').evaluate((el) => getComputedStyle(el).direction)).toBe('rtl');
    await expect(page.locator('h1')).toHaveText('مالك النجار');
    expect(await page.locator('body').evaluate((el) => getComputedStyle(el).fontFamily)).toContain('Cairo');
    // the text column sits on the right of the photo on wide screens, and nothing overflows sideways
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
    const first = await page.locator('.exp-bullets li').first().evaluate((el) => getComputedStyle(el).textAlign);
    expect(['right', 'start']).toContain(first);
  });

  test('the language switch goes to the same page in the other language', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#langLink')).toHaveAttribute('href', '/ar/');
    await page.locator('#langLink').click();
    await expect(page).toHaveURL(/\/ar\/$/);
    await expect(page.locator('#langLink')).toHaveAttribute('href', '/');
    await page.goto('/projects/auj/');
    await page.locator('#langLink').click();
    await expect(page).toHaveURL(/\/ar\/projects\/auj\/$/);
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  });

  test('an old ?lang=ar link lands on the Arabic page', async ({ page }) => {
    await page.goto('/?lang=ar');
    await expect(page).toHaveURL(/\/ar\/$/);
  });
});

test.describe('theme', () => {
  test('follows the system setting, and the toggle overrides it', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto('/');
    await expect(page.locator('body')).toHaveClass(/light/);
    await page.emulateMedia({ colorScheme: 'dark' });
    await expect(page.locator('body')).not.toHaveClass(/light/);
    await page.locator('#themeBtn').click();
    await expect(page.locator('body')).toHaveClass(/light/);
    await expect(page.locator('#themeBtn')).toHaveAttribute('aria-pressed', 'true');
    await page.reload();
    await expect(page.locator('body')).toHaveClass(/light/);
  });
});

test.describe('every page', () => {
  for (const path of PAGES) {
    test(`${path} has one h1, ordered headings and its SEO tags`, async ({ page }) => {
      const res = await page.goto(path);
      expect(res.status()).toBe(200);
      await expect(page.locator('h1')).toHaveCount(1);
      const levels = await page.locator('h1, h2, h3, h4, h5, h6').evaluateAll((hs) => hs.map((h) => Number(h.tagName[1])));
      expect(levels[0]).toBe(1);
      levels.forEach((l, i) => { if (i) expect(l - levels[i - 1], `heading ${i + 1} skips a level`).toBeLessThanOrEqual(1); });
      const ar = path.startsWith('/ar/');
      const other = ar ? path.replace(/^\/ar/, '') : `/ar${path}`;
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://malikalnajjar.com${path}`);
      await expect(page.locator(`link[rel="alternate"][hreflang="${ar ? 'en' : 'ar'}"]`)).toHaveAttribute('href', `https://malikalnajjar.com${other}`);
      await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute('href', `https://malikalnajjar.com${ar ? other : path}`);
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', 'https://malikalnajjar.com/og-banner.png');
      await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');
      expect((await page.locator('meta[name="description"]').getAttribute('content')).length).toBeGreaterThan(60);
      for (const img of await page.locator('img').all()) expect(await img.getAttribute('alt'), 'img alt').not.toBeNull();
    });

    test(`${path} has no retired wording`, async ({ page }) => {
      await page.goto(path);
      const text = await page.locator('body').innerText();
      expect(text).not.toMatch(/\bNFC\b/i);
      expect(text).not.toMatch(/IELTS/i);
      expect(text).not.toContain('85+');
      expect(text).not.toContain('\u2014');
    });

    for (const scheme of ['dark', 'light']) {
      test(`${path} passes axe (WCAG 2 A and AA, ${scheme})`, async ({ page }) => {
        await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
        await page.goto(path);
        await reveal(page);
        const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
        expect(results.violations.map((v) => `${v.id}: ${v.nodes.length} x ${v.nodes[0].html.slice(0, 140)}`)).toEqual([]);
      });
    }
  }

  test('the home page carries the Person schema', async ({ page }) => {
    await page.goto('/');
    const ld = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
    expect(ld['@type']).toBe('Person');
    expect(ld.name).toBe('Malik AlNajjar');
    expect(ld.jobTitle).toBe('Software Engineer');
    expect(ld.alumniOf.name).toBe('University of Business and Technology');
    expect(ld.sameAs).toEqual(['https://linkedin.com/in/malik-alnajjar', 'https://github.com/malikaalnajjar']);
    expect(ld.url).toBe('https://malikalnajjar.com/');
  });

  test('sitemap, robots, manifest and icons are served', async ({ request }) => {
    const map = await (await request.get('/sitemap.xml')).text();
    for (const p of PAGES) expect(map).toContain(`<loc>https://malikalnajjar.com${p}</loc>`);
    expect(await (await request.get('/robots.txt')).text()).toContain('Sitemap: https://malikalnajjar.com/sitemap.xml');
    const manifest = await (await request.get('/site.webmanifest')).json();
    for (const icon of manifest.icons) expect((await request.get(icon.src)).status()).toBe(200);
    for (const f of ['/favicon.ico', '/favicon.svg', '/apple-touch-icon.png', '/og-banner.png']) expect((await request.get(f)).status(), f).toBe(200);
  });

  test('an unknown address shows the 404 page', async ({ page }) => {
    const res = await page.goto('/no-such-page');
    expect(res.status()).toBe(404);
    await expect(page.locator('h1')).toHaveText("This page doesn't exist");
  });

  test('the keyboard reaches the skip link first and focus is visible', async ({ page, isMobile }) => {
    test.skip(isMobile, 'keyboard test');
    await page.goto('/');
    await page.keyboard.press('Tab');
    await expect(page.locator('.skip-link')).toBeFocused();
    await page.keyboard.press('Enter');
    await page.keyboard.press('Tab');
    const outline = await page.evaluate(() => { const s = getComputedStyle(document.activeElement); return s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0; });
    expect(outline).toBe(true);
  });
});
