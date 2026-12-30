// Page templates. Each function takes a context { lang, c } where c is the copy
// already resolved to one language (see build.mjs), and returns HTML.
import { icons } from './icons.mjs';

const esc = (s) => String(s).replace(/&(?!\w+;|#\d+;)/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const strip = (s) => String(s).replace(/<[^>]+>/g, '');
const ic = (name, attrs = '') => (attrs ? icons[name].replace('<svg', `<svg ${attrs}`) : icons[name]);

// The inline line in every page's <head>: plain-http visits move to https, and a visitor
// who chose the light theme gets it before the first paint. Its sha256 is allowed in
// _headers (Content-Security-Policy): change both together (npm run build prints the hash).
export const HEAD_LINE = String.raw`if(location.protocol==='http:'&&/(^|\.)malikalnajjar\.com$/.test(location.hostname))location.replace('https:'+location.href.slice(5));try{if(localStorage.getItem('theme')==='light')document.documentElement.classList.add('light')}catch(e){}`;

export const paths = {
  home: (lang) => (lang === 'ar' ? '/ar/' : '/'),
  study: (lang, slug) => `${lang === 'ar' ? '/ar' : ''}/projects/${slug}/`,
  notFound: (lang) => (lang === 'ar' ? '/ar/404.html' : '/404.html'),
};

const NAV = ['work', 'experience', 'about', 'contact'];
const arrow = (lang) => (lang === 'ar' ? '←' : '→');
const tags = (list) => `<ul class="tags">${list.map((x) => `<li dir="ltr">${x}</li>`).join('')}</ul>`;
// A figure such as "13,000+" keeps its plus sign on the right in Arabic too
const num = (n) => `<bdi>${n}</bdi>`;

function head(ctx, page) {
  const { lang, c } = ctx;
  const { site } = c;
  const url = site.origin + page.path;
  const other = lang === 'ar' ? 'en' : 'ar';
  const fonts = lang === 'ar' ? ['cairo-arabic', 'cairo-latin'] : ['manrope-latin'];
  const og = `${site.origin}/og-banner${lang === 'ar' ? '-ar' : ''}.png`;
  const alternates = page.noindex ? '' : `  <link rel="canonical" href="${url}">
  <link rel="alternate" hreflang="${lang}" href="${url}">
  <link rel="alternate" hreflang="${other}" href="${site.origin + page.otherPath}">
  <link rel="alternate" hreflang="x-default" href="${site.origin + (lang === 'en' ? page.path : page.otherPath)}">
`;
  const social = page.noindex ? '' : `
  <!-- Social link previews (LinkedIn, WhatsApp, X) -->
  <meta property="og:type" content="${page.ogType || 'website'}">
  <meta property="og:url" content="${url}">
  <meta property="og:site_name" content="${esc(site.name)}">
  <meta property="og:locale" content="${lang === 'ar' ? 'ar_SA' : 'en_US'}">
  <meta property="og:locale:alternate" content="${lang === 'ar' ? 'en_US' : 'ar_SA'}">
  <meta property="og:title" content="${esc(page.title)}">
  <meta property="og:description" content="${esc(page.ogDescription || page.description)}">
  <meta property="og:image" content="${og}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${esc(site.ogImageAlt)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(page.title)}">
  <meta name="twitter:description" content="${esc(page.ogDescription || page.description)}">
  <meta name="twitter:image" content="${og}">
  <meta name="twitter:image:alt" content="${esc(site.ogImageAlt)}">
`;
  return `<!DOCTYPE html>
<html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <!-- This line's sha256 is allowed in _headers (Content-Security-Policy): change both together -->
  <script>${HEAD_LINE}</script>
  <title>${esc(page.title)}</title>
${page.noindex ? '  <meta name="robots" content="noindex">\n' : `  <meta name="description" content="${esc(page.description)}">\n`}  <meta name="author" content="${esc(site.name)}">
${alternates}  <meta name="color-scheme" content="dark light">
  <meta name="theme-color" content="#0b0f0c">
  <link rel="icon" href="/favicon.ico" sizes="32x32">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">
${social}${fonts.map((f) => `  <link rel="preload" as="font" type="font/woff2" href="/assets/fonts/${f}.woff2" crossorigin>`).join('\n')}
${page.preload || ''}  <link rel="stylesheet" href="/styles.css">
${page.jsonLd ? `  <script type="application/ld+json">${JSON.stringify(page.jsonLd)}</script>\n` : ''}</head>`;
}

function header(ctx, page) {
  const { lang, c } = ctx;
  const { ui, site } = c;
  const home = paths.home(lang);
  const other = lang === 'ar' ? 'en' : 'ar';
  return `<header class="site-header" id="nav">
  <nav class="nav-inner" aria-label="${esc(ui.mainNav)}">
    <a href="${page.isHome ? '#hero' : home}" class="logo">${site.name}</a>
    <ul class="nav-links" id="navLinks">
${NAV.map((s) => `      <li><a href="${page.isHome ? '' : home}#${s}" data-sec="${s}">${ui.nav[s]}</a></li>`).join('\n')}
    </ul>
    <div class="nav-actions">
      <a href="${site.cv}" download class="nav-btn nav-cv" id="navCv" aria-label="${esc(ui.cv)}">${ic('download')}<span>${ui.cvShort}</span></a>
      <a href="${page.otherPath}" class="nav-btn lang-link" id="langLink" lang="${other}" hreflang="${other}" aria-label="${esc(ui.langSwitchLabel)}"><span>${ui.langSwitch}</span></a>
      <button type="button" class="nav-btn icon-btn" id="themeBtn" aria-label="${esc(ui.theme)}" aria-pressed="false"><span class="ic-sun">${ic('sun')}</span><span class="ic-moon">${ic('moon')}</span></button>
      <button type="button" class="nav-btn icon-btn hamburger" id="hbg" aria-label="${esc(ui.menuOpen)}" data-open="${esc(ui.menuOpen)}" data-close="${esc(ui.menuClose)}" aria-expanded="false" aria-controls="navLinks"><span></span><span></span><span></span></button>
    </div>
  </nav>
</header>`;
}

function shellTop(ctx, page) {
  const { c } = ctx;
  return `${head(ctx, page)}
<body>
<a class="skip-link" href="#main">${c.ui.skip}</a>
<canvas id="canvas-bg" aria-hidden="true"></canvas>

${header(ctx, page)}
`;
}

function shellBottom(ctx) {
  const { c } = ctx;
  const { ui, site } = c;
  return `
<footer class="site-footer">
  <div class="container footer-inner">
    <p>${ui.footerCopy} · ${ui.footerBuilt}</p>
    <p class="footer-links"><a href="mailto:${site.email}" dir="ltr">${site.email}</a><a href="${site.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn</a><a href="${site.github}" target="_blank" rel="noopener noreferrer">GitHub</a></p>
  </div>
</footer>

<script src="/site.js" defer></script>
</body>
</html>
`;
}

function roleItem(ctx, r, h) {
  const { lang, c } = ctx;
  const study = r.study
    ? `\n        <p class="role-more"><a href="${paths.study(lang, r.study)}">${c.ui.readCase} <span aria-hidden="true">${arrow(lang)}</span></a></p>`
    : '';
  return `      <article class="role">
        <p class="role-date">${r.date}</p>
        <div class="role-body">
          <${h} class="role-title">${r.title}</${h}>
          <p class="role-org">${r.org}</p>${r.intro ? `\n          <p class="role-intro">${r.intro}</p>` : ''}
          <ul class="bullets">
${r.bullets.map((b) => `            <li>${b}</li>`).join('\n')}
          </ul>${r.tags ? `\n          ${tags(r.tags)}` : ''}${study}
        </div>
      </article>`;
}

const flowList = (f) => `<ol class="flow" aria-label="${esc(f.label)}">
${f.rows.map((r) => `          <li><span class="flow-role">${r.role}</span><span class="flow-node">${r.node}</span></li>`).join('\n')}
        </ol>`;

function projLink(l) {
  return `<a href="${l.href}" target="_blank" rel="noopener noreferrer" class="link-out">${l.label} ${ic('external', 'class="ext-ic" width="14" height="14"')}</a>`;
}

const chips = (ctx, p) => `<p class="chips"><span class="chip${p.live ? ' chip-live' : ''}">${p.award}</span>${p.private ? `<span class="chip chip-quiet">${ctx.c.ui.privateRepo}</span>` : ''}</p>`;

function projectLinks(ctx, p) {
  const { lang, c } = ctx;
  const study = p.slug
    ? `<a href="${paths.study(lang, p.slug)}" class="link-in proj-study">${c.ui.readCase}<span class="sr-only">: ${strip(p.short)}</span> <span aria-hidden="true">${arrow(lang)}</span></a>`
    : '';
  const all = [study, ...p.links.map(projLink)].filter(Boolean);
  return all.length ? `<p class="proj-links">${all.join('\n            ')}</p>` : '';
}

function featuredProject(ctx, p) {
  return `      <article class="feature" id="project-${p.slug}">
        <div class="feature-media"><img src="${p.shot.src}" width="${p.shot.w}" height="${p.shot.h}" loading="lazy" decoding="async" alt="${esc(p.shot.alt)}"></div>
        <div class="feature-body">
          ${chips(ctx, p)}
          <h3 class="proj-name">${p.name}</h3>
          <p class="proj-type">${p.type}</p>
          <p class="proj-desc">${p.desc}</p>
          <ul class="stats">
${p.cardStats.map((s) => `            <li><span class="stat-num">${num(s.num)}</span><span class="stat-lbl">${s.label}</span></li>`).join('\n')}
          </ul>
          ${tags(p.stack)}
          ${projectLinks(ctx, p)}
        </div>
      </article>`;
}

function projectCard(ctx, p) {
  return `      <article class="proj-card" id="project-${p.slug || p.id}">
          ${chips(ctx, p)}
          <h3 class="proj-name">${p.name}</h3>
          <p class="proj-type">${p.type}</p>
          <p class="proj-desc">${p.desc}</p>
          ${tags(p.stack)}
          ${projectLinks(ctx, p)}
      </article>`;
}

function certRow(ctx, x) {
  const logo = x.text
    ? `<span class="cert-logo text-logo" aria-hidden="true">${x.text}</span>`
    : `<span class="cert-logo"><img src="/assets/logos/${x.logo}.webp" alt="" width="32" height="32" loading="lazy" decoding="async" data-fb="${esc(x.fb)}"></span>`;
  const verify = x.href
    ? `<a class="cert-verify" href="${x.href}" target="_blank" rel="noopener noreferrer">${ctx.c.certs.verify}<span class="sr-only">: ${strip(x.name)}</span> ${ic('external', 'class="ext-ic" width="13" height="13"')}</a>`
    : '';
  return `          <li class="cert">${logo}<span class="cert-main"><span class="cert-name" dir="ltr">${x.name}</span><span class="cert-meta"><span dir="ltr">${x.issuer}</span> · ${x.date}${x.valid ? ` · ${x.valid}` : ''}</span></span>${verify}</li>`;
}

function profileLd(ctx, page) {
  const { c } = ctx;
  const { site } = c;
  const person = {
    '@type': 'Person',
    '@id': `${site.origin}/#person`,
    name: site.name,
    alternateName: ctx.lang === 'ar' ? 'Malik AlNajjar' : 'مالك النجار',
    description: strip(site.ogDescription),
    jobTitle: strip(c.experience.roles.find((r) => r.study === 'micromobility').title),
    worksFor: [
      { '@type': 'Organization', name: 'MicroMobility', url: 'https://micromobility.sa' },
      { '@type': 'Organization', name: 'Sela', url: 'https://sela.sa' },
    ],
    url: site.origin + page.path,
    image: `${site.origin}/profile.jpg`,
    email: site.email,
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'University of Business and Technology',
      alternateName: 'UBT',
      address: { '@type': 'PostalAddress', addressLocality: 'Jeddah', addressCountry: 'SA' },
    },
    sameAs: [site.linkedin, site.github],
    knowsAbout: ['Software Engineering', 'PostgreSQL', 'Supabase', 'Cloudflare', 'JavaScript', 'TypeScript', 'Next.js', 'React', 'Data Engineering', 'AWS', 'Python', 'SQL', 'IoT Systems'],
    knowsLanguage: ['ar', 'en'],
    hasCredential: [
      'AWS Certified Data Engineer - Associate (DEA-C01)',
      'AWS Certified Solutions Architect - Associate (SAA-C03)',
      'AWS Certified Cloud Practitioner (CLF-C02)',
      'DAMA Certified Data Management Professional (CDMP)',
      'PMI Certified Associate in Project Management (CAPM)',
      'CompTIA Data+',
      'IBM Data Engineering Professional Certificate',
      'Google Data Analytics Certificate',
    ].map((name) => ({ '@type': 'EducationalOccupationalCredential', name })),
    address: { '@type': 'PostalAddress', addressLocality: 'Jeddah', addressCountry: 'SA' },
  };
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: site.origin + page.path,
    inLanguage: ctx.lang,
    dateModified: site.updated,
    mainEntity: person,
  };
}

