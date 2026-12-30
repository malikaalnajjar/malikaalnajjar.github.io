// All the site's copy, English and Arabic side by side. Every translatable string is
// { en, ar }; the build picks one language per page. Plain strings (stack names,
// certificate names, links) are the same in both languages.
// Rules for the copy: no em dashes, and only facts Malik has supplied or that his own
// repositories record. The Arabic is written as Arabic, not translated line by line.

const t = (en, ar) => ({ en, ar });
const ext = (href, text) => `<a href="${href}" target="_blank" rel="noopener noreferrer">${text}</a>`;

export const site = {
  origin: 'https://malikalnajjar.com',
  email: 'malik-naj@hotmail.com',
  linkedin: 'https://linkedin.com/in/malik-alnajjar',
  github: 'https://github.com/malikaalnajjar',
  cv: '/Malik-AlNajjar-CV.pdf',
  updated: '2026-12-30', // sitemap lastmod and dateModified: change when the copy changes
  formAction: 'https://formspree.io/f/xpqgdlay',
  name: t('Malik AlNajjar', 'مالك النجار'),
  title: t('Malik AlNajjar - Software Engineer', 'مالك النجار - مهندس برمجيات'),
  description: t(
    'Malik AlNajjar, Software Engineer at MicroMobility and IT Co-op Trainee at Sela in Jeddah. Built and runs a booking platform with 13,000+ bookings, 99% made online. UBT Software Engineering graduate (GPA 4.97/5.0, First Class Honours), AWS DEA-C01 and SAA-C03 certified.',
    'مالك النجار، مهندس برمجيات في مايكروموبيليتي ومتدرب تعاوني في تقنية المعلومات لدى صلة في جدة. بنى ويشغّل منصة حجز تجاوزت 13,000 حجز، 99% منها عبر الإنترنت. خريج هندسة البرمجيات من جامعة الأعمال والتكنولوجيا (معدل 4.97/5.0 بمرتبة الشرف الأولى)، وحاصل على شهادتَي AWS DEA-C01 و SAA-C03.'
  ),
  ogDescription: t(
    'Software Engineer at MicroMobility and IT Co-op Trainee at Sela in Jeddah. Built and runs a booking platform with 13,000+ bookings, 99% made online. UBT First Class Honours (GPA 4.97/5.0), AWS certified.',
    'مهندس برمجيات في مايكروموبيليتي ومتدرب تعاوني في تقنية المعلومات لدى صلة في جدة. بنى ويشغّل منصة حجز تجاوزت 13,000 حجز، 99% منها عبر الإنترنت. مرتبة الشرف الأولى من جامعة الأعمال والتكنولوجيا (معدل 4.97/5.0)، ومعتمد من AWS.'
  ),
  ogImageAlt: t(
    'Malik AlNajjar, Software Engineer at MicroMobility and IT Co-op Trainee at Sela, Jeddah',
    'مالك النجار، مهندس برمجيات في مايكروموبيليتي ومتدرب تعاوني في تقنية المعلومات لدى صلة، جدة'
  ),
};

export const ui = {
  skip: t('Skip to content', 'تخطَّ إلى المحتوى'),
  nav: {
    work: t('Work', 'الأعمال'),
    experience: t('Experience', 'الخبرة'),
    about: t('About', 'نبذة'),
    contact: t('Contact', 'تواصل'),
  },
  mainNav: t('Main', 'الرئيسية'),
  cv: t('Download CV', 'تحميل السيرة الذاتية'),
  cvShort: t('CV', 'السيرة'),
  // the switch shows the OTHER language, written in that language
  langSwitch: t('العربية', 'English'),
  langSwitchLabel: t('التبديل إلى العربية', 'Switch to English'),
  theme: t('Toggle light or dark mode', 'تبديل الوضع الفاتح أو الداكن'),
  menuOpen: t('Open menu', 'فتح القائمة'),
  menuClose: t('Close menu', 'إغلاق القائمة'),
  privateRepo: t('Private repo, demo on request', 'مستودع خاص، وعرض تجريبي عند الطلب'),
  readCase: t('Read the case study', 'اقرأ دراسة الحالة'),
  email: t('Email', 'البريد'),
  footerCopy: t('Designed and built by Malik AlNajjar', 'صمّمه وبناه مالك النجار'),
  footerBuilt: t('Software Engineer · Jeddah, Saudi Arabia', 'مهندس برمجيات · جدة، السعودية'),
  cs: {
    back: t('All work', 'كل الأعمال'),
    eyebrow: t('Case study', 'دراسة حالة'),
    role: t('Role', 'الدور'),
    team: t('Team', 'الفريق'),
    when: t('When', 'الفترة'),
    status: t('Status', 'الحالة'),
    problem: t('The problem', 'المشكلة'),
    built: t('What I built', 'ما بنيتُه'),
    decisions: t('Decisions and trade-offs', 'القرارات والمفاضلات'),
    wrong: t('What went wrong, and the fix', 'ما الذي تعطّل، وكيف عولج'),
    stack: t('Stack', 'التقنيات'),
    result: t('Result', 'النتيجة'),
    shots: t('Screens', 'لقطات من النظام'),
    architecture: t('Architecture', 'البنية'),
    links: t('Links', 'الروابط'),
    askDemo: t('Ask for a demo', 'اطلب عرضاً تجريبياً'),
    next: t('More case studies', 'دراسات حالة أخرى'),
  },
  notFound: {
    title: t('Page not found | Malik AlNajjar', 'الصفحة غير موجودة | مالك النجار'),
  },
};

export const hero = {
  eyebrow: t('Software Engineer · Jeddah, Saudi Arabia', 'مهندس برمجيات · جدة، السعودية'),
  name: t('Malik AlNajjar', 'مالك النجار'),
  role: t('Full-Stack Development and Technical Project Management', 'تطوير الويب الشامل (Full-Stack) وإدارة المشاريع التقنية'),
  // lead + desc = the CV's professional summary
  lead: t(
    'Enthusiastic Software Engineer with practical experience in technology development, digital transformation and business operations.',
    'مهندس برمجيات شغوف، بخبرة عملية في تطوير التقنية والتحول الرقمي وعمليات الأعمال.'
  ),
  desc: t(
    "Engaging in a startup's early phase to establish business operations while designing and building its main website and booking platform to enhance customer experience and operational excellence. As a Co-op Trainee in a PIF-owned company, I experienced working in a corporate environment, contributing to the tech agenda on a bigger scale and sharpening my corporate communication and project management skills. First Class Honours graduate in Software Engineering (GPA <strong>4.97/5.00</strong>) with <strong>AWS</strong> and <strong>PMI CAPM</strong> certifications. Seeking an opportunity to challenge myself and build sustainable impact.",
    'أشارك في المرحلة المبكرة لشركة ناشئة في تأسيس عمليات الأعمال، مع تصميم وبناء موقعها الرئيسي ومنصة الحجز للارتقاء بتجربة العملاء والتميز التشغيلي. وبصفتي متدرباً تعاونياً في شركة مملوكة لصندوق الاستثمارات العامة، خضتُ تجربة العمل في بيئة مؤسسية، وأسهمتُ في الأجندة التقنية على نطاق أوسع، وصقلتُ مهاراتي في التواصل المؤسسي وإدارة المشاريع. خريج هندسة البرمجيات بمرتبة الشرف الأولى (معدل <strong>4.97/5.00</strong>)، وحاصل على شهادات <strong>AWS</strong> وشهادة <strong>PMI CAPM</strong>. أبحث عن فرصة أتحدى فيها نفسي وأصنع أثراً مستداماً.'
  ),
  caseCta: t('Read the case study', 'اقرأ دراسة الحالة'),
  photoAlt: t('Malik AlNajjar', 'مالك النجار'),
  stats: [
    { num: '13,000+', label: t('bookings on the platform', 'حجز على المنصة') },
    { num: '99%', label: t('of bookings made online', 'من الحجوزات عبر الإنترنت') },
    { num: '3,600+', label: t('automated tests gate every deployment', 'اختبار آلي قبل كل نشر') },
    { num: '94%', label: t('of 2,500+ ratings are 9 or 10 out of 10', 'من أكثر من 2,500 تقييم منحت 9 أو 10 من 10') },
  ],
  statsNote: t('Figures as of 18 Dec 2026.', 'الأرقام حتى 18 ديسمبر 2026.'),
};

// the words on the share image (scripts/make-images.mjs draws it)
export const og = {
  lead: t('Built and runs a booking platform with <strong>13,000+ bookings, 99% made online</strong>.', 'بنى ويشغّل منصة حجز <strong>تجاوزت 13,000 حجز، 99% منها عبر الإنترنت</strong>.'),
  foot: t('Software Engineer at MicroMobility · IT Co-op Trainee at Sela', 'مهندس برمجيات في مايكروموبيليتي · متدرب تعاوني في تقنية المعلومات لدى صلة'),
};

