// All the site's copy, English and Arabic side by side. Every translatable string is
// { en, ar }; the build picks one language per page. Plain strings (stack names,
// certificate names, links) are the same in both languages.
// Rules for the copy: no em dashes, and only facts Malik has supplied.

const t = (en, ar) => ({ en, ar });

export const site = {
  origin: 'https://malikalnajjar.com',
  email: 'malik-naj@hotmail.com',
  linkedin: 'https://linkedin.com/in/malik-alnajjar',
  github: 'https://github.com/malikaalnajjar',
  cv: '/Malik-AlNajjar-CV.pdf',
  updated: '2026-12-20', // sitemap lastmod: change when the copy changes
  formAction: 'https://formspree.io/f/xpqgdlay',
  name: t('Malik AlNajjar', 'مالك النجار'),
  title: t('Malik AlNajjar - Software Engineer', 'مالك النجار - مهندس برمجيات'),
  description: t(
    'Malik AlNajjar, Software Engineer at MicroMobility and IT Co-op Trainee at Sela in Jeddah. Builds production web platforms on PostgreSQL, Supabase, Cloudflare and Next.js. UBT Software Engineering graduate (GPA 4.97/5.0, First Class Honours), AWS DEA-C01 and SAA-C03 certified.',
    'مالك النجار، مهندس برمجيات في مايكروموبيليتي ومتدرب تعاوني في تقنية المعلومات لدى صلة في جدة. يبني منصات ويب إنتاجية على PostgreSQL وSupabase وCloudflare وNext.js. خريج هندسة البرمجيات من جامعة الأعمال والتكنولوجيا (معدل 4.97/5.0 بمرتبة الشرف الأولى)، وحاصل على شهادتَي AWS DEA-C01 وSAA-C03.'
  ),
  ogDescription: t(
    'Software Engineer at MicroMobility and IT Co-op Trainee at Sela in Jeddah. Production web platforms on PostgreSQL, Supabase, Cloudflare and Next.js. UBT First Class Honours (GPA 4.97/5.0), AWS certified.',
    'مهندس برمجيات في مايكروموبيليتي ومتدرب تعاوني في تقنية المعلومات لدى صلة في جدة. منصات ويب إنتاجية على PostgreSQL وSupabase وCloudflare وNext.js. مرتبة الشرف الأولى من جامعة الأعمال والتكنولوجيا (معدل 4.97/5.0)، ومعتمد من AWS.'
  ),
  ogImageAlt: t(
    'Malik AlNajjar, Software Engineer at MicroMobility and IT Co-op Trainee at Sela, Jeddah',
    'مالك النجار، مهندس برمجيات في مايكروموبيليتي ومتدرب تعاوني في تقنية المعلومات لدى صلة، جدة'
  ),
};

