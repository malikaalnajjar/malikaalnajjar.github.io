import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const SECTIONS = ['hero', 'work', 'experience', 'about', 'contact'];
const NAV = ['work', 'experience', 'about', 'contact'];
const STUDIES = ['micromobility', 'sadeed', 'auj', 'tayseer'];
const PAGES = ['/', '/ar/', ...STUDIES.flatMap((s) => [`/projects/${s}/`, `/ar/projects/${s}/`])];

test.describe('home page', () => {
  for (const [lang, path] of [['en', '/'], ['ar', '/ar/']]) {
    test(`every section renders (${lang})`, async ({ page }) => {
      await page.goto(path);
      for (const id of SECTIONS) {
        const sec = page.locator(`main > section#${id}`);
        await expect(sec, id).toHaveCount(1);
        await sec.scrollIntoViewIfNeeded();
        await expect(sec.locator('h1, h2').first(), `${id} heading`).toBeVisible();
      }
      await expect(page.locator('#jobs .role')).toHaveCount(2);
      await expect(page.locator('.roles-compact .role')).toHaveCount(3);
      await expect(page.locator('#work .feature')).toHaveCount(1);
      await expect(page.locator('#work .proj-card')).toHaveCount(5);
      await expect(page.locator('#about .cert')).toHaveCount(12);
      await expect(page.locator('#about .awards li')).toHaveCount(3);
      // nothing waits for a scroll to appear
      const hidden = await page.locator('main *').evaluateAll((els) => els.filter((el) => getComputedStyle(el).opacity === '0').length);
      expect(hidden).toBe(0);
    });
  }

  test('the first screen leads with the CV summary, then the platform figures', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.hero-lead')).toContainText('Enthusiastic Software Engineer with practical experience');
    await expect(page.locator('.hero-desc')).toContainText('First Class Honours graduate');
    await expect(page.locator('.hero-stats li')).toHaveCount(4);
    await expect(page.locator('#heroCase')).toHaveAttribute('href', '/projects/micromobility/');
    await expect(page.locator('.hero-lead')).toBeInViewport();
  });

  test('experience holds the two jobs, then leadership and volunteering', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#jobs .role-org')).toContainText(['Sela', 'MicroMobility']);
    await expect(page.locator('#jobs .role-title')).toHaveText(['IT Co-op Trainee', 'Software Engineer']);
    await expect(page.locator('#jobs .role').first().locator('.bullets li')).toHaveCount(4);
    await expect(page.locator('#jobs .role').nth(1).locator('.bullets li')).toHaveCount(5);
    await expect(page.locator('.roles-compact .role-org')).toContainText(['Google Developer Groups', 'ACM', 'AFC']);
    await expect(page.locator('.vol-name')).toHaveText(['Falling Walls Foundation', 'APCG 2026']);
    await expect(page.locator('#jobs')).not.toContainText('AFC');
  });

  test('the four nav links scroll to their sections', async ({ page, isMobile }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await expect(page.locator('#navLinks a')).toHaveCount(4);
    for (const id of NAV) {
      if (isMobile) await page.locator('#hbg').click();
      await page.locator(`#navLinks a[data-sec="${id}"]`).click();
      await expect.poll(async () => Math.abs(await page.locator(`#${id}`).evaluate((el) => el.getBoundingClientRect().top)), { message: `#${id} at the top` }).toBeLessThan(140);
      await expect(page).toHaveURL(new RegExp(`#${id}$`));
    }
  });

  test('the phone menu keeps the language, CV and theme buttons in reach', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'phone layout');
    await page.goto('/');
    await page.locator('#hbg').click();
    await expect(page.locator('#navLinks a').first()).toBeVisible();
    for (const sel of ['#langLink', '#navCv', '#themeBtn']) await expect(page.locator(sel)).toBeVisible();
    const h = await page.locator('#navLinks a').first().evaluate((el) => el.getBoundingClientRect().height);
    expect(h).toBeGreaterThanOrEqual(44);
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
    await expect(page.locator('#work .chip-quiet')).toHaveText(Array(3).fill('Private repo, demo on request'));
  });

  test('certificates are written in full, each with its issuer and a verify link', async ({ page }) => {
    await page.goto('/');
    const certs = page.locator('#certifications ~ .cert-groups');
    await expect(certs).toContainText('Certified Data Management Professional');
    await expect(certs).toContainText('Certified Associate in Project Management');
    await expect(certs).toContainText('McKinsey Forward Program');
    await expect(certs).not.toContainText(/Prof\.|Cert\.|Mgmt/);
    await expect(certs.locator('.cert-verify')).toHaveCount(11);
  });

  test('the contact section shows the email as text and a privacy note', async ({ page }) => {
    await page.goto('/#contact');
    await expect(page.locator('#contactEmail')).toHaveText('malik-naj@hotmail.com');
    await expect(page.locator('#privacy')).toContainText('Formspree');
  });
});