export const work = {
  title: t('Work', 'الأعمال'),
  sub: t('One platform in production, and the projects around it.', 'منصة واحدة قيد التشغيل الفعلي، ومشاريع أخرى إلى جانبها.'),
};

// the wording and the order follow the CV (Malik-AlNajjar-CV.pdf)
export const experience = {
  title: t('Experience', 'الخبرة'),
  roles: [
    {
      date: t('Jul 2026 to Present', 'يوليو 2026 إلى الآن'),
      title: t('IT Co-op Trainee', 'متدرب تعاوني في تقنية المعلومات'),
      org: t('Sela · Jeddah, KSA · IT, Enterprise Solutions and Product Development', 'صلة · جدة، السعودية · تقنية المعلومات وحلول المؤسسات وتطوير المنتجات'),
      intro: t('Engaged with the IT business unit to be onboarded in multiple departments across different functions, to understand their contribution to the wider organisation and how IT provides support to multiple business units.',
        'انضممتُ إلى وحدة تقنية المعلومات وتنقّلتُ بين عدة إدارات بمهام مختلفة، لأفهم إسهامها في المنظمة ككل وكيف تدعم تقنية المعلومات وحدات الأعمال المتعددة.'),
      bullets: [
        t('Assigned to Enterprise Business Solutions to oversee and manage software solutions across different teams while providing technical support.',
          'كُلّفتُ في إدارة حلول الأعمال المؤسسية بالإشراف على الحلول البرمجية وإدارتها لدى فرق مختلفة، مع تقديم الدعم التقني.'),
        t('Co-led the adoption and implementation of the Asana solution to enhance the project management process and ensure consistency across the organisation, working closely with the service provider to align on the implementation plan.',
          'شاركتُ في قيادة تبنّي نظام Asana وتطبيقه لتحسين إدارة المشاريع وضمان اتساقها على مستوى المنظمة، بالعمل عن قرب مع مزوّد الخدمة للتوافق على خطة التنفيذ.'),
        t('Engaged with the Product Development team to enhance alignment and the early adoption phase, leveraging SLAs to ensure effective business delivery.',
          'عملتُ مع فريق تطوير المنتجات على تعزيز التوافق ومرحلة التبنّي المبكر، بالاستفادة من اتفاقيات مستوى الخدمة (SLA) لضمان فاعلية التسليم.'),
        t('Built the frontend of the Expo Hub platform, packaged with Docker to ensure successful deployment, to centralise and enhance the vendor management process.',
          'بنيتُ الواجهة الأمامية لمنصة Expo Hub، وجهّزتُها بـ Docker لضمان نجاح نشرها، بهدف توحيد إدارة المورّدين في مكان واحد وتحسينها.'),
      ],
      tags: ['Astro', 'TypeScript', 'Docker', 'Asana'],
    },
    {
      date: t('Jun 2026 to Present', 'يونيو 2026 إلى الآن'),
      title: t('Software Engineer', 'مهندس برمجيات'),
      org: t('MicroMobility · Jeddah, KSA', 'مايكروموبيليتي · جدة، السعودية'),
      study: 'micromobility',
      intro: t('Onboarded to support the startup team in the early phase, contributing to different business areas from ideation to execution, focusing on the tech agenda to support the core business team.',
        'انضممتُ لدعم فريق الشركة الناشئة في مرحلتها المبكرة، وأسهمتُ في مجالات عمل مختلفة من الفكرة إلى التنفيذ، مع التركيز على الأجندة التقنية لدعم فريق الأعمال الأساسي.'),
      bullets: [
        t('Developed full-stack e-commerce to introduce a new sales point for the business, expanding customer reach.',
          'طوّرتُ متجراً إلكترونياً متكاملاً (Full-Stack) يضيف نقطة بيع جديدة للشركة ويوسّع وصولها إلى العملاء.'),
        t(`Developed and operated the ${ext('https://experiences.micromobility.sa/', 'booking platform')} and CRM solution, to be integrated with the ${ext('https://micromobility.sa/', 'main business website')}, to enhance customer experience and business intelligence.`,
          `طوّرتُ ${ext('https://experiences.micromobility.sa/', 'منصة الحجز')} ونظام إدارة علاقات العملاء (CRM) وشغّلتُهما، ليتكاملا مع ${ext('https://micromobility.sa/', 'الموقع الرئيسي للشركة')}، للارتقاء بتجربة العملاء وذكاء الأعمال.`),
        t('Protected customer data, ensuring compliance with SDAIA regulations.',
          'عملتُ على حماية بيانات العملاء بما يضمن الالتزام بلوائح الهيئة السعودية للبيانات والذكاء الاصطناعي (سدايا).'),
        t('Developed a fleet management system to ensure effective operations and support data-driven decision-making.',
          'طوّرتُ نظاماً لإدارة الأسطول يضمن فاعلية العمليات ويدعم اتخاذ القرار المبني على البيانات.'),
        t('Worked closely with leadership to build the business plan, strategy and prioritisation criteria to assess different business opportunities, building business acumen.',
          'عملتُ عن قرب مع القيادة على بناء خطة العمل والاستراتيجية ومعايير ترتيب الأولويات لتقييم فرص الأعمال المختلفة، ما نمّى حسّي التجاري.'),
      ],
      tags: ['Supabase', 'PostgreSQL', 'JavaScript', 'Next.js', 'React', 'Cloudflare', 'Playwright'],
    },
  ],
};

export const leadership = {
  title: t('Leadership and volunteering', 'القيادة والتطوع'),
  roles: [
    {
      date: t('Oct 2025 to Jun 2026', 'أكتوبر 2025 إلى يونيو 2026'),
      title: t('Outreach Team Leader', 'قائد فريق التواصل المجتمعي'),
      org: t('Google Developer Groups on Campus · UBT', 'مجموعات مطوري Google في الجامعات · جامعة الأعمال والتكنولوجيا'),
      bullets: [
        t('Led a 5-member outreach team organising cloud, data and AI workshops on campus.', 'قدتُ فريقاً من 5 أعضاء نظّم ورشاً في السحابة والبيانات والذكاء الاصطناعي داخل الحرم الجامعي.'),
        t('100+ students reached across sessions; grew per-session attendance by 40%+.', 'استفاد من الجلسات أكثر من 100 طالب، وزاد الحضور في الجلسة الواحدة بأكثر من 40%.'),
      ],
    },
    {
      date: t('Feb to Dec 2025', 'فبراير إلى ديسمبر 2025'),
      title: t('Vice Chair and Treasurer', 'نائب الرئيس وأمين الصندوق'),
      org: t('ACM Student Chapter · UBT', 'فرع ACM الطلابي · جامعة الأعمال والتكنولوجيا'),
      bullets: [
        t('Managed a SAR 5,000 annual budget with zero overruns across the full year.', 'أدرتُ ميزانية سنوية قدرها 5,000 ريال دون أي تجاوز طوال العام.'),
        t('Delivered 3 to 5 technical events per cycle (hackathons, cloud workshops, coding competitions) with 30+ participants per event.', 'نظّمنا من 3 إلى 5 فعاليات تقنية في كل دورة (هاكاثونات وورش سحابية ومسابقات برمجة) بأكثر من 30 مشاركاً في الفعالية.'),
      ],
    },
    {
      date: t('Jan 2026 to Present', 'يناير 2026 إلى الآن'),
      title: t('Rights Protection Volunteer', 'متطوع في حماية الحقوق'),
      org: t('AFC Local Organising Committee · KSA', 'اللجنة المنظمة المحلية للاتحاد الآسيوي لكرة القدم · السعودية'),
      bullets: [
        t('Protected AFC intellectual property and broadcast rights at the AFC Champions League Elite Finals (Apr 2026). Also volunteered at the AFC U-23 Asian Cup (brand protection, Jan 2026), the AFC U-17 Asian Cup (May 2026) and the Khaleeji Cup (Sep 2026).',
          'عملتُ على حماية الملكية الفكرية وحقوق البث للاتحاد الآسيوي لكرة القدم في نهائيات دوري أبطال آسيا للنخبة (أبريل 2026). وتطوعتُ كذلك في كأس آسيا تحت 23 عاماً (حماية العلامة التجارية، يناير 2026)، وكأس آسيا تحت 17 عاماً (مايو 2026)، وكأس الخليج (سبتمبر 2026).'),
      ],
    },
  ],
  volTitle: t('Also volunteered at', 'وتطوعتُ أيضاً في'),
  vol: [
    { name: t('Falling Walls Foundation', 'مؤسسة Falling Walls'), desc: t('global innovation event', 'فعالية ابتكار عالمية'), date: t('Sep 2025', 'سبتمبر 2025') },
    { name: t('APCG 2026', 'مؤتمر APCG 2026'), desc: t('international conference hosted at UBT', 'مؤتمر دولي استضافته جامعة الأعمال والتكنولوجيا'), date: t('Feb 2026', 'فبراير 2026') },
  ],
};