export const ui = {
  skip: t('Skip to content', 'تخطَّ إلى المحتوى'),
  nav: {
    about: t('About', 'عني'),
    experience: t('Experience', 'الخبرة'),
    projects: t('Projects', 'المشاريع'),
    skills: t('Skills', 'المهارات'),
    certifications: t('Certs', 'الشهادات'),
    leadership: t('Leadership', 'القيادة'),
    awards: t('Awards', 'الجوائز'),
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
  scrollDown: t('Scroll down', 'انتقل للأسفل'),
  backToTop: t('Back to top', 'العودة للأعلى'),
  current: t('Current', 'حالياً'),
  privateRepo: t('Private repo, demo on request', 'مستودع خاص، العرض عند الطلب'),
  readCase: t('Read the case study', 'اقرأ دراسة الحالة'),
  caseToggle: t('Case Study', 'دراسة حالة'),
  challenge: t('Challenge', 'التحدي'),
  approach: t('Approach', 'الحل'),
  impact: t('Impact', 'الأثر'),
  email: t('Email', 'البريد'),
  emailLabel: t('Email malik-naj@hotmail.com', 'راسلني على malik-naj@hotmail.com'),
  footerCopy: t('Designed and built by <span>Malik AlNajjar</span> · 2026', 'صمّمه وبناه <span>مالك النجار</span> · 2026'),
  footerBuilt: t('Software Engineer · Jeddah, Saudi Arabia', 'مهندس برمجيات · جدة، السعودية'),
  cs: {
    back: t('All projects', 'كل المشاريع'),
    eyebrow: t('Case study', 'دراسة حالة'),
    problem: t('The problem', 'المشكلة'),
    role: t('My role', 'دوري'),
    stack: t('Stack', 'التقنيات'),
    result: t('Result', 'النتيجة'),
    shots: t('Screenshots', 'لقطات الشاشة'),
    architecture: t('Architecture', 'البنية'),
    links: t('Links', 'الروابط'),
    askDemo: t('Ask for a demo', 'اطلب عرضاً'),
    next: t('More case studies', 'دراسات حالة أخرى'),
  },
  notFound: {
    title: t('Page not found | Malik AlNajjar', 'الصفحة غير موجودة | مالك النجار'),
  },
};

export const hero = {
  banner: t('Software Engineer at MicroMobility · IT Co-op Trainee at Sela', 'مهندس برمجيات في مايكروموبيليتي · متدرب تعاوني في تقنية المعلومات لدى صلة'),
  greeting: t("Hi, I'm", 'أهلاً، أنا'),
  name: t('Malik <span>AlNajjar</span>', 'مالك <span>النجار</span>'),
  role: t('<span class="tw">Software Engineer</span> <span>· Full-Stack &amp; Data</span>', '<span class="tw">مهندس برمجيات</span> <span>· تطوير متكامل وبيانات</span>'),
  desc: t(
    "I build production software end to end. I'm a Software Engineer at <strong>MicroMobility</strong>, where I build and operate the booking platform and the main website, and an IT Co-op Trainee at <strong>Sela</strong>, where I built the frontend of the Expo Hub event platform. My projects span <strong>data pipelines</strong>, <strong>machine learning</strong> and <strong>IoT</strong>. UBT graduate (GPA <strong>4.97/5.0</strong>, First Class Honours) · AWS certified · bilingual.",
    'أبني برمجيات إنتاجية من البداية إلى النهاية. أعمل مهندس برمجيات في <strong>مايكروموبيليتي</strong> حيث أبني وأشغّل منصة الحجز والموقع الرئيسي، ومتدرباً تعاونياً في تقنية المعلومات لدى <strong>صلة</strong> حيث بنيت الواجهة الأمامية لمنصة الفعاليات Expo Hub. وتمتد مشاريعي إلى <strong>خطوط البيانات</strong> و<strong>تعلم الآلة</strong> و<strong>إنترنت الأشياء</strong>. خريج جامعة الأعمال والتكنولوجيا (معدل <strong>4.97/5.0</strong> بمرتبة الشرف الأولى) · معتمد من AWS · ثنائي اللغة.'
  ),
  badges: [['AWS DEA-C01', 'c'], ['AWS SAA-C03', 'c'], ['DAMA CDMP', 'p'], ['PMI CAPM', 'p'], ['CompTIA Data+', 'c']],
  work: t('View My Work', 'شاهد أعمالي'),
  touch: t('Get In Touch', 'تواصل معي'),
  photoAlt: t('Malik AlNajjar', 'مالك النجار'),
  stats: [
    { num: t('4.97', '4.97'), label: t('GPA / 5.0', 'المعدل / 5.0') },
    { num: t('10+', '10+'), label: t('Certifications', 'شهادة احترافية') },
    { num: t('5+', '5+'), label: t('Projects Delivered', 'مشروع منجز') },
    { num: t('Top 15', 'أفضل 15'), label: t('AVITHON · 500+ Teams', 'أفيثون · من أصل 500+ فريق') },
  ],
};

export const about = {
  tag: t('About', 'عني'),
  title: t('Who I <span>Am</span>', 'من <span>أنا</span>'),
  sub: t('A builder at the intersection of software and data', 'مطوّر عند ملتقى البرمجيات والبيانات'),
  paragraphs: [
    t(
      "I'm a <strong>Software Engineer at MicroMobility</strong> in Jeddah, where I build and operate the booking platform experiences.micromobility.sa, develop the main website micromobility.sa and lead on-site operations at JCC Open Sports Day. Alongside it, I'm an <strong>IT Co-op Trainee at Sela</strong>, in IT, Enterprise Solutions and Product Development.",
      'أنا <strong>مهندس برمجيات في مايكروموبيليتي</strong> بجدة، حيث أبني وأشغّل منصة الحجز experiences.micromobility.sa، وأطوّر الموقع الرئيسي micromobility.sa، وأقود العمليات الميدانية في اليوم الرياضي المفتوح بحلبة كورنيش جدة. وإلى جانب ذلك أنا <strong>متدرب تعاوني في تقنية المعلومات لدى صلة</strong>، في تقنية المعلومات وحلول المؤسسات وتطوير المنتجات.'
    ),
    t(
      'I graduated in <strong>Software Engineering</strong> from the University of Business and Technology (UBT) with First Class Honours and a GPA of <strong>4.97/5.0</strong>. My projects range from <strong>IoT sensing and edge AI</strong> to <strong>data-quality pipelines</strong> and <strong>ML forecasting</strong>, and I hold AWS certifications in data engineering and solutions architecture.',
      'تخرجت في <strong>هندسة البرمجيات</strong> من جامعة الأعمال والتكنولوجيا (UBT) بمرتبة الشرف الأولى وبمعدل <strong>4.97/5.0</strong>. تمتد مشاريعي من <strong>استشعار إنترنت الأشياء والذكاء الطرفي</strong> إلى <strong>خطوط جودة البيانات</strong> و<strong>التنبؤ بتعلم الآلة</strong>، وأحمل شهادتَي AWS في هندسة البيانات وهندسة الحلول.'
    ),
    t(
      "I'm a technical community leader through GDG and ACM, driven by software that solves real problems, aligned with <strong>Saudi Vision 2030</strong>. Languages: Arabic and English (bilingual).",
      'قائد مجتمع تقني عبر GDG وACM، ومدفوع ببرمجيات تحل مشكلات حقيقية بما يتماشى مع <strong>رؤية السعودية 2030</strong>. اللغات: العربية والإنجليزية (ثنائي اللغة).'
    ),
  ],
  highlights: [
    { icon: 'bike', title: t('MicroMobility', 'مايكروموبيليتي'), desc: t('Software Engineer · since Jun 2026', 'مهندس برمجيات · منذ يونيو 2026') },
    { icon: 'building', title: t('Sela', 'صلة'), desc: t('IT Co-op Trainee · since Jul 2026', 'متدرب تعاوني في تقنية المعلومات · منذ يوليو 2026') },
    { icon: 'gradcap', title: t('UBT, Jeddah', 'جامعة UBT، جدة'), desc: t('B.Sc. Software Engineering · GPA 4.97/5.0', 'بكالوريوس هندسة برمجيات · معدل 4.97/5.0') },
    { icon: 'cloud', title: t('AWS Certified', 'معتمد من AWS'), desc: t('DEA-C01 · SAA-C03 · CLF-C02', 'DEA-C01 · SAA-C03 · CLF-C02') },
  ],
};

export const experience = {
  tag: t('Experience', 'الخبرة'),
  title: t('Professional <span>Experience</span>', 'الخبرة <span>المهنية</span>'),
  sub: t('Where I build and operate production software', 'حيث أبني وأشغّل برمجيات إنتاجية'),
  roles: [
    {
      icon: 'bike',
      date: t('Jun 2026 to Present', 'يونيو 2026 إلى الآن'),
      current: true,
      title: t('Software Engineer', 'مهندس برمجيات'),
      org: t('MicroMobility · Jeddah, KSA', 'مايكروموبيليتي · جدة، السعودية'),
      bullets: [
        t('Built and operate the booking platform experiences.micromobility.sa, replacing paper queues: 99% of 13,000+ bookings are made online, and monthly bookings grew almost fivefold from July to November.',
          'بنيتُ وأشغّل منصة الحجز experiences.micromobility.sa التي حلّت محل الطوابير الورقية: 99% من أكثر من 13,000 حجز تتم عبر الإنترنت، وتضاعفت الحجوزات الشهرية نحو خمس مرات من يوليو إلى نوفمبر.'),
        t('Sustained a strong rider experience as volume grew: 94% of 2,500+ ratings are 9 or 10 out of 10, and 46% of 2,800 riders have come back for another ride.',
          'حافظتُ على تجربة قوية للدرّاجين مع نمو الحجم: 94% من أكثر من 2,500 تقييم هي 9 أو 10 من 10، و46% من 2,800 درّاج عادوا لرحلة أخرى.'),
        t('Protected customer data and release quality with row-level security on all 230+ PostgreSQL tables and 3,600+ automated Playwright tests that gate every deployment.',
          'حميتُ بيانات العملاء وجودة الإصدارات بأمان على مستوى الصفوف في جميع جداول PostgreSQL التي تتجاوز 230 جدولاً، وبأكثر من 3,600 اختبار Playwright آلي يجب أن تنجح قبل كل نشر.'),
        t('Linked every bike and locker to its customer with a QR code and number system across 150+ bikes, and launched booking in 10 languages with Apple and Google Wallet passes.',
          'ربطتُ كل دراجة وخزانة بعميلها عبر نظام رموز QR وأرقام يشمل أكثر من 150 دراجة، وأطلقتُ الحجز بعشر لغات مع بطاقات Apple Wallet وGoogle Wallet.'),
        t("Built the cycling community's membership, Saturday Ride booking and blood donation registration flows: 1,000+ membership applications and 3,200+ check-ins across 82 community rides and events.",
          'بنيتُ مسارات عضوية مجتمع الدراجات وحجز رحلة السبت والتسجيل في التبرع بالدم: أكثر من 1,000 طلب عضوية وأكثر من 3,200 تسجيل حضور في 82 رحلة وفعالية مجتمعية.'),
        t('Develop the main website micromobility.sa (soft-launched) in Next.js and React, bringing the store, experiences, club and events into one site in 16 languages.',
          'أطوّر الموقع الرئيسي micromobility.sa (في إطلاق تجريبي) باستخدام Next.js وReact، ليجمع المتجر والتجارب والنادي والفعاليات في موقع واحد بـ16 لغة.'),
        t('Lead on-site operations at JCC Open Sports Day twice a week, with 8 staff serving 500+ customers a day.',
          'أقود العمليات الميدانية في اليوم الرياضي المفتوح بحلبة كورنيش جدة مرتين أسبوعياً، مع 8 موظفين يخدمون أكثر من 500 عميل يومياً.'),
      ],
      tags: ['Supabase', 'PostgreSQL', 'JavaScript', 'Next.js', 'React', 'Cloudflare', 'Playwright'],
    },
    {
      icon: 'building',
      date: t('Jul 2026 to Present', 'يوليو 2026 إلى الآن'),
      current: true,
      title: t('IT Co-op Trainee', 'متدرب تعاوني في تقنية المعلومات'),
      org: t('Sela · Jeddah, KSA · IT, Enterprise Solutions and Product Development', 'صلة · جدة، السعودية · تقنية المعلومات وحلول المؤسسات وتطوير المنتجات'),
      bullets: [
        t("Built the frontend of Expo Hub, Sela's white-label event platform (10 bilingual pages in Astro and TypeScript), packaged with Docker, Helm and Azure DevOps CI so it deploys to four environments.",
          'بنيتُ الواجهة الأمامية لمنصة Expo Hub، منصة صلة للفعاليات القابلة للتخصيص بأي علامة تجارية (10 صفحات ثنائية اللغة باستخدام Astro وTypeScript)، مجهّزة بـDocker وHelm وAzure DevOps CI لتُنشر على أربع بيئات.'),
        t('Standardised how Enterprise Solutions teams run projects in Asana: built 3 reusable project templates, onboarded 3 teams and organised 100+ custom fields into one consistent library.',
          'وحّدتُ طريقة إدارة فرق حلول المؤسسات لمشاريعها على Asana: بنيتُ 3 قوالب مشاريع قابلة لإعادة الاستخدام، وهيّأتُ 3 فرق للعمل عليها، ونظّمتُ أكثر من 100 حقل مخصص في مكتبة واحدة متسقة.'),
        t('Converted Asana task data into a live Power BI dashboard of open, critical and delayed tasks, built with DAX measures during a two-week IT rotation.',
          'حوّلتُ بيانات مهام Asana إلى لوحة Power BI حية للمهام المفتوحة والحرجة والمتأخرة، مبنية بمقاييس DAX خلال فترة تدوير لأسبوعين في تقنية المعلومات.'),
        t('Plan the backend architecture and delivery phases in Asana as one tracked launch roadmap.',
          'أخطط لبنية الخلفية ومراحل التسليم على Asana ضمن خارطة طريق واحدة متتبَّعة للإطلاق.'),
      ],
      tags: ['Astro', 'TypeScript', 'Docker', 'Helm', 'Azure DevOps', 'Asana', 'Power BI'],
    },
  ],
};

export const leadership = {
  tag: t('Leadership', 'القيادة'),
  title: t('Leadership and <span>Volunteering</span>', 'القيادة و<span>التطوع</span>'),
  sub: t('Communities I led and events I volunteered at', 'مجتمعات قدتها وفعاليات تطوعت فيها'),
  roles: [
    {
      icon: 'shield',
      date: t('Jan 2026 to Present', 'يناير 2026 إلى الآن'),
      current: true,
      title: t('Rights Protection Volunteer', 'متطوع في حماية الحقوق'),
      org: t('AFC Local Organising Committee · KSA', 'اللجنة المنظمة المحلية للاتحاد الآسيوي لكرة القدم · السعودية'),
      bullets: [
        t('Protect AFC intellectual property and broadcast rights at the AFC Champions League Elite Finals (Apr 2026). Also volunteered at the AFC U-23 Asian Cup (brand protection, Jan 2026), the AFC U-17 Asian Cup (May 2026) and the Khaleeji Cup (Sep 2026).',
          'أحمي الملكية الفكرية وحقوق البث للاتحاد الآسيوي لكرة القدم في نهائيات دوري أبطال آسيا للنخبة (أبريل 2026). وتطوعت أيضاً في كأس آسيا تحت 23 عاماً (حماية العلامة التجارية، يناير 2026)، وكأس آسيا تحت 17 عاماً (مايو 2026)، وكأس الخليج (سبتمبر 2026).'),
      ],
      tags: [t('Volunteer', 'تطوع'), t('Sports Events', 'فعاليات رياضية'), t('Compliance', 'امتثال'), 'AFC'],
    },
    {
      icon: 'world',
      date: t('Oct 2025 to Jun 2026', 'أكتوبر 2025 إلى يونيو 2026'),
      title: t('Outreach Team Leader', 'قائد فريق التواصل المجتمعي'),
      org: t('Google Developer Groups on Campus · UBT', 'مجموعات مطوري Google في الجامعات · UBT'),
      bullets: [
        t('Led a 5-member outreach team organising cloud, data and AI workshops on campus', 'قدت فريق تواصل من 5 أعضاء نظّم ورشاً في السحابة والبيانات والذكاء الاصطناعي داخل الحرم الجامعي'),
        t('100+ students reached across sessions; grew per-session attendance by 40%+', 'وصلنا لأكثر من 100 طالب عبر الجلسات، ونما الحضور في كل جلسة بأكثر من 40%'),
        t('Coordinated with GDG chapter leadership on event strategy and speaker outreach', 'نسّقت مع قيادة GDG استراتيجية الفعاليات واستقطاب المتحدثين'),
      ],
      tags: [t('Leadership', 'قيادة'), t('Community', 'مجتمع'), 'Google'],
    },
    {
      icon: 'briefcase',
      date: t('Feb to Dec 2025', 'فبراير إلى ديسمبر 2025'),
      title: t('Vice Chair and Treasurer', 'نائب الرئيس وأمين الصندوق'),
      org: t('ACM Student Chapter · UBT', 'فرع ACM الطلابي · UBT'),
      bullets: [
        t('Managed SAR 5,000 annual budget; zero budget overruns across the full year', 'أدرت ميزانية سنوية قدرها 5,000 ريال دون أي تجاوز طوال العام'),
        t('Delivered 3 to 5 technical events per cycle: hackathons, cloud workshops, coding competitions', 'قدمنا 3 إلى 5 فعاليات تقنية في كل دورة: هاكاثونات وورش سحابية ومسابقات برمجة'),
        t('30+ participants per event; grew chapter active membership throughout the year', 'أكثر من 30 مشاركاً في كل فعالية مع نمو العضوية النشطة على مدار العام'),
      ],
      tags: [t('Budget Management', 'إدارة الميزانية'), t('Event Organising', 'تنظيم الفعاليات'), 'ACM'],
    },
  ],
  volTitle: t('Also volunteered at', 'تطوعت أيضاً في'),
  vol: [
    { name: t('Falling Walls Foundation', 'مؤسسة Falling Walls'), desc: t('global innovation event', 'فعالية ابتكار عالمية'), date: t('Sep 2025', 'سبتمبر 2025') },
    { name: t('APCG 2026', 'مؤتمر APCG 2026'), desc: t('international conference hosted at UBT', 'مؤتمر دولي استضافته جامعة الأعمال والتكنولوجيا'), date: t('Feb 2026', 'فبراير 2026') },
  ],
};

const flow = (label, rows) => ({ label, rows: rows.map(([role, node]) => ({ role, node })) });

export const projects = {
  tag: t('Projects', 'المشاريع'),
  title: t("What I've <span>Built</span>", 'ماذا <span>بنيت</span>'),
  sub: t('Real-world systems solving real problems', 'أنظمة حقيقية تحل مشكلات حقيقية'),
  list: [
    {
      slug: 'micromobility',
      icon: 'bike',
      shot: { src: '/mm-app.webp', w: 600, h: 800, alt: t('MicroMobility booking app on a phone: the event picker, with Open Sports Day at Jeddah Corniche Circuit', 'تطبيق حجز مايكروموبيليتي على الهاتف: اختيار الفعالية، وفيه اليوم الرياضي المفتوح في حلبة كورنيش جدة') },
      award: t('Live in Production', 'يعمل في الإنتاج'),
      name: t('MicroMobility Platform', 'منصة مايكروموبيليتي'),
      short: t('MicroMobility Platform', 'منصة مايكروموبيليتي'),
      type: t('Booking, Check-in &amp; POS Platform · PWA', 'منصة حجز وتسجيل حضور ونقاط بيع · تطبيق ويب تقدمي'),
      desc: t(
        "The production booking platform behind MicroMobility's rides and events in Jeddah, live at experiences.micromobility.sa. It replaced paper queues: 99% of 13,000+ bookings are made online. Riders book in 10 languages and get Apple and Google Wallet passes, while staff run check-in, point of sale, inventory, refunds and reports from their own phones, kept in sync in real time. Linked every bike and locker to its customer with a QR code and number system across 150+ bikes. PostgreSQL on Supabase with row-level security, deployed on Cloudflare, with 3,600+ automated Playwright tests gating every deployment.",
        'منصة الحجز الإنتاجية التي تدير رحلات مايكروموبيليتي وفعالياتها في جدة، وتعمل على experiences.micromobility.sa. حلّت محل الطوابير الورقية: 99% من أكثر من 13,000 حجز تتم عبر الإنترنت. يحجز الدرّاجون بعشر لغات ويحصلون على بطاقات Apple Wallet وGoogle Wallet، ويدير الموظفون تسجيل الحضور ونقاط البيع والمخزون والاسترداد والتقارير من هواتفهم مع مزامنة لحظية. رُبطت كل دراجة وخزانة بعميلها عبر نظام رموز QR وأرقام يشمل أكثر من 150 دراجة. قاعدة PostgreSQL على Supabase بأمان على مستوى الصفوف، منشورة على Cloudflare، مع أكثر من 3,600 اختبار Playwright آلي يجب أن تنجح قبل كل نشر.'
      ),
      stack: ['Supabase', 'PostgreSQL', 'JavaScript', 'PWA', 'Cloudflare Pages', 'Playwright', 'GitHub Actions'],
      links: [{ href: 'https://experiences.micromobility.sa/', icon: 'external', label: t('View Live', 'معاينة مباشرة') }],
      study: {
        description: t(
          "Case study: the booking, check-in and point-of-sale platform Malik AlNajjar built and operates for MicroMobility in Jeddah. 99% of 13,000+ bookings are made online.",
          'دراسة حالة: منصة الحجز وتسجيل الحضور ونقاط البيع التي بناها ويشغّلها مالك النجار لمايكروموبيليتي في جدة. 99% من أكثر من 13,000 حجز تتم عبر الإنترنت.'
        ),
        problem: t(
          'Replace paper queues at a real rental operation: bookings, waivers, check-in and payments on busy ride nights, across several staff phones at once, with customer data locked down.',
          'استبدال الطوابير الورقية في عملية تأجير حقيقية: الحجوزات والإقرارات وتسجيل الحضور والمدفوعات في ليالي الرحلات المزدحمة، عبر عدة هواتف للموظفين في الوقت نفسه، مع حماية صارمة لبيانات العملاء.'
        ),
        role: [
          t('Software Engineer at MicroMobility since Jun 2026. I built and operate the platform, and I lead on-site operations at JCC Open Sports Day twice a week, with 8 staff serving 500+ customers a day.',
            'مهندس برمجيات في مايكروموبيليتي منذ يونيو 2026. بنيتُ المنصة وأشغّلها، وأقود العمليات الميدانية في اليوم الرياضي المفتوح بحلبة كورنيش جدة مرتين أسبوعياً، مع 8 موظفين يخدمون أكثر من 500 عميل يومياً.'),
          t('One vanilla-JavaScript PWA for riders and staff on Supabase: Postgres with row-level security and staff-only functions, realtime updates instead of polling, and a service worker for install and offline resilience. Cloudflare Pages Functions sign the Apple Wallet passes, and every change passes lint, type and translation checks plus a Playwright suite that stubs the database, so tests never touch production.',
            'تطبيق ويب تقدمي واحد بلغة JavaScript للدرّاجين والموظفين على Supabase: قاعدة Postgres بأمان على مستوى الصفوف ودوال خاصة بالموظفين، وتحديثات لحظية بدلاً من الاستطلاع الدوري، وعامل خدمة للتثبيت والعمل دون اتصال. توقّع دوال Cloudflare Pages بطاقات Apple Wallet، ويمر كل تغيير بفحوص الجودة والأنواع والترجمة وباختبارات Playwright تحاكي قاعدة البيانات فلا تلمس بيانات الإنتاج أبداً.'),
          t("I also built the cycling community's membership, Saturday Ride booking and blood donation registration flows.",
            'وبنيتُ كذلك مسارات عضوية مجتمع الدراجات وحجز رحلة السبت والتسجيل في التبرع بالدم.'),
        ],
        result: t(
          'The platform replaced paper queues, and almost every booking is now made online. Riders book in 10 languages with Apple and Google Wallet passes, and every bike and locker is linked to its customer with a QR code and number system.',
          'حلّت المنصة محل الطوابير الورقية، وصار كل حجز تقريباً يتم عبر الإنترنت. يحجز الدرّاجون بعشر لغات مع بطاقات Apple Wallet وGoogle Wallet، وكل دراجة وخزانة مرتبطة بعميلها عبر نظام رموز QR وأرقام.'
        ),
        stats: [
          { num: '99%', label: t('of 13,000+ bookings are made online', 'من أكثر من 13,000 حجز تتم عبر الإنترنت') },
          { num: t('Almost 5x', 'نحو 5 أضعاف'), label: t('monthly bookings, July to November', 'الحجوزات الشهرية من يوليو إلى نوفمبر') },
          { num: '94%', label: t('of 2,500+ ratings are 9 or 10 out of 10', 'من أكثر من 2,500 تقييم هي 9 أو 10 من 10') },
          { num: '46%', label: t('of 2,800 riders came back for another ride', 'من 2,800 درّاج عادوا لرحلة أخرى') },
          { num: '230+', label: t('PostgreSQL tables, all with row-level security', 'جدول PostgreSQL، جميعها بأمان على مستوى الصفوف') },
          { num: '3,600+', label: t('automated Playwright tests gate every deployment', 'اختبار Playwright آلي قبل كل نشر') },
          { num: '1,000+', label: t('community membership applications', 'طلب عضوية في المجتمع') },
          { num: '3,200+', label: t('check-ins across 82 community rides and events', 'تسجيل حضور في 82 رحلة وفعالية مجتمعية') },
        ],
        note: t('Figures as of 18 Dec 2026.', 'الأرقام حتى 18 ديسمبر 2026.'),
        figures: [{ src: '/mm-app.webp', w: 600, h: 800, narrow: true, alt: t('MicroMobility booking app on a phone: the event picker, with Open Sports Day at Jeddah Corniche Circuit', 'تطبيق حجز مايكروموبيليتي على الهاتف: اختيار الفعالية، وفيه اليوم الرياضي المفتوح في حلبة كورنيش جدة'), caption: t('The event picker in the booking app', 'اختيار الفعالية في تطبيق الحجز') }],
      },
    },
    {
      slug: null,
      id: 'micromobility-sa',
      icon: 'world',
      flow: flow(t('micromobility.sa at a glance', 'لمحة عن micromobility.sa'), [
        [t('Built with', 'مبني بـ'), 'Next.js · React'],
        [t('Brings together', 'يجمع'), t('Store · Experiences · Club · Events', 'المتجر · التجارب · النادي · الفعاليات')],
        [t('Languages', 'اللغات'), t('16 languages', '16 لغة')],
        [t('Status', 'الحالة'), t('Soft-launched', 'إطلاق تجريبي')],
      ]),
      award: t('Soft-launched', 'إطلاق تجريبي'),
      name: 'micromobility.sa',
      type: t('Main Company Website · Next.js', 'الموقع الرئيسي للشركة · Next.js'),
      desc: t(
        "MicroMobility's main website, soft-launched. Built in Next.js and React, it brings the store, experiences, club and events into one site in 16 languages.",
        'الموقع الرئيسي لمايكروموبيليتي، في إطلاق تجريبي. مبني بـNext.js وReact، ويجمع المتجر والتجارب والنادي والفعاليات في موقع واحد بـ16 لغة.'
      ),
      stack: ['Next.js', 'React'],
      links: [{ href: 'https://micromobility.sa/', icon: 'external', label: t('Visit the site', 'زيارة الموقع') }],
    },
    {
      slug: 'auj',
      icon: 'cart',
      flow: flow(t('AUJ architecture', 'بنية أوج'), [
        [t('Edge', 'الحافة'), t('ESP32-S3 · load cell + camera', 'خلية وزن وكاميرا · ESP32-S3')],
        [t('Transport', 'النقل'), t('MQTT events · HTTP clips', 'أحداث MQTT · مقاطع HTTP')],
        [t('Hub', 'الخادم المحلي'), 'FastAPI · PostgreSQL 16'],
        [t('ML', 'تعلم الآلة'), t('YOLOv12n · LightGBM · pricing rules', 'قواعد التسعير · YOLOv12n · LightGBM')],
        [t('Dashboard', 'لوحة التحكم'), t('React · live WebSocket', 'لوحة React · WebSocket مباشر')],
      ]),
      award: t('Senior Capstone 2025-26', 'مشروع تخرج 2025-26'),
      private: true,
      name: 'AUJ / <span lang="ar">أوج</span>',
      short: t('AUJ', 'أوج'),
      type: t('Smart Retail Shelf System', 'نظام أرفف تجزئة ذكي'),
      desc: t(
        'Dual-sensor smart shelf for small retailers: a load cell and camera on ESP32-S3 publish events over MQTT to a local FastAPI + PostgreSQL hub (29 REST routes, live WebSocket). A fine-tuned YOLOv12n verifier cross-checks every weight event against its camera clip, LightGBM quantile models (q10/q50/q90) forecast per-SKU demand, and a five-rule engine reprices within a ±15% band with a full audit log. Zero PII, fully offline, 143 passing integration tests, 80 SAR per shelf.',
        'رف تجزئة ذكي ثنائي الاستشعار للمتاجر الصغيرة: خلية وزن وكاميرا على ESP32-S3 تنشران الأحداث عبر MQTT إلى خادم محلي FastAPI مع PostgreSQL (29 نقطة REST مع WebSocket مباشر). يتحقق نموذج YOLOv12n من كل حدث وزن عبر مقطع الكاميرا، وتتنبأ نماذج LightGBM الكمّية (q10/q50/q90) بالطلب لكل صنف، ويعدّل محرك من خمس قواعد الأسعار ضمن نطاق ±15% مع سجل تدقيق كامل. دون أي بيانات شخصية، ويعمل دون اتصال، مع 143 اختبار تكامل ناجحاً وبكلفة 80 ريالاً للرف.'
      ),
      stack: ['ESP32-S3', 'MQTT', 'PostgreSQL', 'FastAPI', 'LightGBM', 'YOLOv12', 'ByteTrack', 'WebSocket', 'React'],
      links: [],
      study: {
        description: t(
          'Case study: AUJ, a smart retail shelf for small retailers. ESP32-S3 load cell and camera, FastAPI and PostgreSQL hub, YOLOv12n and LightGBM, fully offline, 143 integration tests.',
          'دراسة حالة: أوج، رف تجزئة ذكي للمتاجر الصغيرة. خلية وزن وكاميرا على ESP32-S3، وخادم FastAPI مع PostgreSQL، ونماذج YOLOv12n وLightGBM، يعمل دون اتصال، مع 143 اختبار تكامل.'
        ),
        problem: t(
          'Give a small Saudi retailer real-time shelf visibility: live inventory, customer behaviour, demand forecasts, and dynamic pricing, on commodity hardware, fully offline, with zero personally identifying data (PDPL-aligned) and an 80 SAR per-shelf budget.',
          'منح متاجر التجزئة الصغيرة في السعودية رؤية لحظية للرف: مخزون حي وسلوك عملاء وتنبؤ بالطلب وتسعير ديناميكي، على عتاد شائع، دون إنترنت، ودون أي بيانات تعريف شخصية (متوافق مع نظام حماية البيانات الشخصية) وبميزانية 80 ريالاً للرف.'
        ),
        role: [
          t('AUJ is my senior capstone at UBT (2025-26). I developed a smart shelf that lets small retailers track stock in real time, fully offline.',
            'أوج هو مشروع تخرجي في جامعة الأعمال والتكنولوجيا (2025-26). طوّرتُ رفاً ذكياً يتيح للمتاجر الصغيرة تتبع المخزون لحظياً ودون اتصال.'),
          t('Each shelf pairs a 10 Hz load cell running a four-state FSM with a camera: confirmed events publish over MQTT while an 8-frame clip uploads over HTTP. The local hub (FastAPI + PostgreSQL 16) cross-checks weight against a fine-tuned YOLOv12n verifier with a frame-diff fallback, tracks aisle behaviour with ByteTrack using transient IDs only, forecasts demand with LightGBM quantile models trained on the M5 dataset, and reprices daily through five rules in strict precedence inside a ±15% band.',
            'كل رف يجمع خلية وزن بتردد 10 هرتز مع آلة حالات رباعية وكاميرا: الأحداث المؤكدة تُنشر عبر MQTT بينما يُرفع مقطع من 8 إطارات عبر HTTP. يتحقق الخادم المحلي (FastAPI مع PostgreSQL 16) من الوزن عبر نموذج YOLOv12n مضبوط مع احتياطي فرق الإطارات، ويتتبع سلوك الممر بـ ByteTrack بمعرفات مؤقتة فقط، ويتنبأ بالطلب بنماذج LightGBM الكمّية المدربة على بيانات M5، ويعيد التسعير يومياً عبر خمس قواعد بأسبقية صارمة ضمن نطاق ±15%.'),
        ],
        result: t(
          'Pick-to-dashboard latency in seconds, every price change audit-logged, sensor disagreements raised as discrepancy alerts, and 143 integration tests passing against a real PostgreSQL instance. All data stays in the store: no cloud, no PII.',
          'زمن من الالتقاط إلى اللوحة بثوانٍ، وكل تغيير سعر مسجل للتدقيق، وأي تعارض بين الحساسين يُرفع تنبيه تضارب، و143 اختبار تكامل ناجحاً على قاعدة PostgreSQL حقيقية. كل البيانات تبقى داخل المتجر: لا سحابة ولا بيانات شخصية.'
        ),
        stats: [
          { num: '143', label: t('integration tests passing against a real PostgreSQL instance', 'اختبار تكامل ناجحاً على قاعدة PostgreSQL حقيقية') },
          { num: '29', label: t('REST routes, plus a live WebSocket', 'نقطة REST مع WebSocket مباشر') },
          { num: t('80 SAR', '80 ريالاً'), label: t('hardware budget per shelf', 'ميزانية العتاد لكل رف') },
          { num: '±15%', label: t('repricing band, with a full audit log', 'نطاق إعادة التسعير مع سجل تدقيق كامل') },
        ],
        figures: [{ src: '/auj-dashboard.webp', w: 1200, h: 357, alt: t('AUJ dashboard, Behavior tab: recent shelf picks with product, weight change and camera clip', 'لوحة أوج، تبويب السلوك: آخر عمليات الالتقاط من الرف مع المنتج وتغير الوزن ومقطع الكاميرا'), caption: t('Behavior tab on the live demo rig', 'تبويب السلوك على نموذج العرض الحي') }],
      },
    },
    {
      slug: 'sadeed',
      icon: 'search',
      flow: flow(t('Sadeed architecture', 'بنية سديد'), [
        [t('Capture', 'الالتقاط'), t('Browser extension', 'إضافة متصفح')],
        [t('Layer 1', 'الطبقة 1'), 'Great Expectations'],
        [t('Layer 2', 'الطبقة 2'), 'One-Class SVM'],
        [t('Layer 3', 'الطبقة 3'), 'Qwen 2.5 · Ollama'],
        [t('Result', 'النتيجة'), t('Detection 23% → 87.5%', 'الاكتشاف من 23% إلى 87.5%')],
      ]),
      award: t('GASTAT Finalist', 'متأهل لنهائيات الإحصاء'),
      name: 'Sadeed / <span lang="ar">سديد</span>',
      short: t('Sadeed', 'سديد'),
      type: t('Data Quality &amp; Validation Platform', 'منصة جودة البيانات والتحقق'),
      desc: t(
        'Real-time data quality guard for GASTAT field surveys: a browser extension that catches semantic contradictions (a 19-year-old "general manager", a salary with no job) as the record is typed, before submission. Three escalating layers: Great Expectations structural checks, a One-Class SVM statistical gatekeeper, and a local Arabic-capable LLM (Qwen 2.5 via Ollama) that explains each conflict. Detection lifted from 23% to 87.5% (F1 0.829 on real Labour Force Survey data) at over 97% precision, with zero data leaving the government network.',
        'حارس جودة لحظي لمسوح الهيئة العامة للإحصاء الميدانية: إضافة متصفح تكتشف التناقضات الدلالية (شاب عمره 19 سنة "مدير عام"، دخل مرتفع دون عمل) أثناء الإدخال وقبل إرسال الاستمارة. ثلاث طبقات متصاعدة: تحقق هيكلي عبر Great Expectations، وحارس إحصائي One-Class SVM، ونموذج لغوي محلي يدعم العربية (Qwen 2.5 عبر Ollama) يشرح سبب كل تعارض. ارتفع الاكتشاف من 23% إلى 87.5% (F1 = 0.829 على بيانات حقيقية من مسح القوى العاملة) بدقة تتجاوز 97%، دون خروج أي بيانات من الشبكة الحكومية.'
      ),
      stack: ['FastAPI', 'Redis', 'Great Expectations', 'One-Class SVM', 'Qwen 2.5', 'Ollama', 'Docker', 'Browser Ext.'],
      links: [{ href: 'https://github.com/malikaalnajjar/Sadeed_GAStat_Hackathon', icon: 'github', label: t('View on GitHub', 'عرض على GitHub') }],
      study: {
        description: t(
          'Case study: Sadeed, a real-time data quality guard for GASTAT field surveys. Anomaly detection rose from 23% to 87.5% at over 97% precision, with no data leaving the government network.',
          'دراسة حالة: سديد، حارس جودة بيانات لحظي لمسوح الهيئة العامة للإحصاء الميدانية. ارتفع اكتشاف الشذوذ من 23% إلى 87.5% بدقة تتجاوز 97%، دون خروج أي بيانات من الشبكة الحكومية.'
        ),
        problem: t(
          'Field surveys collect semantic contradictions rigid rule systems cannot see: a 19-year-old "general manager", a respondent with no job but a 12,000 SAR monthly income, work experience exceeding the respondent\'s age. Unreliable records reach the national data warehouse and are only discovered when re-collection is already expensive.',
          'في الاستبيانات الميدانية تظهر تناقضات دلالية لا تكتشفها القواعد الجامدة: شاب عمره 19 سنة مسماه "مدير عام"، ومستجيب بلا عمل بدخل 12,000 ريال شهرياً، وخبرة تتجاوز عمر صاحبها. تصل السجلات غير الموثوقة إلى مستودعات البيانات ولا يُكتشف التعارض إلا بعد فوات الأوان وبتكلفة عالية.'
        ),
        role: [
          t('I built Sadeed for the GASTAT Hackathon, where it reached the national finals: a browser extension that validates statistical survey records as they are typed.',
            'بنيتُ سديد لهاكاثون الهيئة العامة للإحصاء، حيث تأهل للنهائيات الوطنية: إضافة متصفح تتحقق من سجلات المسوح الإحصائية أثناء إدخالها.'),
          t('The extension validates each record live through three escalating layers: Great Expectations structural checks, a One-Class SVM gatekeeper that forwards only suspicious records at near-zero cost, and a swappable local LLM (Qwen 2.5 / Mistral 7B via Ollama, few-shot prompted, full Arabic support) that judges semantics and explains each conflict. Redis queues scale it to thousands of forms a day, and an open REST API integrates with any survey platform without modifying agency systems.',
            'تتحقق الإضافة من كل سجل لحظياً عبر ثلاث طبقات متصاعدة: تحقق هيكلي عبر Great Expectations، وحارس إحصائي One-Class SVM يمرر السجلات المشبوهة فقط بتكلفة شبه صفرية، ونموذج لغوي محلي قابل للتبديل (Qwen 2.5 / Mistral 7B عبر Ollama بأسلوب Few-Shot وبدعم عربي كامل) يحكم دلالياً ويشرح سبب التعارض. طوابير Redis تتيح معالجة آلاف الاستمارات يومياً، وREST API مفتوح يتكامل مع أي منصة استبيان دون تعديل أنظمة الجهة.'),
        ],
        result: t(
          'Anomaly detection rose from 23% with rules alone (F1 0.374) to 87.5% (F1 0.829 on real Labour Force Survey records) at over 97% precision with fewer than 5 false positives. Citizen data never leaves the government network. Qualified to the national GASTAT Hackathon finals.',
          'ارتفع اكتشاف الشذوذ من 23% بالقواعد وحدها (F1 = 0.374) إلى 87.5% (F1 = 0.829 على سجلات حقيقية من مسح القوى العاملة) بدقة تتجاوز 97% وأقل من 5 إنذارات كاذبة. بيانات المواطنين لا تغادر الشبكة الحكومية، مع التأهل لنهائيات هاكاثون الهيئة الوطني.'
        ),
        stats: [
          { num: '87.5%', label: t('anomaly detection, up from 23% with rules alone', 'اكتشاف الشذوذ، ارتفاعاً من 23% بالقواعد وحدها') },
          { num: '0.829', label: t('F1 on real Labour Force Survey records, up from 0.374', 'F1 على سجلات حقيقية من مسح القوى العاملة، ارتفاعاً من 0.374') },
          { num: '97%+', label: t('precision, with fewer than 5 false positives', 'دقة، مع أقل من 5 إنذارات كاذبة') },
          { num: t('Zero', 'صفر'), label: t('data leaving the government network', 'بيانات تغادر الشبكة الحكومية') },
        ],
        figures: [],
      },
    },
    {
      slug: 'tayseer',
      icon: 'user',
      flow: flow(t('Tayseer architecture', 'بنية تيسير'), [
        [t('Sense', 'الاستشعار'), t('LiDAR · RealSense · encoders', 'مشفرات العجلات · LiDAR · RealSense')],
        [t('Edge AI', 'ذكاء طرفي'), 'Jetson Nano · ROS'],
        [t('Navigate', 'التنقل'), t('Autonomous navigation', 'تنقل ذاتي')],
        [t('Assist', 'المساعدة'), t('Travel assistant app', 'تطبيق مساعد السفر')],
        [t('Secure', 'الأمان'), 'TLS 1.3 · AES-256 · MFA'],
      ]),
      award: t('Top 15 / 500+ Teams', 'أفضل 15 / +500 فريق'),
      private: true,
      name: 'Tayseer / <span lang="ar">تيسير</span>',
      short: t('Tayseer', 'تيسير'),
      type: t('Autonomous Smart Wheelchair + Travel Assistant App · AVITHON 2025 (GACA)', 'كرسي متحرك ذاتي القيادة وتطبيق مساعد سفر · أفيثون 2025 (هيئة الطيران المدني)'),
      desc: t(
        "Autonomous smart wheelchair paired with a travel assistant app, giving passengers with disabilities full airport independence: ROS mapping with LiDAR, a RealSense depth camera, and wheel encoders fused on Jetson Nano edge AI, with smart routing, emergency monitoring, and adaptive communication for deaf and blind travellers, bookable directly from airline websites. Security by design: TLS 1.3 in transit, AES-256 at rest, MFA with role-based access, and auto-deletion of personal data after boarding (ECC-2 / ISO 27001 aligned). Top 15 of 500+ teams at GACA's AVITHON 2025.",
        'كرسي متحرك ذكي ذاتي القيادة مع تطبيق مساعد سفر يمنح ذوي الإعاقة استقلالية كاملة في المطار: خرائط ROS مع LiDAR وكاميرا عمق RealSense ومشفرات العجلات مدموجة على Jetson Nano بذكاء اصطناعي طرفي، مع توجيه ذكي ومراقبة طوارئ وتواصل متكيف للصم والمكفوفين، ويُحجز مباشرة من مواقع شركات الطيران. أمان بالتصميم: TLS 1.3 أثناء النقل وAES-256 عند التخزين وMFA وحذف تلقائي للبيانات الشخصية بعد الصعود (بمواءمة ECC-2 وISO 27001). ضمن أفضل 15 من بين أكثر من 500 فريق في أفيثون 2025.'
      ),
      stack: ['Jetson Nano', 'ROS', 'LiDAR', 'RealSense', 'Edge AI', 'TLS 1.3', 'AES-256', 'Python'],
      links: [],
      study: {
        description: t(
          "Case study: Tayseer, an autonomous smart wheelchair and travel assistant app for airports. Ranked Top 15 of 500+ teams at GACA's AVITHON 2025.",
          'دراسة حالة: تيسير، كرسي متحرك ذكي ذاتي القيادة وتطبيق مساعد سفر للمطارات. ضمن أفضل 15 من بين أكثر من 500 فريق في أفيثون 2025 من هيئة الطيران المدني.'
        ),
        problem: t(
          'Airports overwhelm travellers with disabilities: manual assistance is slow, unreliable, or unavailable at peak times, and existing wheelchairs offer no independence, leaving elderly, blind, deaf, and mobility-impaired passengers lost, dependent on others, and anxious about missing flights or medical emergencies.',
          'المطارات مرهقة للمسافرين ذوي الإعاقة: المساعدة اليدوية بطيئة أو غير متاحة وقت الذروة، والكراسي المتحركة الحالية لا توفر أي استقلالية، فيشعر كبار السن والمكفوفون والصم وذوو الإعاقة الحركية بالضياع والاعتماد على الآخرين والقلق من تفويت الرحلات أو الطوارئ الطبية.'
        ),
        role: [
          t('Data scientist on a five-member team at AVITHON 2025, the hackathon of the General Authority of Civil Aviation (GACA).',
            'عالم البيانات في فريق من خمسة أعضاء في أفيثون 2025، هاكاثون الهيئة العامة للطيران المدني.'),
          t('We built an autonomous wheelchair fusing ROS mapping, LiDAR, a RealSense depth camera, and wheel encoders on Jetson Nano edge AI, paired with a tablet travel assistant offering smart routing, emergency monitoring, and adaptive communication, bookable through airline websites. Security by design: TLS 1.3 in transit, AES-256 at rest, MFA with role-based access, auto-deletion of personal data post-boarding, manual override, and offline operation.',
            'بنينا كرسياً متحركاً ذاتي القيادة يدمج خرائط ROS مع LiDAR وكاميرا عمق RealSense ومشفرات العجلات على Jetson Nano بذكاء اصطناعي طرفي، مع تطبيق مساعد سفر على جهاز لوحي بتوجيه ذكي ومراقبة طوارئ وتواصل متكيف، ويُحجز عبر مواقع شركات الطيران. أمان بالتصميم: TLS 1.3 وAES-256 وMFA بصلاحيات حسب الدور وحذف تلقائي للبيانات بعد الصعود مع تحكم يدوي وعمل دون اتصال.'),
        ],
        result: t(
          "Field research at King Abdulaziz International Airport (interviews with security officers, a counter shift supervisor, and disability support staff) validated the need: assistance buckles at peak hours and many passengers are too shy to ask for it. Ranked Top 15 of 500+ teams nationwide at GACA's AVITHON 2025.",
          'بحث ميداني في مطار الملك عبدالعزيز الدولي (مقابلات مع ضباط الأمن ومشرف الكاونتر وموظفي خدمات ذوي الإعاقة) أكد الحاجة: المساعدة تنهار وقت الذروة وكثير من المسافرين يخجلون من طلبها. المرتبة ضمن أفضل 15 من أكثر من 500 فريق في أفيثون 2025 من هيئة الطيران المدني.'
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
      icon: 'pin',
      flow: flow(t('Masra architecture', 'بنية مَسرَى'), [
        [t('App', 'التطبيق'), 'Flutter · Mapbox'],
        [t('Backend', 'الخادم'), 'Node.js · PostgreSQL · Stripe'],
        [t('Sensors', 'الحساسات'), 'AWS IoT Core'],
        [t('ML', 'تعلم الآلة'), 'SageMaker · scikit-learn'],
        [t('Guides', 'المرشدون'), t('Guide video + GPS → route', 'فيديو المرشد وGPS إلى مسار')],
      ]),
      award: t('Aseer Tabtaker 2025', 'عسير تبتكر 2025'),
      private: true,
      name: 'Masra / <span lang="ar">مَسرَى</span>',
      type: t('Smart Adventure Tourism Platform', 'منصة سياحة مغامرات ذكية'),
      desc: t(
        'Adventure-tourism platform making Aseer\'s mountain trails safe and bookable: a Flutter + Mapbox app with trail booking, an AI + IoT early-warning system (AWS IoT Core, SageMaker) watching trail conditions, a network of accredited local guides, and a gamified "Aseer Peaks Passport" stamped per completed trail. Its "Peaks Guide" feature lets certified guides film undocumented trails, and AI drafts the optimal route with rest, danger, and service points from video + GPS for expert review. Presented to the Aseer Development Authority at Aseer Tabtaker 2025.',
        'منصة سياحة مغامرات تجعل مسارات عسير الجبلية آمنة وقابلة للحجز: تطبيق Flutter مع Mapbox يشمل حجز الرحلات، ونظام إنذار مبكر بالذكاء الاصطناعي وإنترنت الأشياء (AWS IoT Core وSageMaker) يراقب حالة المسارات، وشبكة مرشدين محليين معتمدين، و"جواز قمم عسير" الرقمي يُختم عند إكمال كل مسار. وعبر خاصية "دليل القمم" يصوّر المرشد المعتمد المسارات غير الموثقة فيولّد الذكاء الاصطناعي المسار الأمثل ونقاط الاستراحة والخطر والخدمات لمراجعة فريق مختص. قُدم لهيئة تطوير منطقة عسير في هاكاثون عسير تبتكر 2025.'
      ),
      stack: ['Flutter', 'Mapbox', 'Node.js', 'PostgreSQL', 'FastAPI', 'AWS SageMaker', 'AWS IoT Core', 'Stripe'],
      links: [],
      accordion: [
        t("Aseer's hiking sector is held back by trails nobody knows, serious safety gaps (brain injuries account for 74% of hiking deaths, hitting inexperienced visitors hardest), slow mountain rescue on remote routes, and no unified platform connecting accredited guides with tourists.",
          'قطاع الهايكنج في عسير تعيقه مسارات غير معروفة وفجوات سلامة خطيرة (الإصابات الدماغية تمثل 74% من وفيات الهايكنج وتصيب عديمي الخبرة أكثر)، وبطء الإنقاذ الجبلي في المسارات النائية، وغياب منصة موحدة تربط المرشدين المعتمدين بالسياح.'),
        t('As AI developer on a five-member team: a Flutter + Mapbox app backed by Node.js/Express and PostgreSQL, with Python/FastAPI and scikit-learn models on AWS SageMaker. AWS IoT Core sensors feed the trail early-warning system; the "Peaks Guide" flow turns a certified guide\'s trail video + GPS into a draft route with rest, danger, and service points for expert review; QR entry manages trail access, with Stripe payments and OpenWeatherMap forecasts.',
          'بصفتي مطور الذكاء الاصطناعي في فريق من خمسة أعضاء: تطبيق Flutter مع Mapbox بخلفية Node.js/Express وPostgreSQL، ونماذج Python/FastAPI وscikit-learn على AWS SageMaker. حساسات AWS IoT Core تغذي نظام الإنذار المبكر بحالة المسار، وخاصية "دليل القمم" تحوّل فيديو المرشد وموقعه الجغرافي إلى مسار مقترح بنقاط الاستراحة والخطر والخدمات لمراجعة المختصين، مع تنظيم الدخول بنظام QR ومدفوعات Stripe وطقس OpenWeatherMap.'),
        t('A three-phase rollout (Abha pilot, Aseer-wide expansion, national integration with Visit Saudi) projecting 100+ local guide jobs within three years, presented to the Aseer Development Authority at Aseer Tabtaker 2025, in a global adventure-tourism market forecast to reach $2 trillion by 2032.',
          'خطة إطلاق من ثلاث مراحل (تجربة في أبها، ثم توسع إقليمي في عسير، ثم تكامل وطني مع روح السعودية) تستهدف أكثر من 100 فرصة عمل للمرشدين المحليين خلال ثلاث سنوات، قُدمت لهيئة تطوير منطقة عسير في هاكاثون عسير تبتكر 2025، في سوق عالمي لسياحة المغامرات يُتوقع أن يبلغ 2 تريليون دولار بحلول 2032.'),
      ],
    },
  ],
};

export const skills = {
  tag: t('Tech Stack', 'التقنيات'),
  title: t('Technical <span>Arsenal</span>', 'ترسانتي <span>التقنية</span>'),
  sub: t('What I use in production and in my projects', 'ما أستخدمه في الإنتاج وفي مشاريعي'),
  cats: [
    { icon: 'code', cls: 'p', title: t('Web &amp; Backend', 'الويب والخلفية'), items: ['JavaScript', 'TypeScript', 'Next.js', 'React', 'Astro', 'PostgreSQL (PL/pgSQL, RLS)', 'Supabase (Auth, Realtime)', 'Cloudflare Pages &amp; Workers', 'PWA / Service Workers', 'IndexedDB', 'REST APIs &amp; WebSocket', 'FastAPI'] },
    { icon: 'chart', cls: 'pk', title: t('Data &amp; ML', 'البيانات وتعلم الآلة'), items: ['Python (Pandas, NumPy, scikit-learn)', 'SQL', 'Great Expectations', 'Redis', 'LightGBM', 'One-Class SVM', 'YOLO / ByteTrack', 'Ollama / Local LLMs', 'Power BI (DAX, Power Query)'] },
    { icon: 'cloud', cls: 'c', title: t('Cloud, DevOps &amp; Testing', 'السحابة وDevOps والاختبار'), items: ['AWS (DEA-C01, SAA-C03)', 'Docker', 'Kubernetes (Helm)', 'GitHub Actions', 'Azure DevOps', 'Playwright', 'pytest', 'Git', 'Linux / Bash'] },
    { icon: 'chip', cls: 'g', title: t('IoT &amp; Edge', 'إنترنت الأشياء والحافة'), items: ['ESP32-S3', 'MQTT', 'Jetson Nano', 'ROS', 'LiDAR', 'RealSense'] },
  ],
  alsoLabel: t('Also trained in (certification coursework)', 'تدرّبت أيضاً على (ضمن مسارات الشهادات)'),
  also: ['Apache Kafka', 'dbt', 'Apache Iceberg', 'AWS Glue', 'Athena', 'Lambda', 'Tableau', 'QuickSight', 'R', 'Excel (Advanced)', 'Matplotlib', 'Seaborn'],
};

const m = {
  jan: 'يناير', feb: 'فبراير', mar: 'مارس', jun: 'يونيو', jul: 'يوليو', nov: 'نوفمبر', dec: 'ديسمبر',
};
const valid = (en, ar) => t(`Valid until ${en}`, `صالحة حتى ${ar}`);

export const certs = {
  tag: t('Credentials', 'الشهادات'),
  title: t('Industry <span>Expertise</span>', 'الشهادات <span>الاحترافية</span>'),
  sub: t('Recognized credentials across cloud, data, and management', 'اعتمادات معترف بها في السحابة والبيانات والإدارة'),
  groups: [
    {
      label: t('Amazon Web Services', 'خدمات أمازون السحابية'),
      items: [
        { logo: 'aws', fb: 'AWS', name: 'Data Engineer Associate', issuer: 'Amazon Web Services', date: t('DEA-C01 · Mar 2026', `DEA-C01 · ${m.mar} 2026`), valid: valid('Mar 2029', `${m.mar} 2029`), href: 'https://cp.certmetrics.com/amazon/en/public/verify/credential/e8f3f85e0d1d48ca96ae3df34a5c1d8b' },
        { logo: 'aws', fb: 'AWS', name: 'Solutions Architect Associate', issuer: 'Amazon Web Services', date: t('SAA-C03 · Feb 2026', `SAA-C03 · ${m.feb} 2026`), valid: valid('Feb 2029', `${m.feb} 2029`), href: 'https://cp.certmetrics.com/amazon/en/public/verify/credential/2269df70c0b541a7b84f18c44f1af1d7' },
        { logo: 'aws', fb: 'AWS', name: 'Cloud Practitioner', issuer: 'Amazon Web Services', date: t('CLF-C02 · Dec 2025', `CLF-C02 · ${m.dec} 2025`), valid: valid('Dec 2028', `${m.dec} 2028`), href: 'https://cp.certmetrics.com/amazon/en/public/verify/credential/8b49917149eb4b62b2511ab26977c150' },
      ],
    },
    {
      label: t('Data Engineering &amp; Analytics', 'هندسة البيانات والتحليلات'),
      items: [
        { logo: 'dama', fb: 'DAMA', name: 'Certified Data Management Prof.', issuer: 'DAMA International', date: t('CDMP · Jan 2026', `CDMP · ${m.jan} 2026`), href: 'https://certificates.cdmp.info/23a27237-e1f7-4983-ae06-1fe4cac8e6b5' },
        { logo: 'ibm', fb: 'IBM', name: 'Data Engineering Professional Cert.', issuer: 'IBM', date: t('Dec 2025', `${m.dec} 2025`), href: 'https://www.coursera.org/account/accomplishments/professional-cert/GQ6JVF1IX8DX' },
        { logo: 'comptia', fb: 'CompTIA', name: 'CompTIA Data+', issuer: 'CompTIA', date: t('DA0-001 · Nov 2025', `DA0-001 · ${m.nov} 2025`), valid: valid('Nov 2028', `${m.nov} 2028`), href: 'https://cp.certmetrics.com/CompTIA/en/public/verify/credential/d0b8a00c6d3741958627fa9111521119' },
        { logo: 'google', fb: 'Google', name: 'Google Data Analytics Certificate', issuer: 'Google', date: t('Dec 2025', `${m.dec} 2025`), href: 'https://www.coursera.org/account/accomplishments/professional-cert/0KKNTJTVIPTL' },
        { logo: 'datacamp', fb: 'DataCamp', name: 'Associate Data Engineer in SQL', issuer: 'DataCamp', date: t('Jun 2025', `${m.jun} 2025`), href: 'https://www.datacamp.com/completed/statement-of-accomplishment/track/72b470664c1ee41d4f4402e67b110d8fa0a0d6a5' },
        { text: 'KAUST', name: 'Advanced AI Specialization', issuer: 'King Abdullah University of Science &amp; Technology', date: t('Jan to Feb 2025', `${m.jan} إلى ${m.feb} 2025`) },
      ],
    },
    {
      label: t('Professional &amp; Management', 'احترافية وإدارية'),
      items: [
        { logo: 'pmi', fb: 'PMI', name: 'Certified Associate in Project Mgmt', issuer: 'Project Management Institute', date: t('CAPM · Jan 2026', `CAPM · ${m.jan} 2026`), href: 'https://www.credly.com/badges/d742f1a6-64b2-4faf-92ae-f039d93beb1f/linked_in_profile' },
        { logo: 'google', fb: 'Google', name: 'Google Project Management Cert.', issuer: 'Google', date: t('Jan 2026', `${m.jan} 2026`), href: 'https://www.coursera.org/account/accomplishments/professional-cert/QQUN7XEULA6Z' },
        { logo: 'mckinsey', fb: 'McKinsey', name: 'McKinsey Forward Program', issuer: 'McKinsey &amp; Company', date: t('Jul 2025', `${m.jul} 2025`), href: 'https://www.credly.com/badges/41e7dde9-0e57-4d69-a4c9-40777bfee88c/public_url' },
      ],
    },
  ],
};

export const awards = {
  tag: t('Achievements', 'الإنجازات'),
  title: t('Awards &amp; <span>Impact</span>', 'الجوائز و<span>الأثر</span>'),
  sub: t('Beyond the code: competing and delivering', 'ما وراء الكود: منافسة وإنجاز'),
  list: [
    { icon: 'trophy', title: t('Top 15 Nationwide: AVITHON 2025', 'أفضل 15 على مستوى المملكة: أفيثون 2025'), org: t('GACA, General Authority of Civil Aviation', 'الهيئة العامة للطيران المدني'), desc: t('Ranked Top 15 of 500+ teams with Project Tayseer, an autonomous wheelchair designed from field research at KAIA Jeddah Airport.', 'ضمن أفضل 15 من بين أكثر من 500 فريق بمشروع تيسير، كرسي متحرك ذاتي القيادة صُمم بناءً على بحث ميداني في مطار الملك عبدالعزيز بجدة.'), date: t('Jul 2025', `${m.jul} 2025`) },
    { icon: 'flag', title: t('National Finalist: GASTAT Hackathon', 'متأهل للنهائيات الوطنية: هاكاثون الهيئة العامة للإحصاء'), org: t('GASTAT, General Authority for Statistics', 'الهيئة العامة للإحصاء'), desc: t('Reached the national finals with Sadeed, a real-time data-quality guard that raised anomaly detection from 23% to 87.5% on Labour Force Survey data.', 'التأهل للنهائيات الوطنية بمشروع سديد، حارس جودة بيانات لحظي رفع اكتشاف الشذوذ من 23% إلى 87.5% على بيانات مسح القوى العاملة.'), date: t('2026', '2026') },
    { icon: 'star', title: t('2nd Place: Project Management Championship', 'المركز الثاني: بطولة إدارة المشاريع'), org: t('Beyond Company · Saudi Arabia', 'شركة Beyond · السعودية'), desc: t('2nd of 30+ teams. Scored highest in planning, risk management, and stakeholder communication across all judging categories.', 'الثاني من بين أكثر من 30 فريقاً، بأعلى الدرجات في التخطيط وإدارة المخاطر والتواصل مع أصحاب المصلحة.'), date: t('Dec 2025', `${m.dec} 2025`) },
  ],
};

export const contact = {
  tag: t('Contact', 'تواصل'),
  title: t("Let's <span>Connect</span>", 'لنبقَ على <span>تواصل</span>'),
  sub: t("Have a project, a role or a question? I'd love to hear from you.", 'لديك مشروع أو فرصة أو سؤال؟ يسعدني تواصلك.'),
  heading: t('Ready to build something impactful?', 'جاهزون لبناء شيء ذي أثر؟'),
  body: t(
    "I'm a Software Engineer at MicroMobility and an IT Co-op Trainee at Sela in Jeddah, and I enjoy building systems people rely on every day. Reach out about projects, collaborations or roles.",
    'أعمل مهندس برمجيات في مايكروموبيليتي ومتدرباً تعاونياً في تقنية المعلومات لدى صلة في جدة، وأستمتع ببناء أنظمة يعتمد عليها الناس كل يوم. تواصل معي بخصوص المشاريع أو التعاون أو الفرص الوظيفية.'
  ),
  formTitle: t('Send a Message', 'أرسل رسالة'),
  formSub: t("I'll get back to you within 24 hours.", 'سأرد عليك خلال 24 ساعة.'),
  name: t('Name', 'الاسم'),
  namePh: t('Your name', 'اسمك'),
  emailLabel: t('Email', 'البريد الإلكتروني'),
  message: t('Message', 'الرسالة'),
  messagePh: t('Tell me about the opportunity...', 'حدثني عن الفرصة...'),
  honeypot: t('Leave this field empty', 'اترك هذا الحقل فارغاً'),
  send: t('Send Message', 'أرسل الرسالة'),
  sending: t('Sending…', 'جارٍ الإرسال…'),
  ok: t('Thank you, your message was sent. I will reply by email.', 'شكراً لك، تم إرسال رسالتك. سأرد عليك عبر البريد الإلكتروني.'),
  fail: t('Your message could not be sent. Please try again, or email malik-naj@hotmail.com.', 'تعذّر إرسال رسالتك. حاول مرة أخرى، أو راسلني على malik-naj@hotmail.com.'),
  errName: t('Please enter your name.', 'يرجى إدخال اسمك.'),
  errEmail: t('Please enter a valid email address.', 'يرجى إدخال بريد إلكتروني صحيح.'),
  errMessage: t('Please write a message.', 'يرجى كتابة رسالة.'),
};

export const notFound = {
  label: t('Page not found', 'الصفحة غير موجودة'),
  heading: t("This page doesn't exist", 'هذه الصفحة غير موجودة'),
  body: t('The URL you followed may be broken, or the page may have been moved. Head back to the portfolio.', 'قد يكون الرابط الذي اتبعته معطلاً، أو ربما نُقلت الصفحة. عد إلى الصفحة الرئيسية.'),
  back: t('Back to Portfolio', 'العودة إلى الرئيسية'),
};