export function homePage(ctx) {
  const { lang, c } = ctx;
  const { site, ui, hero, work, about, experience, leadership, projects, skills, certs, awards, contact } = c;
  const page = {
    isHome: true,
    path: paths.home(lang),
    otherPath: paths.home(lang === 'ar' ? 'en' : 'ar'),
    title: site.title,
    description: site.description,
    ogDescription: site.ogDescription,
    preload: `  <link rel="preload" as="image" href="/assets/profile-400.webp" imagesrcset="/assets/profile-400.webp 400w, /assets/profile-686.webp 686w" imagesizes="(max-width: 760px) min(72vw, 300px), 340px" type="image/webp" fetchpriority="high">\n`,
  };
  page.jsonLd = profileLd(ctx, page);
  const featured = projects.list.filter((p) => p.featured);
  const rest = projects.list.filter((p) => !p.featured);

  return `${shellTop(ctx, page)}
<main id="main">
<!-- Hero -->
<section id="hero" aria-labelledby="hero-title">
  <div class="container hero-grid">
    <div class="hero-text">
      <p class="eyebrow">${hero.eyebrow}</p>
      <h1 class="hero-name" id="hero-title">${hero.name}</h1>
      <p class="hero-role">${hero.role}</p>
      <p class="hero-lead">${hero.lead}</p>
      <p class="hero-desc">${hero.desc}</p>
      <p class="hero-btns">
        <a href="${paths.study(lang, 'micromobility')}" class="btn btn-primary" id="heroCase">${hero.caseCta} <span aria-hidden="true">${arrow(lang)}</span></a>
        <a href="${site.cv}" download class="btn" id="heroCv">${ic('download')} ${ui.cv}</a>
      </p>
      <p class="hero-social">
        <a href="${site.linkedin}" target="_blank" rel="noopener noreferrer">${ic('linkedin')} LinkedIn</a>
        <a href="${site.github}" target="_blank" rel="noopener noreferrer">${ic('github')} GitHub</a>
        <a href="mailto:${site.email}">${ic('mail')} ${ui.email}</a>
      </p>
    </div>
    <div class="hero-photo">
      <picture>
        <source type="image/webp" srcset="/assets/profile-400.webp 400w, /assets/profile-686.webp 686w" sizes="(max-width: 760px) min(72vw, 300px), 340px">
        <img src="/profile.jpg" alt="${esc(hero.photoAlt)}" id="profile-img" width="686" height="686" fetchpriority="high" decoding="async">
      </picture>
    </div>
  </div>
  <div class="container">
    <ul class="stats hero-stats">
${hero.stats.map((s) => `      <li><span class="stat-num">${num(s.num)}</span><span class="stat-lbl">${s.label}</span></li>`).join('\n')}
    </ul>
    <p class="note">${hero.statsNote}</p>
  </div>
</section>

<!-- Work -->
<section id="work" aria-labelledby="work-title">
  <div class="container">
    <h2 class="sec-title" id="work-title">${work.title}</h2>
    <p class="sec-sub">${work.sub}</p>
${featured.map((p) => featuredProject(ctx, p)).join('\n')}
    <div class="proj-grid">
${rest.map((p) => projectCard(ctx, p)).join('\n\n')}
    </div>
  </div>
</section>

<!-- Experience -->
<section id="experience" aria-labelledby="experience-title">
  <div class="container">
    <h2 class="sec-title" id="experience-title">${experience.title}</h2>
    <div class="roles" id="jobs">
${experience.roles.map((r) => roleItem(ctx, r, 'h3')).join('\n\n')}
    </div>
    <h3 class="sub-title" id="leadership">${leadership.title}</h3>
    <div class="roles roles-compact">
${leadership.roles.map((r) => roleItem(ctx, r, 'h4')).join('\n\n')}
    </div>
    <p class="vol"><span class="vol-title">${leadership.volTitle}</span>
${leadership.vol.map((v) => `      <span class="vol-item"><span class="vol-name">${v.name}</span>, ${v.desc}, ${v.date}</span>`).join('\n')}
    </p>
  </div>
</section>

<!-- About -->
<section id="about" aria-labelledby="about-title">
  <div class="container">
    <h2 class="sec-title" id="about-title">${about.title}</h2>
    <div class="about-grid">
      <div class="prose">
${about.paragraphs.map((p) => `        <p>${p}</p>`).join('\n')}
      </div>
      <dl class="facts">
${about.facts.map((f) => `        <div><dt>${f.label}</dt><dd>${f.value}</dd></div>`).join('\n')}
      </dl>
    </div>

    <h3 class="sub-title" id="skills">${skills.title}</h3>
    <dl class="skills">
${skills.cats.map((k) => `      <div><dt>${k.title}</dt><dd>${tags(k.items)}</dd></div>`).join('\n')}
    </dl>

    <h3 class="sub-title" id="certifications">${certs.title}</h3>
    <div class="cert-groups">
${certs.groups.map((g) => `      <div class="cert-group">
        <h4 class="cert-group-label">${g.label}</h4>
        <ul class="cert-list">
${g.items.map((x) => certRow(ctx, x)).join('\n')}
        </ul>
      </div>`).join('\n')}
    </div>

    <h3 class="sub-title" id="awards">${awards.title}</h3>
    <ul class="awards">
${awards.list.map((a) => `      <li><span class="aw-title">${a.title}</span><span class="aw-meta">${a.org} · ${a.desc} ${a.date}</span></li>`).join('\n')}
    </ul>
  </div>
</section>

<!-- Contact -->
<section id="contact" aria-labelledby="contact-title">
  <div class="container contact-grid">
    <div class="contact-info">
      <h2 class="sec-title" id="contact-title">${contact.title}</h2>
      <p>${contact.body}</p>
      <dl class="facts">
        <div><dt>${contact.emailText}</dt><dd><a href="mailto:${site.email}" id="contactEmail" dir="ltr">${site.email}</a></dd></div>
        <div><dt>LinkedIn</dt><dd><a href="${site.linkedin}" target="_blank" rel="noopener noreferrer" dir="ltr">linkedin.com/in/malik-alnajjar</a></dd></div>
        <div><dt>GitHub</dt><dd><a href="${site.github}" target="_blank" rel="noopener noreferrer" dir="ltr">github.com/malikaalnajjar</a></dd></div>
      </dl>
    </div>
    <div class="form-box">
      <h3>${contact.formTitle}</h3>
      <p class="form-sub">${contact.formSub}</p>
      <form id="cform" action="${site.formAction}" method="POST" data-sending="${esc(contact.sending)}" data-ok="${esc(contact.ok)}" data-fail="${esc(contact.fail)}">
        <div class="hp" aria-hidden="true"><label for="f-hp">${contact.honeypot}</label><input id="f-hp" type="text" name="_gotcha" tabindex="-1" autocomplete="off"></div>
        <div class="fg"><label for="f-name">${contact.name}</label><input id="f-name" name="name" type="text" autocomplete="name" placeholder="${esc(contact.namePh)}" required aria-describedby="e-name" data-err="${esc(contact.errName)}"><p class="fg-err" id="e-name" hidden></p></div>
        <div class="fg"><label for="f-email">${contact.emailLabel}</label><input id="f-email" name="email" type="email" autocomplete="email" dir="ltr" placeholder="${esc(contact.emailPh)}" required aria-describedby="e-email" data-err="${esc(contact.errEmail)}"><p class="fg-err" id="e-email" hidden></p></div>
        <div class="fg"><label for="f-msg">${contact.message}</label><textarea id="f-msg" name="message" placeholder="${esc(contact.messagePh)}" required aria-describedby="e-msg" data-err="${esc(contact.errMessage)}"></textarea><p class="fg-err" id="e-msg" hidden></p></div>
        <button type="submit" class="btn btn-primary form-btn" id="fbtn">${contact.send} <span aria-hidden="true">${arrow(lang)}</span></button>
        <p id="fstatus" class="form-status" role="status" aria-live="polite"></p>
      </form>
      <p class="privacy" id="privacy"><strong>${contact.privacyTitle}.</strong> ${contact.privacy}</p>
    </div>
  </div>
</section>
</main>
${shellBottom(ctx)}`;
}