const flow = (label, rows) => ({ label, rows: rows.map(([role, node]) => ({ role, node })) });

export const projects = {
  list: [
    {
      slug: 'micromobility',
      featured: true,
      shot: { src: t('/mm-app.webp', '/mm-app-ar.webp'), w: 1600, h: 1000, alt: t('MicroMobility booking app on a large screen: the home page, with a countdown to the Saudi Arabia T100 triathlon, the rider\'s next ride and the list of experiences', 'تطبيق حجز مايكروموبيليتي على شاشة كبيرة: الصفحة الرئيسية، وفيها عدّ تنازلي لسباق T100 السعودية والجولة القادمة للراكب وقائمة التجارب') },
      award: t('Live in production', 'قيد التشغيل الفعلي'),
      live: true,
      name: t('MicroMobility Platform', 'منصة مايكروموبيليتي'),
      short: t('MicroMobility Platform', 'منصة مايكروموبيليتي'),
      type: t('Booking, check-in and point-of-sale platform · PWA', 'منصة حجز وتسجيل حضور ونقاط بيع · تطبيق ويب تقدمي'),
      desc: t(
        "The platform behind MicroMobility's rides and events in Jeddah. Riders book in 10 languages and get Apple and Google Wallet passes; staff run check-in, sales, inventory, refunds and reports from their own phones, in sync in real time. I built it alone and run it in production.",
        'المنصة التي تدير رحلات مايكروموبيليتي وفعالياتها في جدة. يحجز الدرّاجون بعشر لغات ويحصلون على بطاقات Apple Wallet و Google Wallet، ويدير الموظفون تسجيل الحضور والمبيعات والمخزون والاسترداد والتقارير من هواتفهم مع مزامنة لحظية. بنيتُها بمفردي وأشغّلها فعلياً.'
      ),
      cardStats: [
        { num: '99%', label: t('of 13,000+ bookings made online', 'من أكثر من 13,000 حجز عبر الإنترنت') },
        { num: '230+', label: t('PostgreSQL tables, all with row-level security', 'جدول PostgreSQL، جميعها بأمان على مستوى الصف') },
        { num: '10', label: t('languages for riders', 'لغات للدرّاجين') },
      ],
      stack: ['Supabase', 'PostgreSQL', 'JavaScript', 'PWA', 'Cloudflare Pages', 'Playwright', 'GitHub Actions'],
      links: [{ href: 'https://experiences.micromobility.sa/', icon: 'external', label: t('Open the live platform', 'زيارة المنصة') }],
      study: {
        description: t(
          'Case study: the booking, check-in and point-of-sale platform Malik AlNajjar built alone and operates for MicroMobility in Jeddah. 99% of 13,000+ bookings are made online.',
          'دراسة حالة: منصة الحجز وتسجيل الحضور ونقاط البيع التي بناها مالك النجار بمفرده ويشغّلها لمايكروموبيليتي في جدة. تجاوزت الحجوزات 13,000 حجز، 99% منها عبر الإنترنت.'
        ),
        summary: {
          role: t('Software Engineer: design, build, testing, deployment and on-site operations', 'مهندس برمجيات: التصميم والبناء والاختبار والنشر والتشغيل الميداني'),
          team: t('Built alone', 'بنيتُها بمفردي'),
          when: t('Jun 2026 to present', 'يونيو 2026 إلى الآن'),
          status: t('Live at experiences.micromobility.sa', 'تعمل على experiences.micromobility.sa'),
        },
        problem: t(
          'Replace paper queues at a real rental operation: bookings, waivers, check-in and payments on busy ride nights, across several staff phones at once, with customer data locked down.',
          'كان المطلوب الاستغناء عن الطوابير الورقية في عملية تأجير حقيقية: حجوزات وإقرارات وتسجيل حضور ومدفوعات في ليالي الرحلات المزدحمة، على عدة هواتف للموظفين في الوقت نفسه، مع حماية صارمة لبيانات العملاء.'
        ),
        role: [
          t('One progressive web app serves both sides. Riders pick a session, sign the waiver, book and receive an Apple or Google Wallet pass, in any of 10 languages. Staff sign in to the same app and run check-in, point of sale, inventory, refunds and reports from their own phones, and every phone sees a change as it happens.',
            'تطبيق ويب تقدمي واحد يخدم الطرفين. يختار الدرّاج الجلسة ويوقّع الإقرار ويحجز ثم يحصل على بطاقة Apple Wallet أو Google Wallet، بأي لغة من عشر لغات. ويدخل الموظفون إلى التطبيق نفسه ليديروا تسجيل الحضور ونقاط البيع والمخزون والاسترداد والتقارير من هواتفهم، ويظهر كل تغيير على جميع الهواتف لحظة حدوثه.'),
          t("I also built the cycling community's membership, Saturday Ride booking and blood donation registration flows, and I lead on-site operations at the Jeddah Corniche Circuit (JCC) Open Sports Day twice a week, with 8 staff serving 500+ customers a day. I use what I build, next to the people it is built for.",
            'وبنيتُ كذلك مسارات عضوية مجتمع الدراجات وحجز رحلة السبت والتسجيل في التبرع بالدم. وأقود العمليات الميدانية في اليوم الرياضي المفتوح بحلبة كورنيش جدة مرتين أسبوعياً، مع 8 موظفين يخدمون أكثر من 500 عميل في اليوم، فأستخدم ما أبنيه إلى جانب من بُني لأجلهم.'),
        ],
        decisions: [
          {
            title: t('One vanilla JavaScript app, no framework', 'تطبيق واحد بلغة JavaScript دون إطار عمل'),
            text: t('The app is plain JavaScript on Supabase, minified by a build script I wrote. Staff code is split into its own file so riders never download it, and the build fails if the rider page passes 250 KB gzipped. The cost: buttons call functions by name, so a misspelt name would only fail at tap time. The build now checks every handler name and fails first.',
              'التطبيق مكتوب بلغة JavaScript مباشرة على Supabase، ويصغّره سكربت بناء كتبتُه بنفسي. شيفرة الموظفين مفصولة في ملف مستقل فلا يحمّلها الدرّاج، ويفشل البناء إذا تجاوزت صفحة الدرّاج 250 كيلوبايت بعد الضغط. والثمن: الأزرار تستدعي الدوال بأسمائها، فالخطأ الإملائي في الاسم لا يظهر إلا عند الضغط. لذلك صار البناء يفحص اسم كل دالة ويفشل قبل ذلك.'),
          },
          {
            title: t('The database enforces access, not the app', 'قاعدة البيانات هي التي تفرض الصلاحيات، لا التطبيق'),
            text: t('Every table has row-level security. Riders never read tables directly: they call database functions that check a token, and the public queue is a view with no personal data. Customer records are staff-only. The cost: every new rider-side write needs its own function and migration.',
              'كل جدول محمي بسياسات أمان على مستوى الصف. الدرّاج لا يقرأ الجداول مباشرة، بل يستدعي دوال في قاعدة البيانات تتحقق من رمز خاص به، وقائمة الانتظار العامة عرضٌ (view) خالٍ من البيانات الشخصية. أما سجلات العملاء فللموظفين فقط. والثمن: كل عملية كتابة جديدة من جهة الدرّاج تحتاج إلى دالة وترحيل خاصَّين بها.'),
          },
          {
            title: t('Tests cannot reach production', 'الاختبارات لا تستطيع الوصول إلى بيانات التشغيل'),
            text: t('The 3,600+ Playwright tests run against a stubbed database. The test configuration makes the real database host fail to resolve, so a test page that forgets its stub fails at once and never touches customer data.',
              'تعمل اختبارات Playwright، وهي أكثر من 3,600 اختبار، على قاعدة بيانات محاكاة. وإعدادات الاختبار تمنع الوصول إلى عنوان قاعدة البيانات الحقيقية، فأي صفحة اختبار بلا محاكاة تفشل فوراً ولا تلمس بيانات العملاء أبداً.'),
          },
          {
            title: t('CI is the only way to deploy', 'النشر لا يتم إلا عبر CI'),
            text: t('A push to main runs lint, type and translation checks, a build freshness check and the full test suite. Only a green run uploads to Cloudflare; a red run ships nothing.',
              'كل دفع إلى الفرع الرئيسي يشغّل فحوص الصياغة والأنواع والترجمة، وفحص تطابق البناء، ثم مجموعة الاختبارات كاملة. ولا يُرفع شيء إلى Cloudflare إلا إذا نجح كل ذلك.'),
          },
          {
            title: t('Open tabs learn about a deployment', 'الصفحات المفتوحة تعلم بالنشر الجديد'),
            text: t('Staff phones keep the app open for hours. The service worker serves the saved page first for speed, checks for a new version every hour, and shows a refresh bar when one is ready.',
              'تبقى هواتف الموظفين على التطبيق ساعات طويلة. يعرض عامل الخدمة النسخة المحفوظة أولاً لسرعة الفتح، ويتحقق من وجود نسخة جديدة كل ساعة، ثم يُظهر شريط تحديث حين تجهز.'),
          },
        ],
        wrong: t(
          'In September 2026 staff could not add riders for three days. I had re-created a database function from its stored body, which silently dropped the attribute that lets it run with elevated rights. I restored it, then wrote a drift check that runs after any migration touching a function and prints one row for every function whose attributes changed.',
          'في سبتمبر 2026 تعذّر على الموظفين إضافة الدرّاجين ثلاثة أيام. كنتُ قد أعدتُ إنشاء دالة في قاعدة البيانات من نصها المخزّن، فسقطت دون تنبيه الخاصيةُ التي تجعلها تعمل بصلاحيات أعلى. أعدتُ الخاصية، ثم كتبتُ فحصاً يعمل بعد كل ترحيل يمسّ دالة، ويطبع سطراً لكل دالة تغيّرت خصائصها.'
        ),
        result: t(
          'The platform replaced paper queues, and almost every booking is now made online. Every bike and locker is linked to its customer with a QR code and number system across 150+ bikes.',
          'حلّت المنصة محل الطوابير الورقية، وصارت الحجوزات كلها تقريباً تتم عبر الإنترنت. وكل دراجة وخزانة مرتبطة بعميلها بنظام رموز QR وأرقام يشمل أكثر من 150 دراجة.'
        ),
        stats: [
          { num: '99%', label: t('of 13,000+ bookings are made online', 'من أكثر من 13,000 حجز تتم عبر الإنترنت') },
          { num: t('Almost 5x', 'نحو 5 أضعاف'), label: t('monthly bookings, July to November', 'الحجوزات الشهرية بين يوليو ونوفمبر') },
          { num: '94%', label: t('of 2,500+ ratings are 9 or 10 out of 10', 'من أكثر من 2,500 تقييم منحت 9 أو 10 من 10') },
          { num: '46%', label: t('of 2,800 riders came back for another ride', 'من 2,800 درّاج عادوا لرحلة أخرى') },
          { num: '230+', label: t('PostgreSQL tables, all with row-level security', 'جدول PostgreSQL، جميعها بأمان على مستوى الصف') },
          { num: '3,600+', label: t('automated Playwright tests gate every deployment', 'اختبار Playwright آلي قبل كل نشر') },
          { num: '1,000+', label: t('community membership applications', 'طلب عضوية في المجتمع') },
          { num: '3,200+', label: t('check-ins across 82 community rides and events', 'تسجيل حضور في 82 رحلة وفعالية مجتمعية') },
        ],
        note: t('Figures as of 18 Dec 2026.', 'الأرقام حتى 18 ديسمبر 2026.'),
        figures: [
          { src: '/assets/work/mm-ride-en.webp', w: 585, h: 996, narrow: true, alt: t('MicroMobility app, booking step 1 of 3: choose your ride, with dates, times and the ride level', 'تطبيق مايكروموبيليتي، الخطوة 1 من 3 في الحجز: اختيار الجولة، مع التواريخ والأوقات ومستوى الجولة'), caption: t('Booking, step 1 of 3', 'الحجز، الخطوة 1 من 3') },
          { src: '/assets/work/mm-ticket-en.webp', w: 585, h: 996, narrow: true, alt: t('MicroMobility app, Bookings tab: a ticket for the Saturday Social Ride awaiting approval', 'تطبيق مايكروموبيليتي، تبويب الحجوزات: تذكرة جولة السبت الاجتماعية بانتظار الموافقة'), caption: t('A rider\'s ticket', 'تذكرة الراكب') },
          { src: '/assets/work/mm-ride-ar.webp', w: 585, h: 996, narrow: true, alt: t('The same booking step in Arabic, laid out right to left', 'خطوة الحجز نفسها بالعربية، من اليمين إلى اليسار'), caption: t('The same step in Arabic', 'الخطوة نفسها بالعربية') },
        ],
      },
    },
    {
      slug: 'sadeed',
      flow: flow(t('Sadeed architecture', 'بنية سديد'), [
        [t('Capture', 'الالتقاط'), t('Chrome extension', 'إضافة Chrome')],
        [t('Layer 1', 'الطبقة 1'), t('Great Expectations · 27 rules', 'Great Expectations · 27 قاعدة')],
        [t('Layer 2', 'الطبقة 2'), 'One-Class SVM'],
        [t('Layer 3', 'الطبقة 3'), t('Local LLM via Ollama', 'نموذج لغوي محلي عبر Ollama')],
        [t('Cache', 'التخزين المؤقت'), 'Redis'],
      ]),
      award: t('GASTAT Hackathon national finalist', 'متأهل لنهائيات هاكاثون الهيئة العامة للإحصاء'),
      name: 'Sadeed / <span lang="ar">سديد</span>',
      short: t('Sadeed', 'سديد'),
      type: t('Data quality checks for field surveys', 'ضبط جودة بيانات المسوح الميدانية'),
      desc: t(
        'A browser extension that checks GASTAT field-survey records as they are typed and flags contradictions rigid rules miss, such as a 19-year-old "general manager". Three layers: business rules, a One-Class SVM, and a local LLM that confirms and explains. No data leaves the network.',
        'إضافة متصفح تتحقق من سجلات مسوح الهيئة العامة للإحصاء الميدانية أثناء إدخالها، وتكشف تناقضات لا تلتقطها القواعد الجامدة، مثل شاب عمره 19 سنة مسمّاه "مدير عام". ثلاث طبقات: قواعد العمل، ثم نموذج One-Class SVM، ثم نموذج لغوي محلي يؤكد ويشرح. ولا تخرج أي بيانات من الشبكة.'
      ),
      stack: ['FastAPI', 'Redis', 'Great Expectations', 'One-Class SVM', 'Ollama', 'Docker', 'Chrome Extension'],
      links: [{ href: 'https://github.com/malikaalnajjar/Sadeed_GAStat_Hackathon', icon: 'github', label: t('View on GitHub', 'المستودع على GitHub') }],
      study: {
        description: t(
          'Case study: Sadeed, a real-time data quality guard for GASTAT field surveys. On 400 test records, detection rose from 23% with rules alone to 87.5% at over 97% precision, with no data leaving the government network.',
          'دراسة حالة: سديد، نظام لحظي لضبط جودة بيانات مسوح الهيئة العامة للإحصاء الميدانية. في اختبار على 400 سجل ارتفع الاكتشاف من 23% بالقواعد وحدها إلى 87.5% بدقة تتجاوز 97%، دون خروج أي بيانات من الشبكة الحكومية.'
        ),
        summary: {
          role: t('Design, backend, models and the browser extension', 'التصميم والخلفية والنماذج وإضافة المتصفح'),
          team: t('Built alone', 'بنيتُه بمفردي'),
          when: t('2026, GASTAT Hackathon', '2026، هاكاثون الهيئة العامة للإحصاء'),
          status: t('National finalist · public repository', 'متأهل للنهائيات الوطنية · المستودع عام'),
        },
        problem: t(
          'Field surveys collect semantic contradictions rigid rule systems cannot see: a 19-year-old "general manager", a respondent with no job but a 12,000 SAR monthly income, work experience exceeding the respondent\'s age. Unreliable records reach the data warehouse and are only discovered when re-collection is already expensive.',
          'تظهر في المسوح الميدانية تناقضات دلالية لا تكتشفها القواعد الجامدة: شاب عمره 19 سنة مسمّاه "مدير عام"، ومستجيب بلا عمل دخله 12,000 ريال شهرياً، وخبرة عملية تتجاوز عمر صاحبها. فتصل السجلات غير الموثوقة إلى مستودع البيانات، ولا يُكتشف الخلل إلا حين تصبح إعادة الجمع مكلفة.'
        ),
        role: [
          t('A Chrome extension scans the survey form as it is filled in and marks each field clean or suspect, with a reason. Behind it, a FastAPI service runs each record through three layers: 27 business rules in Great Expectations, a One-Class SVM trained on what normal records look like, and a local LLM served by Ollama that confirms a flag and explains it in a sentence.',
            'إضافة Chrome تفحص استمارة المسح أثناء تعبئتها وتعلّم كل حقل بأنه سليم أو مشتبه به، مع ذكر السبب. وخلفها خدمة FastAPI تمرّر كل سجل على ثلاث طبقات: 27 قاعدة عمل في Great Expectations، ونموذج One-Class SVM تدرّب على شكل السجلات السليمة، ونموذج لغوي محلي يعمل عبر Ollama يؤكد الاشتباه ويشرحه في جملة.'),
          t('The rules and the SVM run together first. The LLM is called only when one of them flags a record, so most records cost almost nothing. Everything runs locally in Docker: no API keys and no outside calls.',
            'تعمل القواعد ونموذج SVM معاً أولاً، ولا يُستدعى النموذج اللغوي إلا إذا اشتبه أحدهما في السجل، فمعظم السجلات تمرّ بتكلفة شبه معدومة. وكل شيء يعمل محلياً داخل Docker: بلا مفاتيح API وبلا اتصال خارجي.'),
        ],
        decisions: [
          {
            title: t('Rules before machine learning', 'القواعد قبل تعلم الآلة'),
            text: t('The biggest single gain came from eight cross-field rules, such as salary floors and caps by education level. On a 300-record test they lifted F1 from 0.744 to 0.871. A few lines of domain knowledge beat weeks of prompt work.',
              'أكبر تحسّن منفرد جاء من ثماني قواعد تربط بين الحقول، مثل الحد الأدنى والأعلى للراتب بحسب المستوى التعليمي. في اختبار على 300 سجل رفعت هذه القواعد F1 من 0.744 إلى 0.871. بضعة أسطر من معرفة المجال تفوّقت على أسابيع من ضبط التعليمات.'),
          },
          {
            title: t('The LLM confirms, it does not classify', 'النموذج اللغوي يؤكد ولا يصنّف'),
            text: t('Asking a small local model to judge every record from scratch gave poor recall. I changed its job to reviewing records the first two layers had already flagged, which is a shorter prompt and an easier question. Rule violations are treated as ground truth and the LLM cannot overrule them.',
              'حين طلبتُ من نموذج محلي صغير أن يحكم على كل سجل من الصفر كانت نتائجه ضعيفة. فغيّرتُ مهمته إلى مراجعة السجلات التي اشتبهت فيها الطبقتان الأوليان، وهي تعليمات أقصر وسؤال أسهل. أما مخالفات القواعد فتُعدّ حقيقة ثابتة ولا يستطيع النموذج نقضها.'),
          },
          {
            title: t('A neutral prompt, after the model agreed with everything', 'تعليمات محايدة، بعدما وافق النموذج على كل شيء'),
            text: t('My first confirmation prompt said the record had "already been flagged", and the model then confirmed every record, including all 200 normal ones in a 400-record test. Rewriting the prompt to say that flags are often false alarms cut its false positives by two thirds.',
              'كانت تعليماتي الأولى تقول إن السجل "سبق الاشتباه فيه"، فأكّد النموذج كل السجلات، ومنها 200 سجل سليم في اختبار من 400 سجل. وبعدما أعدتُ صياغة التعليمات لتذكر أن الاشتباه كثيراً ما يكون إنذاراً كاذباً، انخفضت إنذاراته الكاذبة بمقدار الثلثين.'),
          },
          {
            title: t('Explanations in English, for now', 'الشرح بالإنجليزية في الوقت الحالي'),
            text: t("I tried Arabic explanations from a 7B model. They were rough and sometimes pointed at the wrong field, which is worse than no explanation, so explanations are in English. Dropping the separate explain call also halved the LLM time per record.",
              'جرّبتُ أن يشرح نموذج بحجم 7B بالعربية، فجاء الشرح ركيكاً وأشار أحياناً إلى الحقل الخطأ، وهذا أسوأ من غياب الشرح. لذلك يصدر الشرح بالإنجليزية. وإلغاء طلب الشرح المنفصل اختصر أيضاً زمن النموذج اللغوي لكل سجل إلى النصف.'),
          },
        ],
        wrong: t(
          'My first evaluation looked excellent: F1 0.970. It was misleading. The real records were scored against the same rules used to label them, and the handful of synthetic anomalies matched my own examples. I built independent tests of 300 and 400 generated records across 10 anomaly types, and the honest picture was F1 0.744, with four in ten anomalies slipping through. Every number on this page comes from those larger tests or from the 70 real records.',
          'بدا تقييمي الأول ممتازاً: F1 بلغ 0.970. لكنه كان مضلِّلاً. فالسجلات الحقيقية قيست بالقواعد نفسها التي صُنّفت بها، والحالات الشاذة المصطنعة القليلة كانت تشبه أمثلتي. فبنيتُ اختبارين مستقلين من 300 و400 سجل مولَّد تغطي 10 أنواع من الشذوذ، فظهرت الصورة الصادقة: F1 يساوي 0.744، وأربع حالات شاذة من كل عشر تمرّ دون اكتشاف. وكل رقم في هذه الصفحة مأخوذ من هذين الاختبارين الأكبر أو من السجلات الحقيقية السبعين.'
        ),
        result: t(
          'On 400 generated records (200 normal, 200 anomalous, 10 anomaly types), rules alone caught 23% of anomalies (F1 0.374). Rules plus the SVM caught 87.5% at over 97% precision, with 4 false positives. On 70 real Labour Force Survey records, 19 of them anomalous, the full pipeline scored F1 0.829. Sadeed reached the national finals of the GASTAT Hackathon.',
          'في اختبار على 400 سجل مولَّد (200 سليم و200 شاذ، تغطي 10 أنواع من الشذوذ) اكتشفت القواعد وحدها 23% من الحالات الشاذة (F1 = 0.374). واكتشفت القواعد مع نموذج SVM نسبة 87.5% بدقة تتجاوز 97% وبأربعة إنذارات كاذبة فقط. وعلى 70 سجلاً حقيقياً من مسح القوى العاملة، منها 19 سجلاً شاذاً، حقق النظام كاملاً F1 = 0.829. وتأهل سديد للنهائيات الوطنية في هاكاثون الهيئة العامة للإحصاء.'
        ),
        stats: [
          { num: '87.5%', label: t('of anomalies caught on 400 test records, up from 23% with rules alone', 'من الحالات الشاذة في اختبار 400 سجل، ارتفاعاً من 23% بالقواعد وحدها') },
          { num: '0.829', label: t('F1 on 70 real Labour Force Survey records', 'F1 على 70 سجلاً حقيقياً من مسح القوى العاملة') },
          { num: '97%+', label: t('precision, with 4 false positives in 400 records', 'دقة، مع 4 إنذارات كاذبة في 400 سجل') },
          { num: t('Zero', 'صفر'), label: t('data leaving the government network', 'بيانات تغادر الشبكة الحكومية') },
        ],
        figures: [],
      },
    },
    {
      slug: 'auj',
      flow: flow(t('AUJ architecture', 'بنية أوج'), [
        [t('Edge', 'الطرف'), t('ESP32-S3 · load cell + camera', 'ESP32-S3 · خلية وزن وكاميرا')],
        [t('Transport', 'النقل'), t('MQTT events · HTTP clips', 'أحداث MQTT · مقاطع عبر HTTP')],
        [t('Hub', 'الخادم المحلي'), 'FastAPI · PostgreSQL 16'],
        [t('ML', 'تعلم الآلة'), t('YOLOv12n · LightGBM · pricing rules', 'YOLOv12n · LightGBM · قواعد التسعير')],
        [t('Dashboard', 'لوحة التحكم'), t('React · live WebSocket', 'React · اتصال WebSocket مباشر')],
      ]),
      award: t('Senior capstone 2025-26', 'مشروع التخرج 2025-26'),
      private: true,
      name: 'AUJ / <span lang="ar">أوج</span>',
      short: t('AUJ', 'أوج'),
      type: t('Smart retail shelf system', 'نظام أرفف تجزئة ذكي'),
      desc: t(
        'A dual-sensor smart shelf for small retailers. A load cell and camera on an ESP32-S3 report every pick to a local FastAPI and PostgreSQL hub, which checks it with a vision model, forecasts demand and reprices within a ±15% band. Fully offline, no personal data, 80 SAR per shelf.',
        'رف ذكي بحسّاسَين لمتاجر التجزئة الصغيرة. خلية وزن وكاميرا على ESP32-S3 تبلّغان عن كل عملية التقاط إلى خادم محلي يعمل بـ FastAPI و PostgreSQL، فيتحقق منها بنموذج رؤية حاسوبية، ويتنبأ بالطلب، ويعدّل الأسعار ضمن نطاق ±15%. يعمل دون اتصال بالإنترنت، ودون أي بيانات شخصية، وبتكلفة 80 ريالاً للرف.'
      ),
      stack: ['ESP32-S3', 'MQTT', 'PostgreSQL', 'FastAPI', 'LightGBM', 'YOLOv12', 'ByteTrack', 'WebSocket', 'React'],
      links: [],
      study: {
        description: t(
          'Case study: AUJ, a smart retail shelf for small retailers. ESP32-S3 load cell and camera, FastAPI and PostgreSQL hub, YOLOv12n and LightGBM, fully offline, 143 integration tests.',
          'دراسة حالة: أوج، رف تجزئة ذكي للمتاجر الصغيرة. خلية وزن وكاميرا على ESP32-S3، وخادم محلي بـ FastAPI و PostgreSQL، ونماذج YOLOv12n و LightGBM، يعمل دون اتصال، مع 143 اختبار تكامل.'
        ),
        summary: {
          role: t('Firmware, hub, models and dashboard', 'البرمجيات المدمجة والخادم المحلي والنماذج ولوحة التحكم'),
          when: t('2025-26, senior capstone at UBT', '2025-26، مشروع التخرج في جامعة الأعمال والتكنولوجيا'),
          status: t('Demo rig · private repository', 'نموذج عرض · المستودع خاص'),
        },
        problem: t(
          'Give a small Saudi retailer real-time shelf visibility: live inventory, customer behaviour, demand forecasts, and dynamic pricing, on commodity hardware, fully offline, with zero personally identifying data (PDPL-aligned) and an 80 SAR per-shelf budget.',
          'كان الهدف أن يرى صاحب متجر صغير في السعودية حالة رفوفه لحظة بلحظة: مخزون حي، وسلوك العملاء، وتوقعات الطلب، وتسعير متغيّر، بمكوّنات منخفضة التكلفة ومتوفرة، ودون اتصال بالإنترنت، ودون أي بيانات تعرّف بالأشخاص (بما يوافق نظام حماية البيانات الشخصية)، وبميزانية 80 ريالاً للرف.'
        ),
        role: [
          t('AUJ is my senior capstone at UBT (2025-26). I developed a smart shelf that lets small retailers track stock in real time, fully offline.',
            'أوج هو مشروع تخرجي في جامعة الأعمال والتكنولوجيا (2025-26). طوّرتُ فيه رفاً ذكياً يتيح للمتاجر الصغيرة متابعة المخزون لحظياً ودون اتصال بالإنترنت.'),
          t('Each shelf pairs a 10 Hz load cell running a four-state state machine with a camera: confirmed events publish over MQTT while an 8-frame clip uploads over HTTP. The local hub (FastAPI and PostgreSQL 16) cross-checks the weight change against a fine-tuned YOLOv12n verifier, with a frame-difference fallback. It tracks aisle behaviour with ByteTrack using temporary IDs only, forecasts demand with LightGBM quantile models trained on the M5 dataset, and reprices daily through five rules in strict precedence inside a ±15% band.',
            'يجمع كل رف خلية وزن بتردد 10 هرتز تعمل بآلة حالات من أربع حالات، مع كاميرا: تُنشر الأحداث المؤكدة عبر MQTT، ويُرفع مقطع من 8 إطارات عبر HTTP. ويطابق الخادم المحلي (FastAPI و PostgreSQL 16) تغيّر الوزن مع نموذج YOLOv12n مضبوط لهذا الغرض، مع بديل احتياطي يقارن الإطارات. ويتتبع الحركة في الممر بخوارزمية ByteTrack بمعرّفات مؤقتة فقط، ويتنبأ بالطلب بنماذج LightGBM الكمّية المدرّبة على بيانات M5، ويعيد التسعير يومياً عبر خمس قواعد مرتّبة بأسبقية صارمة ضمن نطاق ±15%.'),
        ],
        result: t(
          'A pick shows on the dashboard within seconds, every price change is audit-logged, sensor disagreements are raised as discrepancy alerts, and 143 integration tests pass against a real PostgreSQL instance. All data stays in the store: no cloud, no personal data.',
          'تظهر عملية الالتقاط على لوحة التحكم خلال ثوانٍ، ويُسجَّل كل تغيير في السعر للتدقيق، ويُرفع تنبيه عند أي تعارض بين الحسّاسَين، وتنجح 143 اختبار تكامل على قاعدة PostgreSQL حقيقية. وتبقى البيانات كلها داخل المتجر: بلا سحابة وبلا بيانات شخصية.'
        ),
        stats: [
          { num: '143', label: t('integration tests passing against a real PostgreSQL instance', 'اختبار تكامل ناجح على قاعدة PostgreSQL حقيقية') },
          { num: '29', label: t('REST routes, plus a live WebSocket', 'مساراً في واجهة REST، مع اتصال WebSocket مباشر') },
          { num: t('80 SAR', '80 ريالاً'), label: t('hardware budget per shelf', 'ميزانية المكوّنات لكل رف') },
          { num: '±15%', label: t('repricing band, with a full audit log', 'نطاق إعادة التسعير، مع سجل تدقيق كامل') },
        ],
        figures: [{ src: '/auj-dashboard.webp', w: 1200, h: 357, alt: t('AUJ dashboard, Behavior tab: recent shelf picks with product, weight change and camera clip', 'لوحة أوج، تبويب السلوك: آخر عمليات الالتقاط من الرف مع المنتج وتغيّر الوزن ومقطع الكاميرا'), caption: t('Behavior tab on the live demo rig', 'تبويب السلوك على نموذج العرض') }],
      },
    },
    {
      slug: null,
      id: 'micromobility-sa',
      award: t('Soft-launched', 'إطلاق تجريبي'),
      name: 'micromobility.sa',
      type: t('Main company website · Next.js', 'الموقع الرئيسي للشركة · Next.js'),
      desc: t(
        "MicroMobility's main website, soft-launched. Built in Next.js and React, it brings the store, experiences, club and events into one site in 16 languages.",
        'الموقع الرئيسي لمايكروموبيليتي، وهو في مرحلة الإطلاق التجريبي. مبني بـ Next.js و React، ويجمع المتجر والتجارب والنادي والفعاليات في موقع واحد بـ 16 لغة.'
      ),
      stack: ['Next.js', 'React'],
      links: [{ href: 'https://micromobility.sa/', icon: 'external', label: t('Visit the site', 'زيارة الموقع') }],
    },
    {
      slug: 'tayseer',
      flow: flow(t('Tayseer design', 'تصميم تيسير'), [
        [t('Sense', 'الاستشعار'), t('LiDAR · RealSense · wheel encoders', 'LiDAR · RealSense · مشفّرات العجلات')],
        [t('Compute', 'المعالجة'), 'Jetson Nano · ROS'],
        [t('Navigate', 'التنقل'), t('Autonomous navigation', 'تنقل ذاتي')],
        [t('Assist', 'المساعدة'), t('Travel assistant app', 'تطبيق مساعد السفر')],
      ]),
      award: t('Top 15 of 500+ teams', 'ضمن أفضل 15 من بين أكثر من 500 فريق'),
      private: true,
      name: 'Tayseer / <span lang="ar">تيسير</span>',
      short: t('Tayseer', 'تيسير'),
      type: t('Autonomous wheelchair and travel assistant · AVITHON 2025 (GACA)', 'كرسي متحرك ذاتي القيادة ومساعد سفر · أفيثون 2025 (الهيئة العامة للطيران المدني)'),
      desc: t(
        "A hackathon entry: an autonomous wheelchair paired with a travel assistant app, so passengers with disabilities can move through an airport on their own. Based on field research at King Abdulaziz International Airport. I was the data scientist on a five-member team.",
        'مشاركة في هاكاثون: كرسي متحرك ذاتي القيادة مع تطبيق مساعد سفر، ليتنقل المسافرون من ذوي الإعاقة في المطار باستقلالية. استند المشروع إلى بحث ميداني في مطار الملك عبدالعزيز الدولي. وكنتُ عالم البيانات في فريق من خمسة أعضاء.'
      ),
      stack: ['Jetson Nano', 'ROS', 'LiDAR', 'RealSense', 'Python'],
      links: [],
      study: {
        description: t(
          "Case study: Tayseer, an autonomous smart wheelchair and travel assistant app for airports. Ranked Top 15 of 500+ teams at GACA's AVITHON 2025.",
          'دراسة حالة: تيسير، كرسي متحرك ذكي ذاتي القيادة وتطبيق مساعد سفر للمطارات. حلّ ضمن أفضل 15 من بين أكثر من 500 فريق في أفيثون 2025 من الهيئة العامة للطيران المدني.'
        ),
        summary: {
          role: t('Data scientist', 'عالم البيانات'),
          team: t('Five members', 'خمسة أعضاء'),
          when: t('Jul 2025, AVITHON 2025 (GACA)', 'يوليو 2025، أفيثون 2025 (الهيئة العامة للطيران المدني)'),
          status: t('Hackathon entry · Top 15 of 500+ teams', 'مشاركة في هاكاثون · ضمن أفضل 15 من بين أكثر من 500 فريق'),
        },
        problem: t(
          'Airports overwhelm travellers with disabilities: manual assistance is slow, unreliable, or unavailable at peak times, and existing wheelchairs offer no independence, leaving elderly, blind, deaf, and mobility-impaired passengers lost, dependent on others, and anxious about missing flights or medical emergencies.',
          'المطارات مرهقة للمسافرين من ذوي الإعاقة: المساعدة اليدوية بطيئة أو غير متاحة في أوقات الذروة، والكراسي المتحركة الحالية لا تمنح أي استقلالية. فيشعر كبار السن والمكفوفون والصم وذوو الإعاقة الحركية بالضياع والاعتماد على غيرهم، وبالقلق من فوات الرحلة أو من طارئ صحي.'
        ),
        role: [
          t('I was the data scientist on a five-member team at AVITHON 2025, the hackathon of the General Authority of Civil Aviation (GACA).',
            'كنتُ عالم البيانات في فريق من خمسة أعضاء في أفيثون 2025، هاكاثون الهيئة العامة للطيران المدني.'),
          t('The design pairs an autonomous wheelchair (ROS mapping with LiDAR, a RealSense depth camera and wheel encoders on a Jetson Nano) with a tablet travel assistant for routing, emergency monitoring and adaptive communication for deaf and blind travellers. Personal data is deleted automatically after boarding.',
            'يجمع التصميم بين كرسي متحرك ذاتي القيادة (خرائط ROS مع LiDAR وكاميرا عمق RealSense ومشفّرات العجلات على Jetson Nano) ومساعد سفر على جهاز لوحي للتوجيه ومراقبة الطوارئ والتواصل المكيَّف للصم والمكفوفين. وتُحذف البيانات الشخصية تلقائياً بعد الصعود إلى الطائرة.'),
        ],
        result: t(
          "Field research at King Abdulaziz International Airport (interviews with security officers, a counter shift supervisor, and disability support staff) validated the need: assistance buckles at peak hours and many passengers are too shy to ask for it. The project ranked in the Top 15 of 500+ teams nationwide at GACA's AVITHON 2025.",
          'أكّد البحث الميداني في مطار الملك عبدالعزيز الدولي (مقابلات مع ضباط أمن ومشرف مناوبة في منطقة إنهاء إجراءات السفر وموظفي خدمات ذوي الإعاقة) وجود الحاجة: المساعدة تتعثر في أوقات الذروة، وكثير من المسافرين يخجلون من طلبها. وحلّ المشروع ضمن أفضل 15 فريقاً من بين أكثر من 500 على مستوى المملكة في أفيثون 2025.'
        ),
        stats: [
          { num: t('Top 15', 'أفضل 15'), label: t('of 500+ teams nationwide at AVITHON 2025', 'من بين أكثر من 500 فريق على مستوى المملكة في أفيثون 2025') },
          { num: '5', label: t('team members, with me as data scientist', 'أعضاء في الفريق، وأنا عالم البيانات') },
        ],
        figures: [],
      },
    },
    {
      slug: null,
      id: 'masra',
      award: t('Aseer Tabtaker 2025', 'عسير تبتكر 2025'),
      private: true,
      name: 'Masra / <span lang="ar">مَسرَى</span>',
      type: t('Adventure tourism platform · hackathon entry', 'منصة لسياحة المغامرات · مشاركة في هاكاثون'),
      desc: t(
        "A hackathon entry for making Aseer's mountain trails safe and bookable: a Flutter and Mapbox app for trail booking, a network of accredited local guides, and an early-warning system for trail conditions on AWS IoT Core and SageMaker. I was the AI developer on a five-member team. Presented to the Aseer Development Authority at Aseer Tabtaker 2025.",
        'مشاركة في هاكاثون تهدف إلى جعل مسارات عسير الجبلية آمنة وقابلة للحجز: تطبيق بـ Flutter و Mapbox لحجز المسارات، وشبكة مرشدين محليين معتمدين، ونظام إنذار مبكر بحالة المسارات على AWS IoT Core و SageMaker. وكنتُ مطوّر الذكاء الاصطناعي في فريق من خمسة أعضاء. قُدّم المشروع لهيئة تطوير منطقة عسير في هاكاثون عسير تبتكر 2025.'
      ),
      stack: ['Flutter', 'Mapbox', 'Node.js', 'PostgreSQL', 'FastAPI', 'AWS SageMaker', 'AWS IoT Core'],
      links: [],
    },
  ],
};

