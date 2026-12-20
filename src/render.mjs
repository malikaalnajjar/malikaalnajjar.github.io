// Page templates. Each function takes a context { lang, c } where c is the copy
// already resolved to one language (see build.mjs), and returns HTML.
import { icons } from './icons.mjs';

const esc = (s) => String(s).replace(/&(?!\w+;|#\d+;)/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const strip = (s) => String(s).replace(/<[^>]+>/g, '');
const ic = (name, attrs = '') => (attrs ? icons[name].replace('<svg', `<svg ${attrs}`) : icons[name]);

// The http -> https line. Its sha256 is allowed in _headers (Content-Security-Policy):
// change both together.
const HTTPS_LINE = String.raw`if(location.protocol==='http:'&&/(^|\.)malikalnajjar\.com$/.test(location.hostname))location.replace('https:'+location.href.slice(5));`;

export const paths = {
  home: (lang) => (lang === 'ar' ? '/ar/' : '/'),
  study: (lang, slug) => `${lang === 'ar' ? '/ar' : ''}/projects/${slug}/`,
};

function head(ctx, page) {
  const { lang, c } = ctx;
  const { site } = c;
  const url = site.origin + page.path;
  const other = lang === 'ar' ? 'en' : 'ar';
  const fonts = lang === 'ar' ? ['cairo-arabic', 'manrope-latin'] : ['manrope-latin', 'jetbrains-mono-latin'];
  return `<!DOCTYPE html>
<html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <!-- Plain-http visits stay on http unless something upgrades them. The script's sha256 is
       allowed in _headers (Content-Security-Policy): change both together -->
  <script>${HTTPS_LINE}</script>
  <title>${esc(page.title)}</title>
  <meta name="description" content="${esc(page.description)}">
  <meta name="author" content="${esc(site.name)}">
  <link rel="canonical" href="${url}">
  <link rel="alternate" hreflang="${lang}" href="${url}">
  <link rel="alternate" hreflang="${other}" href="${site.origin + page.otherPath}">
  <link rel="alternate" hreflang="x-default" href="${site.origin + (lang === 'en' ? page.path : page.otherPath)}">
  <meta name="theme-color" content="#030803" media="(prefers-color-scheme: dark)">
  <meta name="theme-color" content="#fafcfa" media="(prefers-color-scheme: light)">
  <link rel="icon" href="/favicon.ico" sizes="32x32">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">

  <!-- Social link previews (LinkedIn, WhatsApp, X) -->
  <meta property="og:type" content="${page.ogType || 'website'}">
  <meta property="og:url" content="${url}">
  <meta property="og:site_name" content="${esc(site.name)}">
  <meta property="og:locale" content="${lang === 'ar' ? 'ar_SA' : 'en_US'}">
  <meta property="og:locale:alternate" content="${lang === 'ar' ? 'en_US' : 'ar_SA'}">
  <meta property="og:title" content="${esc(page.title)}">
  <meta property="og:description" content="${esc(page.ogDescription || page.description)}">
  <meta property="og:image" content="${site.origin}/og-banner.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${esc(site.ogImageAlt)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(page.title)}">
  <meta name="twitter:description" content="${esc(page.ogDescription || page.description)}">
  <meta name="twitter:image" content="${site.origin}/og-banner.png">
  <meta name="twitter:image:alt" content="${esc(site.ogImageAlt)}">
${fonts.map((f) => `  <link rel="preload" as="font" type="font/woff2" href="/assets/fonts/${f}.woff2" crossorigin>`).join('\n')}
${page.preload || ''}  <link rel="stylesheet" href="/styles.css">
${page.jsonLd ? `  <script type="application/ld+json">${JSON.stringify(page.jsonLd)}</script>\n` : ''}</head>`;
}

function nav(ctx, page) {
  const { lang, c } = ctx;
  const { ui, site } = c;
  const home = page.isHome ? '' : paths.home(lang);
  const secs = ['about', 'experience', 'projects', 'skills', 'certifications', 'leadership', 'awards', 'contact'];
  const other = lang === 'ar' ? 'en' : 'ar';
  return `<nav id="nav" aria-label="${esc(ui.mainNav)}">
  <a href="${page.isHome ? '#hero' : paths.home(lang)}" class="logo" aria-label="MAN, ${esc(site.name)}">MAN</a>
  <ul class="nav-links" id="navLinks">
${secs.map((s) => `    <li><a href="${home}#${s}"${s === 'contact' ? ' class="nav-cta"' : ''} data-sec="${s}">${ui.nav[s]}</a></li>`).join('\n')}
  </ul>
  <div class="nav-actions">
    <a href="${site.cv}" download class="nav-cv" id="navCv" aria-label="${esc(ui.cv)}">${ic('download')}<span>${ui.cvShort}</span></a>
    <a href="${page.otherPath}" class="theme-btn lang-link" id="langLink" lang="${other}" hreflang="${other}" aria-label="${esc(ui.langSwitchLabel)}">${ic('globe')}<span>${ui.langSwitch}</span></a>
    <button type="button" class="theme-btn" id="themeBtn" aria-label="${esc(ui.theme)}" aria-pressed="false"><span class="ic-sun">${ic('sun')}</span><span class="ic-moon">${ic('moon')}</span></button>
    <button type="button" class="hamburger" id="hbg" aria-label="${esc(ui.menuOpen)}" data-open="${esc(ui.menuOpen)}" data-close="${esc(ui.menuClose)}" aria-expanded="false" aria-controls="navLinks"><span></span><span></span><span></span></button>
  </div>
</nav>`;
}

function shellTop(ctx, page) {
  const { c } = ctx;
  return `${head(ctx, page)}
<body>
<a class="skip-link" href="#main">${c.ui.skip}</a>
<noscript><style>.fi{opacity:1!important;transform:none!important}</style></noscript>

<div id="progress"></div>
<div class="orb orb1"></div>
<div class="orb orb2"></div>
<canvas id="canvas-bg" aria-hidden="true"></canvas>

${nav(ctx, page)}
`;
}

function shellBottom(ctx) {
  const { c } = ctx;
  const { ui, site } = c;
  return `
<footer>
  <div class="footer-inner">
    <div class="footer-divider"></div>
    <p class="footer-copy">${ui.footerCopy}</p>
    <p class="footer-built">${ui.footerBuilt}</p>
    <a href="mailto:${site.email}" class="footer-email">${site.email}</a>
  </div>
</footer>

<button type="button" class="stbtn" id="stbtn" aria-label="${esc(ui.backToTop)}">↑</button>

<script src="/site.js" defer></script>
</body>
</html>
`;
}

const secHdr = (s, id) => `    <div class="sec-hdr fi">
      <span class="sec-tag">${s.tag}</span>
      <h2 class="sec-title" id="${id}-title">${s.title}</h2>
      <p class="sec-sub">${s.sub}</p>
    </div>`;

const tags = (list, cls = 'stag') => list.map((x) => `<span class="${cls}">${x}</span>`).join('');

function roleCard(ctx, r, i) {
  const { c } = ctx;
  return `      <div class="exp-card fi" data-d="${Math.min(i + 1, 5)}">
        <div class="exp-left">
          <div class="exp-icon">${ic(r.icon)}</div>
          <div class="exp-line"></div>
        </div>
        <div class="exp-body">
          <div class="exp-meta"><span class="exp-date">${r.date}</span>${r.current ? `<span class="tl-live">${c.ui.current}</span>` : ''}</div>
          <h3 class="exp-title">${r.title}</h3>
          <div class="exp-org">${r.org}</div>
          <ul class="exp-bullets">
${r.bullets.map((b) => `            <li>${b}</li>`).join('\n')}
          </ul>
          <div class="exp-tags">${tags(r.tags)}</div>
        </div>
      </div>`;
}

const flowList = (f) => `<ol class="flow" aria-label="${esc(f.label)}">
${f.rows.map((r) => `            <li><span class="flow-role">${r.role}</span><span class="flow-node">${r.node}</span></li>`).join('\n')}
          </ol>`;

const arrow = (lang) => (lang === 'ar' ? '←' : '→');

function projLink(l) {
  return `<a href="${l.href}" target="_blank" rel="noopener noreferrer" class="proj-link">${ic(l.icon === 'github' ? 'github' : 'external', 'class="pl-ic"')} ${l.label} <span aria-hidden="true">↗</span></a>`;
}

function projectCard(ctx, p, i) {
  const { lang, c } = ctx;
  const { ui } = c;
  const media = p.shot
    ? `<img class="proj-shot" src="${p.shot.src}" width="${p.shot.w}" height="${p.shot.h}" loading="lazy" decoding="async" alt="${esc(p.shot.alt)}">`
    : flowList(p.flow);
  const study = p.slug
    ? `<a href="${paths.study(lang, p.slug)}" class="proj-link proj-study">${ui.readCase}<span class="sr-only">: ${strip(p.short)}</span> <span aria-hidden="true">${arrow(lang)}</span></a>`
    : '';
  const accordion = p.accordion
    ? `<button type="button" class="cs-toggle" aria-expanded="false" aria-controls="cs-${p.id}">${ic('chevRight')} ${ui.caseToggle}<span class="sr-only">: ${strip(p.name)}</span></button>
            <div class="cs-body" id="cs-${p.id}">
${[ui.challenge, ui.approach, ui.impact].map((l, k) => `              <div class="cs-row"><div class="cs-label">${l}</div><div class="cs-text">${p.accordion[k]}</div></div>`).join('\n')}
            </div>`
    : '';
  const links = [study, ...p.links.map(projLink)].filter(Boolean).join('\n            ');
  return `      <article class="proj-card fi" data-d="${Math.min(i + 1, 5)}" id="project-${p.slug || p.id}">
        <div class="proj-media">${media}</div>
        <div class="proj-main">
          <div class="proj-top"><div class="proj-ico">${ic(p.icon)}</div><div class="proj-chips"><span class="proj-award">${p.award}</span>${p.private ? `<span class="proj-priv">${ui.privateRepo}</span>` : ''}</div></div>
          <div class="proj-body">
            <h3 class="proj-name">${p.name}</h3>
            <div class="proj-type">${p.type}</div>
            <p class="proj-desc">${p.desc}</p>
            <div class="proj-stack">${tags(p.stack)}</div>
            ${accordion}
            ${links ? `<div class="proj-links">${links}</div>` : ''}
          </div>
        </div>
      </article>`;
}

function certCard(x, i) {
  const logo = x.text
    ? `<div class="cert-logo text-logo" aria-hidden="true">${x.text}</div>`
    : `<div class="cert-logo"><img src="/assets/logos/${x.logo}.webp" alt="" width="46" height="46" loading="lazy" decoding="async" data-fb="${esc(x.fb)}"></div>`;
  const body = `${logo}
        <div><div class="cert-name">${x.name}</div><div class="cert-issuer">${x.issuer}</div><div class="cert-date">${x.date}</div>${x.valid ? `<div class="cert-valid">${x.valid}</div>` : ''}</div>`;
  return x.href
    ? `      <a class="cert-card fi" data-d="${i + 1}" href="${x.href}" target="_blank" rel="noopener noreferrer">
        ${body}
      </a>`
    : `      <div class="cert-card fi" data-d="${i + 1}">
        ${body}
      </div>`;
}

function personLd(ctx, page) {
  const { c } = ctx;
  const { site } = c;
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name,
    alternateName: ctx.lang === 'ar' ? 'Malik AlNajjar' : 'مالك النجار',
    jobTitle: strip(c.experience.roles[0].title),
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
}

export function homePage(ctx) {
  const { lang, c } = ctx;
  const { site, ui, hero, about, experience, leadership, projects, skills, certs, awards, contact } = c;
  const page = {
    isHome: true,
    path: paths.home(lang),
    otherPath: paths.home(lang === 'ar' ? 'en' : 'ar'),
    title: site.title,
    description: site.description,
    ogDescription: site.ogDescription,
    preload: `  <link rel="preload" as="image" href="/assets/profile-686.webp" imagesrcset="/assets/profile-400.webp 400w, /assets/profile-686.webp 686w" imagesizes="(max-width: 768px) 240px, 380px" type="image/webp" fetchpriority="high">\n`,
  };
  page.jsonLd = personLd(ctx, page);
  const social = (cls) => `<a href="${site.linkedin}" target="_blank" rel="noopener noreferrer" class="${cls}"${cls === 'soc' ? '' : ' title="LinkedIn" aria-label="LinkedIn"'}>${ic('linkedin')}${cls === 'soc' ? '\n        LinkedIn' : ''}</a>
      <a href="${site.github}" target="_blank" rel="noopener noreferrer" class="${cls}"${cls === 'soc' ? '' : ' title="GitHub" aria-label="GitHub"'}>${ic('github')}${cls === 'soc' ? '\n        GitHub' : ''}</a>`;

  return `${shellTop(ctx, page)}
<main id="main">
<!-- Hero -->
<section id="hero" aria-labelledby="hero-title">
  <div class="hero-inner">
    <div class="hero-content">
    <a href="#experience" class="coop-banner"><span class="coop-dot"></span> ${hero.banner} <span aria-hidden="true">${arrow(lang)}</span></a>
    <p class="hero-greeting">${hero.greeting}</p>
    <h1 class="hero-name" id="hero-title">${hero.name}</h1>
    <p class="hero-role">${hero.role}</p>
    <p class="hero-desc">${hero.desc}</p>
    <div class="hero-badges">
      ${hero.badges.map(([b, k]) => `<span class="badge badge-${k}">${b}</span>`).join('\n      ')}
    </div>
    <div class="hero-btns">
      <a href="#projects" class="btn btn-p hb-anim">${ic('arrow')} ${hero.work}</a>
      <a href="#contact" class="btn btn-s hb-anim">${ic('mail')} ${hero.touch}</a>
      <a href="${site.cv}" download class="btn btn-g hb-anim" id="heroCv">${ic('download')} ${ui.cv}</a>
    </div>
    <div class="hero-social">
      ${social('soc')}
      <a href="mailto:${site.email}" class="soc">${ic('mail')}
        ${ui.email}</a>
    </div>
    </div><!-- end hero-content -->
    <div class="hero-photo">
      <div class="photo-wrap">
        <div class="photo-ring"></div>
        <div class="photo-glow"></div>
        <picture>
          <source type="image/webp" srcset="/assets/profile-400.webp 400w, /assets/profile-686.webp 686w" sizes="(max-width: 768px) 240px, 380px">
          <img src="/profile.jpg" alt="${esc(hero.photoAlt)}" id="profile-img" width="686" height="686" fetchpriority="high" decoding="async">
        </picture>
        <div id="photo-fallback" class="photo-fallback" aria-hidden="true">MA</div>
      </div>
    </div>
  </div><!-- end hero-inner -->
  <div class="hero-stats">
    ${hero.stats.map((s) => `<div class="stat-box"><div class="stat-num">${s.num}</div><div class="stat-lbl">${s.label}</div></div>`).join('\n    ')}
  </div>
  <a href="#about" class="scroll-indicator" aria-label="${esc(ui.scrollDown)}">${ic('chevDown')}</a>
</section>

<!-- About -->
<section id="about" aria-labelledby="about-title">
  <div class="container">
${secHdr(about, 'about')}
    <div class="about-grid">
      <div class="about-text fi" data-d="1">
${about.paragraphs.map((p) => `        <p>${p}</p>`).join('\n')}
        <div class="highlights">
${about.highlights.map((h) => `          <div class="hl-card"><div class="hl-icon">${ic(h.icon)}</div><div class="hl-title">${h.title}</div><div class="hl-desc">${h.desc}</div></div>`).join('\n')}
        </div>
      </div>
    </div>
  </div>
</section>

<!-- Experience -->
<section id="experience" aria-labelledby="experience-title">
  <div class="container">
${secHdr(experience, 'experience')}
    <div class="exp-grid">
${experience.roles.map((r, i) => roleCard(ctx, r, i)).join('\n\n')}
    </div>
  </div>
</section>

<!-- Projects -->
<section id="projects" aria-labelledby="projects-title">
  <div class="container">
${secHdr(projects, 'projects')}
    <div class="proj-grid">
${projects.list.map((p, i) => projectCard(ctx, p, i)).join('\n\n')}
    </div>
  </div>
</section>

<!-- Skills -->
<section id="skills" aria-labelledby="skills-title">
  <div class="container">
${secHdr(skills, 'skills')}
    <div class="skills-grid">
${skills.cats.map((k, i) => `      <div class="skill-cat fi" data-d="${i + 1}">
        <div class="sk-hdr"><div class="sk-icon ${k.cls}">${ic(k.icon)}</div><h3 class="sk-title">${k.title}</h3></div>
        <div class="tech-tags tight">${tags(k.items, 'tt')}</div>
      </div>`).join('\n')}
    </div>
    <div class="sk-also fi" data-d="2">
      <span class="sk-also-label">${skills.alsoLabel}</span>
      <div class="tech-tags">${tags(skills.also, 'tt')}</div>
    </div>
  </div>
</section>

<!-- Certifications -->
<section id="certifications" aria-labelledby="certifications-title">
  <div class="container">
${secHdr(certs, 'certifications')}
    <div class="certs-grid">
${certs.groups.map((g) => `      <h3 class="cert-group-label">${g.label}</h3>
${g.items.map(certCard).join('\n')}`).join('\n\n')}
    </div>
  </div>
</section>

<!-- Leadership and volunteering -->
<section id="leadership" aria-labelledby="leadership-title">
  <div class="container">
${secHdr(leadership, 'leadership')}
    <div class="exp-grid">
${leadership.roles.map((r, i) => roleCard(ctx, r, i)).join('\n\n')}
    </div>
    <div class="vol fi" data-d="2">
      <span class="vol-title">${leadership.volTitle}</span>
      <ul class="vol-list">
${leadership.vol.map((v) => `        <li><span class="vol-name">${v.name}</span> · <span class="vol-desc">${v.desc}</span><span class="vol-date">${v.date}</span></li>`).join('\n')}
      </ul>
    </div>
  </div>
</section>

<!-- Awards -->
<section id="awards" aria-labelledby="awards-title">
  <div class="container">
${secHdr(awards, 'awards')}
    <div class="awards-grid">
${awards.list.map((a, i) => `      <div class="aw-card fi" data-d="${i + 1}"><div class="aw-icon">${ic(a.icon)}</div><div><h3 class="aw-title">${a.title}</h3><div class="aw-org">${a.org}</div><p class="aw-desc">${a.desc}</p><div class="aw-date">${a.date}</div></div></div>`).join('\n')}
    </div>
  </div>
</section>

<!-- Contact -->
<section id="contact" aria-labelledby="contact-title">
  <div class="container">
${secHdr(contact, 'contact')}
    <div class="contact-stack">
      <div class="contact-info fi" data-d="1">
        <h3>${contact.heading}</h3>
        <p>${contact.body}</p>
      </div>
      <div class="form-box fi" data-d="2">
        <h3>${contact.formTitle}</h3>
        <p class="sub">${contact.formSub}</p>
        <form id="cform" action="${site.formAction}" method="POST" data-sending="${esc(contact.sending)}" data-ok="${esc(contact.ok)}" data-fail="${esc(contact.fail)}">
          <div class="hp" aria-hidden="true"><label for="f-hp">${contact.honeypot}</label><input id="f-hp" type="text" name="_gotcha" tabindex="-1" autocomplete="off"></div>
          <div class="fg"><label for="f-name">${contact.name}</label><input id="f-name" name="name" type="text" autocomplete="name" placeholder="${esc(contact.namePh)}" required aria-describedby="e-name" data-err="${esc(contact.errName)}"><p class="fg-err" id="e-name" hidden></p></div>
          <div class="fg"><label for="f-email">${contact.emailLabel}</label><input id="f-email" name="email" type="email" autocomplete="email" dir="ltr" placeholder="your@email.com" required aria-describedby="e-email" data-err="${esc(contact.errEmail)}"><p class="fg-err" id="e-email" hidden></p></div>
          <div class="fg"><label for="f-msg">${contact.message}</label><textarea id="f-msg" name="message" placeholder="${esc(contact.messagePh)}" required aria-describedby="e-msg" data-err="${esc(contact.errMessage)}"></textarea><p class="fg-err" id="e-msg" hidden></p></div>
          <button type="submit" class="form-btn" id="fbtn">${contact.send} <span aria-hidden="true">${arrow(lang)}</span></button>
          <p id="fstatus" class="form-status" role="status" aria-live="polite"></p>
        </form>
      </div>
      <div class="clinks-icons fi" data-d="3">
        <a href="mailto:${site.email}" class="clink-icon" title="${site.email}" aria-label="${esc(ui.emailLabel)}">${ic('mail')}</a>
        ${social('clink-icon')}
      </div>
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
  const home = paths.home(lang);
  const figures = s.figures
    .map((f) => `      <figure class="cs-fig${f.narrow ? ' narrow' : ''}"><img src="${f.src}" width="${f.w}" height="${f.h}" loading="lazy" decoding="async" alt="${esc(f.alt)}"><figcaption>${f.caption}</figcaption></figure>`)
    .join('\n');
  const links = [
    ...p.links.map(projLink),
    p.private ? `<span class="proj-priv">${ui.privateRepo}</span>
        <a href="${home}#contact" class="proj-link">${ui.cs.askDemo} <span aria-hidden="true">${arrow(lang)}</span></a>` : '',
  ].filter(Boolean).join('\n        ');
  const others = c.projects.list.filter((x) => x.slug && x.slug !== p.slug);
  return `${shellTop(ctx, page)}
<main id="main" class="cs-page">
  <article class="container cs-wrap">
    <a class="cs-back" href="${home}#projects"><span aria-hidden="true">${lang === 'ar' ? '→' : '←'}</span> ${ui.cs.back}</a>
    <header class="cs-head">
      <p class="sec-tag">${ui.cs.eyebrow}</p>
      <h1 class="cs-h1">${p.name}</h1>
      <p class="cs-type">${p.type}</p>
      <div class="proj-chips"><span class="proj-award">${p.award}</span>${p.private ? `<span class="proj-priv">${ui.privateRepo}</span>` : ''}</div>
    </header>

    <section class="cs-sec" aria-labelledby="cs-problem">
      <h2 id="cs-problem">${ui.cs.problem}</h2>
      <p>${s.problem}</p>
    </section>

    <section class="cs-sec" aria-labelledby="cs-role">
      <h2 id="cs-role">${ui.cs.role}</h2>
${s.role.map((r) => `      <p>${r}</p>`).join('\n')}
    </section>

    <section class="cs-sec" aria-labelledby="cs-stack">
      <h2 id="cs-stack">${ui.cs.stack}</h2>
      <div class="proj-stack">${tags(p.stack)}</div>
    </section>

    <section class="cs-sec" aria-labelledby="cs-result">
      <h2 id="cs-result">${ui.cs.result}</h2>
      <p>${s.result}</p>
      <ul class="cs-stats">
${s.stats.map((x) => `        <li><span class="cs-num">${x.num}</span><span class="cs-lbl">${x.label}</span></li>`).join('\n')}
      </ul>
${s.note ? `      <p class="cs-note">${s.note}</p>\n` : ''}    </section>

    <section class="cs-sec" aria-labelledby="cs-shots">
      <h2 id="cs-shots">${s.figures.length ? ui.cs.shots : ui.cs.architecture}</h2>
${figures}
${p.flow ? `      <div class="cs-flow">${flowList(p.flow)}</div>` : ''}
    </section>

    <section class="cs-sec" aria-labelledby="cs-links">
      <h2 id="cs-links">${ui.cs.links}</h2>
      <div class="proj-links">
        ${links}
      </div>
    </section>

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
  const { c } = ctx;
  const { ui, notFound } = c;
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(ui.notFound.title)}</title>
  <meta name="robots" content="noindex">
  <link rel="icon" href="/favicon.ico" sizes="32x32">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="stylesheet" href="/styles.css">
</head>
<body class="nf">
  <div class="orb orb1"></div>
  <div class="orb orb2"></div>
  <a href="/" class="logo nf-logo" aria-label="MAN, Malik AlNajjar">MAN</a>
  <main class="nf-wrap">
    <div class="nf-code" aria-hidden="true">404</div>
    <div class="nf-label">${notFound.label}</div>
    <h1>${notFound.heading}</h1>
    <p>${notFound.body}</p>
    <a href="/" class="btn btn-p">${ic('home')} ${notFound.back}</a>
  </main>
</body>
</html>
`;
}