export function studyPage(ctx, p) {
  const { lang, c } = ctx;
  const { ui, site } = c;
  const s = p.study;
  const other = lang === 'ar' ? 'en' : 'ar';
  const plainName = strip(p.name);
  const page = {
    path: paths.study(lang, p.slug),
    otherPath: paths.study(other, p.slug),
    title: `${plainName}: ${ui.cs.eyebrow} | ${site.name}`,
    description: s.description,
    ogType: 'article',
  };
  page.jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: `${plainName}: ${ui.cs.eyebrow}`,
    description: strip(s.description),
    inLanguage: lang,
    dateModified: site.updated,
    url: site.origin + page.path,
    author: { '@type': 'Person', '@id': `${site.origin}/#person`, name: site.name, url: site.origin + paths.home(lang) },
  };
  const home = paths.home(lang);
  const sec = (id, title, body) => `    <section class="cs-sec" aria-labelledby="cs-${id}">
      <h2 id="cs-${id}">${title}</h2>
${body}
    </section>`;
  const summary = ['role', 'team', 'when', 'status'].filter((k) => s.summary[k])
    .map((k) => `        <div><dt>${ui.cs[k]}</dt><dd>${s.summary[k]}</dd></div>`).join('\n');
  const figures = s.figures
    .map((f) => `      <figure class="cs-fig${f.narrow ? ' narrow' : ''}"><img src="${f.src}" width="${f.w}" height="${f.h}" loading="lazy" decoding="async" alt="${esc(f.alt)}"><figcaption>${f.caption}</figcaption></figure>`)
    .join('\n');
  const links = [
    ...p.links.map(projLink),
    p.private ? `<span class="chip chip-quiet">${ui.privateRepo}</span>
        <a href="${home}#contact" class="link-in">${ui.cs.askDemo} <span aria-hidden="true">${arrow(lang)}</span></a>` : '',
  ].filter(Boolean).join('\n        ');
  const others = c.projects.list.filter((x) => x.slug && x.slug !== p.slug);
  const parts = [
    sec('problem', ui.cs.problem, `      <p>${s.problem}</p>`),
    sec('built', ui.cs.built, `${s.role.map((r) => `      <p>${r}</p>`).join('\n')}\n      ${tags(p.stack)}`),
    s.decisions ? sec('decisions', ui.cs.decisions, `      <dl class="decisions">
${s.decisions.map((d) => `        <div><dt>${d.title}</dt><dd>${d.text}</dd></div>`).join('\n')}
      </dl>`) : '',
    s.wrong ? sec('wrong', ui.cs.wrong, `      <p>${s.wrong}</p>`) : '',
    sec('result', ui.cs.result, `      <p>${s.result}</p>
      <ul class="stats cs-stats">
${s.stats.map((x) => `        <li><span class="stat-num">${num(x.num)}</span><span class="stat-lbl">${x.label}</span></li>`).join('\n')}
      </ul>${s.note ? `\n      <p class="note">${s.note}</p>` : ''}`),
    s.figures.length ? sec('shots', ui.cs.shots, `      <div class="cs-figs">\n${figures}\n      </div>`) : '',
    p.flow ? sec('architecture', ui.cs.architecture, `      <div class="cs-flow">${flowList(p.flow)}</div>`) : '',
    sec('links', ui.cs.links, `      <p class="proj-links">
        ${links}
      </p>`),
  ].filter(Boolean).join('\n\n');
  return `${shellTop(ctx, page)}
<main id="main" class="cs-page">
  <article class="container cs-wrap">
    <a class="cs-back" href="${home}#work"><span aria-hidden="true">${lang === 'ar' ? '→' : '←'}</span> ${ui.cs.back}</a>
    <header class="cs-head">
      <p class="eyebrow">${ui.cs.eyebrow}</p>
      <h1 class="cs-h1">${p.name}</h1>
      <p class="proj-type">${p.type}</p>
      ${chips(ctx, p)}
      <dl class="facts cs-summary">
${summary}
      </dl>
    </header>

${parts}

    <section class="cs-more" aria-labelledby="cs-more">
      <h2 id="cs-more">${ui.cs.next}</h2>
      <ul>
${others.map((o) => `        <li><a href="${paths.study(lang, o.slug)}">${o.short} <span aria-hidden="true">${arrow(lang)}</span></a></li>`).join('\n')}
      </ul>
    </section>
  </article>
</main>
${shellBottom(ctx)}`;
}

export function notFoundPage(ctx) {
  const { lang, c } = ctx;
  const { ui, notFound } = c;
  const page = {
    noindex: true,
    path: paths.notFound(lang),
    otherPath: paths.home(lang === 'ar' ? 'en' : 'ar'),
    title: ui.notFound.title,
  };
  return `${shellTop(ctx, page)}
<main id="main" class="nf">
  <div class="container nf-wrap">
    <p class="nf-code" aria-hidden="true">404</p>
    <p class="eyebrow">${notFound.label}</p>
    <h1>${notFound.heading}</h1>
    <p>${notFound.body}</p>
    <p><a href="${paths.home(lang)}" class="btn btn-primary">${notFound.back} <span aria-hidden="true">${arrow(lang)}</span></a></p>
  </div>
</main>
${shellBottom(ctx)}`;
}