export const about = {
  title: t('About', 'نبذة'),
  paragraphs: [
    t(
      'I like building systems people rely on every day, and then standing next to the people who use them. At MicroMobility that means writing the software and also running the desk on ride nights.',
      'أحب أن أبني أنظمة يعتمد عليها الناس كل يوم، ثم أن أقف إلى جانب من يستخدمونها. وفي مايكروموبيليتي يعني ذلك أن أكتب البرمجيات وأن أدير مكتب الاستقبال في ليالي الرحلات أيضاً.'
    ),
    t(
      'Outside production work, my projects cover IoT sensing, data-quality checks and machine-learning forecasting. I led technical student communities at UBT through GDG and ACM.',
      'وخارج العمل اليومي تتنوع مشاريعي بين استشعار إنترنت الأشياء وضبط جودة البيانات والتنبؤ بتعلم الآلة. وقدتُ أنشطة تقنية طلابية في جامعة الأعمال والتكنولوجيا عبر GDG و ACM.'
    ),
  ],
  facts: [
    { label: t('Education', 'التعليم'), value: t('B.Sc. Software Engineering, University of Business and Technology (UBT), Jeddah. Graduated Aug 2026, GPA 4.97/5.0, First Class Honours.', 'بكالوريوس هندسة البرمجيات، جامعة الأعمال والتكنولوجيا (UBT)، جدة. تخرجتُ في أغسطس 2026 بمعدل 4.97/5.0 ومرتبة الشرف الأولى.') },
    { label: t('Languages', 'اللغات'), value: t('Arabic and English (bilingual).', 'العربية والإنجليزية (ثنائي اللغة).') },
    { label: t('Based in', 'مكان الإقامة'), value: t('Jeddah, Saudi Arabia.', 'جدة، السعودية.') },
  ],
};