test.describe('case studies', () => {
  test('the MicroMobility study has decisions, a failure and its fix, screens and results', async ({ page }) => {
    await page.goto('/projects/micromobility/');
    for (const id of ['cs-problem', 'cs-built', 'cs-decisions', 'cs-wrong', 'cs-result', 'cs-shots', 'cs-links']) await expect(page.locator(`#${id}`)).toBeVisible();
    await expect(page.locator('.decisions > div')).toHaveCount(5);
    await expect(page.locator('.cs-summary')).toContainText('Built alone');
    await expect(page.locator('.cs-fig')).toHaveCount(3);
  });

  test('screens and architecture each sit under their own heading', async ({ page }) => {
    await page.goto('/projects/auj/');
    await expect(page.locator('section[aria-labelledby="cs-shots"] .cs-fig')).toHaveCount(1);
    await expect(page.locator('section[aria-labelledby="cs-shots"] .flow')).toHaveCount(0);
    await expect(page.locator('section[aria-labelledby="cs-architecture"] .flow')).toHaveCount(1);
  });

  test('a figure keeps its plus sign on the right in Arabic', async ({ page }) => {
    await page.goto('/ar/projects/micromobility/');
    const n = page.locator('.cs-stats .stat-num bdi').filter({ hasText: '3,600+' });
    await expect(n).toHaveCount(1);
    expect(await n.evaluate((el) => getComputedStyle(el).direction)).toBe('ltr');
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
    const first = await page.locator('.bullets li').first().evaluate((el) => getComputedStyle(el).textAlign);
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
  test('dark by default, and the toggle switches to light and is remembered', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto('/');
    await expect(page.locator('html')).not.toHaveClass(/light/);
    await page.locator('#themeBtn').click();
    await expect(page.locator('html')).toHaveClass(/light/);
    await expect(page.locator('#themeBtn')).toHaveAttribute('aria-pressed', 'true');
    await page.reload();
    await expect(page.locator('html')).toHaveClass(/light/);
    await page.locator('#themeBtn').click();
    await expect(page.locator('html')).not.toHaveClass(/light/);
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
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', `https://malikalnajjar.com/og-banner${ar ? '-ar' : ''}.png`);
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
        await page.emulateMedia({ reducedMotion: 'reduce' });
        await page.addInitScript((t) => { try { localStorage.setItem('theme', t); } catch (e) {} }, scheme);
        await page.goto(path);
        if (scheme === 'light') await expect(page.locator('html')).toHaveClass(/light/);
        const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
        expect(results.violations.map((v) => `${v.id}: ${v.nodes.length} x ${v.nodes[0].html.slice(0, 140)}`)).toEqual([]);
      });
    }
  }

  test('the home page carries the profile page schema', async ({ page }) => {
    await page.goto('/');
    const ld = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
    expect(ld['@type']).toBe('ProfilePage');
    const me = ld.mainEntity;
    expect(me['@type']).toBe('Person');
    expect(me['@id']).toBe('https://malikalnajjar.com/#person');
    expect(me.name).toBe('Malik AlNajjar');
    expect(me.jobTitle).toBe('Software Engineer');
    expect(me.alumniOf.name).toBe('University of Business and Technology');
    expect(me.sameAs).toEqual(['https://linkedin.com/in/malik-alnajjar', 'https://github.com/malikaalnajjar']);
    await page.goto('/ar/');
    const ar = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
    expect(ar.mainEntity['@id']).toBe('https://malikalnajjar.com/#person');
  });

  test('sitemap, robots, manifest and icons are served', async ({ request }) => {
    const map = await (await request.get('/sitemap.xml')).text();
    for (const p of PAGES) expect(map).toContain(`<loc>https://malikalnajjar.com${p}</loc>`);
    expect(await (await request.get('/robots.txt')).text()).toContain('Sitemap: https://malikalnajjar.com/sitemap.xml');
    const manifest = await (await request.get('/site.webmanifest')).json();
    for (const icon of manifest.icons) expect((await request.get(icon.src)).status()).toBe(200);
    for (const f of ['/favicon.ico', '/favicon.svg', '/apple-touch-icon.png', '/og-banner.png', '/og-banner-ar.png']) expect((await request.get(f)).status(), f).toBe(200);
  });

  test('an unknown address shows the 404 page in its language', async ({ page }) => {
    const res = await page.goto('/no-such-page');
    expect(res.status()).toBe(404);
    await expect(page.locator('h1')).toHaveText("This page doesn't exist");
    const ar = await page.goto('/ar/no-such-page');
    expect(ar.status()).toBe(404);
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await expect(page.locator('h1')).toHaveText('هذه الصفحة غير موجودة');
    await expect(page.locator('main a.btn')).toHaveAttribute('href', '/ar/');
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