// the same groups and items as the CV
export const skills = {
  title: t('Skills', 'المهارات'),
  cats: [
    { title: t('Languages', 'لغات البرمجة'), items: ['JavaScript', 'TypeScript', 'Python', 'SQL', 'HTML', 'CSS'] },
    { title: t('Web and frontend', 'الويب والواجهات'), items: ['Next.js', 'React', 'Astro', t('Progressive Web Apps (PWA)', 'تطبيقات الويب التقدمية'), t('Responsive design', 'التصميم المتجاوب'), t('Multilingual interfaces', 'الواجهات متعددة اللغات')] },
    { title: t('Backend and data', 'الخلفية والبيانات'), items: ['PostgreSQL', 'Supabase', 'FastAPI', 'REST APIs', t('Row-level security', 'أمان على مستوى الصف'), 'Redis', 'Pandas', 'scikit-learn', 'Power BI (DAX)'] },
    { title: t('Cloud and DevOps', 'السحابة و DevOps'), items: ['AWS', 'Cloudflare Pages', 'Cloudflare Workers', 'Docker', 'Kubernetes (Helm)', 'GitHub Actions', 'Azure DevOps', 'CI/CD', 'Git', 'Linux'] },
    { title: t('Testing', 'الاختبار'), items: ['Playwright', 'pytest', t('End-to-end testing', 'اختبار شامل من البداية إلى النهاية'), t('Accessibility testing', 'اختبار سهولة الوصول')] },
    { title: t('Project management', 'إدارة المشاريع'), items: ['Asana', t('Project planning', 'تخطيط المشاريع'), t('Requirements analysis', 'تحليل المتطلبات'), t('Stakeholder management', 'إدارة أصحاب المصلحة')] },
    { title: t('Soft skills', 'المهارات الشخصية'), items: [t('Communication', 'التواصل'), t('Leadership', 'القيادة'), t('Teamwork', 'العمل الجماعي'), t('Problem solving', 'حل المشكلات'), t('Critical thinking', 'التفكير النقدي'), t('Adaptability', 'القدرة على التكيّف'), t('Time management', 'إدارة الوقت'), t('Decision-making', 'اتخاذ القرار'), t('Attention to detail', 'الاهتمام بالتفاصيل'), t('Continuous learning', 'التعلم المستمر')] },
  ],
};

const m = {
  jan: 'يناير', feb: 'فبراير', mar: 'مارس', jun: 'يونيو', jul: 'يوليو', nov: 'نوفمبر', dec: 'ديسمبر',
};
const valid = (en, ar) => t(`Valid until ${en}`, `صالحة حتى ${ar}`);

export const certs = {
  title: t('Certifications', 'الشهادات المهنية'),
  verify: t('Verify', 'تحقّق'),
  groups: [
    {
      label: t('Amazon Web Services', 'خدمات أمازون السحابية (AWS)'),
      items: [
        { logo: 'aws', fb: 'AWS', name: 'Data Engineer Associate', issuer: 'Amazon Web Services', date: t('DEA-C01 · Mar 2026', `DEA-C01 · ${m.mar} 2026`), valid: valid('Mar 2029', `${m.mar} 2029`), href: 'https://cp.certmetrics.com/amazon/en/public/verify/credential/e8f3f85e0d1d48ca96ae3df34a5c1d8b' },
        { logo: 'aws', fb: 'AWS', name: 'Solutions Architect Associate', issuer: 'Amazon Web Services', date: t('SAA-C03 · Feb 2026', `SAA-C03 · ${m.feb} 2026`), valid: valid('Feb 2029', `${m.feb} 2029`), href: 'https://cp.certmetrics.com/amazon/en/public/verify/credential/2269df70c0b541a7b84f18c44f1af1d7' },
        { logo: 'aws', fb: 'AWS', name: 'Cloud Practitioner', issuer: 'Amazon Web Services', date: t('CLF-C02 · Dec 2025', `CLF-C02 · ${m.dec} 2025`), valid: valid('Dec 2028', `${m.dec} 2028`), href: 'https://cp.certmetrics.com/amazon/en/public/verify/credential/8b49917149eb4b62b2511ab26977c150' },
      ],
    },
    {
      label: t('Data engineering and analytics', 'هندسة البيانات والتحليلات'),
      items: [
        { logo: 'dama', fb: 'DAMA', name: 'Certified Data Management Professional', issuer: 'DAMA International', date: t('CDMP · Jan 2026', `CDMP · ${m.jan} 2026`), href: 'https://certificates.cdmp.info/23a27237-e1f7-4983-ae06-1fe4cac8e6b5' },
        { logo: 'ibm', fb: 'IBM', name: 'Data Engineering Professional Certificate', issuer: 'IBM', date: t('Dec 2025', `${m.dec} 2025`), href: 'https://www.coursera.org/account/accomplishments/professional-cert/GQ6JVF1IX8DX' },
        { logo: 'comptia', fb: 'CompTIA', name: 'CompTIA Data+', issuer: 'CompTIA', date: t('DA0-001 · Nov 2025', `DA0-001 · ${m.nov} 2025`), valid: valid('Nov 2028', `${m.nov} 2028`), href: 'https://cp.certmetrics.com/CompTIA/en/public/verify/credential/d0b8a00c6d3741958627fa9111521119' },
        { logo: 'google', fb: 'Google', name: 'Google Data Analytics Certificate', issuer: 'Google', date: t('Dec 2025', `${m.dec} 2025`), href: 'https://www.coursera.org/account/accomplishments/professional-cert/0KKNTJTVIPTL' },
        { logo: 'datacamp', fb: 'DataCamp', name: 'Associate Data Engineer in SQL', issuer: 'DataCamp', date: t('Jun 2025', `${m.jun} 2025`), href: 'https://www.datacamp.com/completed/statement-of-accomplishment/track/72b470664c1ee41d4f4402e67b110d8fa0a0d6a5' },
        { text: 'KAUST', name: 'Advanced AI Specialization', issuer: 'King Abdullah University of Science &amp; Technology', date: t('Jan to Feb 2025', `${m.jan} إلى ${m.feb} 2025`) },
      ],
    },
    {
      label: t('Project management', 'إدارة المشاريع'),
      items: [
        { logo: 'pmi', fb: 'PMI', name: 'Certified Associate in Project Management', issuer: 'Project Management Institute', date: t('CAPM · Jan 2026', `CAPM · ${m.jan} 2026`), href: 'https://www.credly.com/badges/d742f1a6-64b2-4faf-92ae-f039d93beb1f/linked_in_profile' },
        { logo: 'google', fb: 'Google', name: 'Google Project Management Certificate', issuer: 'Google', date: t('Jan 2026', `${m.jan} 2026`), href: 'https://www.coursera.org/account/accomplishments/professional-cert/QQUN7XEULA6Z' },
        { logo: 'mckinsey', fb: 'McKinsey', name: 'McKinsey Forward Program', issuer: 'McKinsey &amp; Company', date: t('Jul 2025', `${m.jul} 2025`), href: 'https://www.credly.com/badges/41e7dde9-0e57-4d69-a4c9-40777bfee88c/public_url' },
      ],
    },
  ],
};

export const awards = {
  title: t('Awards', 'الجوائز'),
  list: [
    { title: t('Top 15 nationwide, AVITHON 2025', 'ضمن أفضل 15 على مستوى المملكة، أفيثون 2025'), org: t('General Authority of Civil Aviation (GACA)', 'الهيئة العامة للطيران المدني'), desc: t('Of 500+ teams, with Tayseer.', 'من بين أكثر من 500 فريق، بمشروع تيسير.'), date: t('Jul 2025', `${m.jul} 2025`) },
    { title: t('National finalist, GASTAT Hackathon', 'متأهل للنهائيات الوطنية، هاكاثون الهيئة العامة للإحصاء'), org: t('General Authority for Statistics (GASTAT)', 'الهيئة العامة للإحصاء'), desc: t('With Sadeed.', 'بمشروع سديد.'), date: t('2026', '2026') },
    { title: t('2nd place, Project Management Championship', 'المركز الثاني، بطولة إدارة المشاريع'), org: t('Beyond Company · Saudi Arabia', 'شركة Beyond · السعودية'), desc: t('Of 30+ teams.', 'من بين أكثر من 30 فريقاً.'), date: t('Dec 2025', `${m.dec} 2025`) },
  ],
};

export const contact = {
  title: t('Contact', 'تواصل'),
  body: t(
    'For roles, projects or questions, write to me here or by email.',
    'للفرص الوظيفية أو المشاريع أو أي سؤال، راسلني من هنا أو عبر البريد الإلكتروني.'
  ),
  emailText: t('Email', 'البريد الإلكتروني'),
  formTitle: t('Send a message', 'أرسل رسالة'),
  formSub: t("I'll get back to you within 24 hours.", 'سأرد عليك خلال 24 ساعة.'),
  name: t('Name', 'الاسم'),
  namePh: t('Your name', 'اسمك'),
  emailLabel: t('Email', 'البريد الإلكتروني'),
  emailPh: t('you@example.com', 'you@example.com'),
  message: t('Message', 'الرسالة'),
  messagePh: t('Tell me about the opportunity...', 'حدّثني عن الفرصة...'),
  honeypot: t('Leave this field empty', 'اترك هذا الحقل فارغاً'),
  send: t('Send message', 'أرسل الرسالة'),
  sending: t('Sending…', 'جارٍ الإرسال…'),
  ok: t('Thank you, your message was sent. I will reply by email.', 'شكراً لك، وصلت رسالتك. سأرد عليك عبر البريد الإلكتروني.'),
  fail: t('Your message could not be sent. Please try again, or email malik-naj@hotmail.com.', 'تعذّر إرسال رسالتك. حاول مرة أخرى، أو راسلني على malik-naj@hotmail.com.'),
  errName: t('Please enter your name.', 'يرجى إدخال اسمك.'),
  errEmail: t('Please enter a valid email address.', 'يرجى إدخال بريد إلكتروني صحيح.'),
  errMessage: t('Please write a message.', 'يرجى كتابة رسالة.'),
  privacyTitle: t('Privacy', 'الخصوصية'),
  privacy: t(
    'The form sends your name, email and message to me through Formspree, and I use them only to reply. This site counts visits with Cloudflare Web Analytics, which uses no cookies.',
    'يرسل النموذج اسمك وبريدك ورسالتك إليّ عبر خدمة Formspree، ولا أستخدمها إلا للرد عليك. ويحصي هذا الموقع الزيارات عبر Cloudflare Web Analytics، وهي خدمة لا تستخدم ملفات تعريف الارتباط.'
  ),
};

export const notFound = {
  label: t('Page not found', 'الصفحة غير موجودة'),
  heading: t("This page doesn't exist", 'هذه الصفحة غير موجودة'),
  body: t('The link you followed may be broken, or the page may have moved.', 'قد يكون الرابط الذي اتبعته معطلاً، أو ربما نُقلت الصفحة.'),
  back: t('Back to the home page', 'العودة إلى الصفحة الرئيسية'),
};
