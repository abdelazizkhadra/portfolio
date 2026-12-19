import type { L } from '@/lib/i18n';

/**
 * All personal information lives here. Edit this file to update the site.
 * Only facts Abdelaziz confirmed are used. Leave a list empty to hide its block.
 */
export const profile = {
  name: { ar: 'عبد العزيز خضرة', en: 'Abdelaziz Khadra' } as L,
  title: { ar: 'مطوّر تطبيقات موبايل ومصمم تجربة مستخدم', en: 'Mobile App Developer & UI/UX Designer' } as L,
  oneLine: {
    ar: 'أبني تطبيقات أندرويد بلغة Java وأصمّم تجربتها في Figma.',
    en: 'I build Android apps with Java and design the experiences behind them in Figma.',
  } as L,
  heroBio: {
    ar: 'طالب تصميم وبرمجة تطبيقات الموبايل في الكلية الجامعية للعلوم التطبيقية. آخذ التطبيق من أول سؤال عن المستخدم حتى نسخة تعمل، وأهتم بأن تكون التطبيقات بسيطة، عربية أولاً، وتحل مشكلات يومية.',
    en: 'Mobile Application Design & Programming student at UCAS. I take apps from the first user question to a working build, and I care about simple, Arabic-first apps that solve everyday problems.',
  } as L,
  location: { ar: 'غزة، فلسطين', en: 'Gaza, Palestine' } as L,
  email: 'azizkhadra00@gmail.com',
  phone: '+972 56-684-3618',
  whatsapp: '972566843618',
  links: {
    github: 'https://github.com/abdelazizkhadra',
    linkedin: 'https://www.linkedin.com/in/abdelaziz-khadra-701481362',
    behance: 'https://www.behance.net/abdeleakhadra',
    figma: 'https://www.figma.com/@khadrarami00',
    x: 'https://x.com/azzouz_02',
  },
  /** Formspree form id (formspree.io). Empty = the form opens the visitor's email app instead. */
  formspreeId: '',
  cvFile: '/Abdelaziz-Khadra-CV.pdf',

  about: {
    ar: [
      'أنا عبد العزيز خضرة، طالب بكالوريوس في تخصص تصميم وبرمجة تطبيقات الموبايل في الكلية الجامعية للعلوم التطبيقية (UCAS) بغزة، بدأت دراستي عام 2023 وأتوقع التخرج عام 2028.',
      'أعمل في المساحة بين التصميم والبرمجة: أبدأ بفهم المستخدم ومشكلته، ثم أرسم الهياكل الأولية وأبني نظام تصميم، ثم أنفّذ التطبيق بلغة Java مع XML و Room Database. أفضّل أن أعمل على المشروع من أوله إلى آخره، لأن ذلك يعلّمني كيف يؤثر كل قرار تصميمي على الكود والعكس.',
      'أطوّر نفسي حالياً في Flutter و Dart، وأستخدم أدوات الذكاء الاصطناعي في البحث والتصميم والبرمجة. هدفي أن أعمل مطوّر تطبيقات موبايل ومصمم تجربة مستخدم في فريق يبني منتجات حقيقية يستخدمها الناس كل يوم.',
    ],
    en: [
      'I am Abdelaziz Khadra, a Bachelor\'s student in Mobile Application Design & Programming at the University College of Applied Sciences (UCAS) in Gaza. I started in 2023 and expect to graduate in 2028.',
      'I work in the space between design and code. I start by understanding the user and their problem, sketch wireframes, build a design system, then implement the app in Java with XML and Room Database. I like owning a project end to end, because it shows me how every design decision affects the code, and the other way around.',
      'I am currently learning Flutter and Dart, and I use AI tools for research, design and coding. My goal is to join a team as a mobile developer and UI/UX designer, building real products people use every day.',
    ],
  } as Record<'ar' | 'en', string[]>,

  skills: [
    { group: { ar: 'لغات البرمجة', en: 'Programming Languages' }, items: ['Java', 'XML', 'Data Structures'] },
    { group: { ar: 'تطوير أندرويد', en: 'Android Development' }, items: ['Android Studio', 'XML Layouts', 'RTL / LTR layouts', 'Offline-first'] },
    { group: { ar: 'تصميم UI/UX', en: 'UI/UX Design' }, items: ['Figma', 'User Research', 'Wireframing', 'Prototyping', 'Design Systems', 'Accessibility'] },
    { group: { ar: 'قواعد البيانات والتخزين', en: 'Database & Storage' }, items: ['Room Database', 'SQLite'] },
    { group: { ar: 'أدوات التطوير', en: 'Development Tools' }, items: ['Git', 'GitHub', 'Android Studio', 'Figma'] },
    { group: { ar: 'أدوات الذكاء الاصطناعي', en: 'AI Tools' }, items: ['Claude', 'ChatGPT', 'Gemini', 'Codex'] },
    { group: { ar: 'أتعلّمها الآن', en: 'Currently Learning' }, items: ['Flutter', 'Dart', 'HTML / CSS'], learning: true },
  ] as { group: L; items: string[]; learning?: boolean }[],

  experience: [
    {
      title: { ar: 'تطوير أندرويد بلغة Java', en: 'Android development with Java' },
      body: { ar: 'بناء تطبيقات كاملة بلغة Java في Android Studio، من الشاشات حتى منطق البيانات.', en: 'Building complete apps in Java with Android Studio, from screens to data logic.' },
      proof: 'mikhzaan',
    },
    {
      title: { ar: 'تصميم الواجهات بـ XML', en: 'XML layout design' },
      body: { ar: 'تنفيذ واجهات تدعم العربية والإنجليزية (RTL و LTR) باستخدام start و end فقط.', en: 'Layouts that support Arabic and English (RTL and LTR) using start/end only.' },
      proof: 'mikhzaan',
    },
    {
      title: { ar: 'Room Database و SQLite', en: 'Room Database & SQLite' },
      body: { ar: 'تنظيم المنتجات وحركاتها محلياً، والتحقق من الكمية قبل كل عملية صرف لمنع الرصيد السالب.', en: 'Storing products and their movements locally, validating quantity before every stock-out to prevent negative stock.' },
      proof: 'mikhzaan',
    },
    {
      title: { ar: 'بنية التطبيق', en: 'Application architecture' },
      body: { ar: 'فصل البيانات عن الواجهة، وتصميم يعمل دون إنترنت ويحفظ كل حركة كقيد مستقل.', en: 'Separating data from UI, offline-first design, and recording every stock movement as its own entry.' },
      proof: 'mikhzaan',
    },
    {
      title: { ar: 'تتبّع الأخطاء وإصلاحها', en: 'Debugging' },
      body: { ar: 'تتبّع مشكلات تحديث الكميات وتزامن البيانات حتى تبقى الأرصدة صحيحة.', en: 'Tracing quantity-update and data-consistency bugs until balances stay correct.' },
      proof: 'mikhzaan',
    },
    {
      title: { ar: 'Git و GitHub', en: 'Git & GitHub' },
      body: { ar: 'إدارة إصدارات الكود ونشر المشاريع على GitHub.', en: 'Version control and publishing projects on GitHub.' },
      proof: undefined,
    },
  ] as { title: L; body: L; proof?: string }[],

  education: {
    school: { ar: 'الكلية الجامعية للعلوم التطبيقية (UCAS)، غزة', en: 'University College of Applied Sciences (UCAS), Gaza' } as L,
    degree: { ar: 'بكالوريوس، تصميم وبرمجة تطبيقات الموبايل', en: 'Bachelor\'s, Mobile Application Design & Programming' } as L,
    years: { ar: '2023 – 2028 (متوقع)', en: '2023 – 2028 (expected)' } as L,
    gpa: { ar: 'المعدل التراكمي الحالي: 85%', en: 'Current GPA: 85%' } as L,
  },
  /** Courses and certificates. Add an item when you finish one. */
  training: [
    { ar: 'دبلوم تصميم وتطوير تطبيقات الموبايل (قيد الدراسة)', en: 'Diploma in Mobile Application Design & Development (in progress)' },
    { ar: 'ورشة «AI for Palestine»', en: '"AI for Palestine" workshop' },
    { ar: 'ورش في استخدام أدوات الذكاء الاصطناعي', en: 'Workshops on applied AI tools' },
    { ar: 'ورش متعددة في تطوير تطبيقات الموبايل', en: 'Multiple workshops on mobile app development' },
  ] as L[],
  certificates: [] as { name: L; issuer: L; date: string; url?: string }[],

  ai: [
    { area: { ar: 'تصميم UI/UX', en: 'UI/UX design' }, how: { ar: 'توليد أفكار للتخطيط، ومراجعة النصوص في الواجهات، وفحص سهولة الاستخدام قبل الاختبار مع الناس.', en: 'Layout ideas, reviewing interface copy, and checking usability issues before testing with people.' } },
    { area: { ar: 'تطوير التطبيقات', en: 'App development' }, how: { ar: 'شرح الأخطاء واقتراح حلول، ومراجعة الكود، مع فهم كل سطر قبل اعتماده.', en: 'Explaining errors, suggesting fixes and reviewing code, while understanding every line before I keep it.' } },
    { area: { ar: 'العصف الذهني', en: 'Brainstorming' }, how: { ar: 'توسيع الأفكار الأولى للمشروع ومقارنة الخيارات قبل البدء.', en: 'Expanding early project ideas and comparing options before I start.' } },
    { area: { ar: 'البحث', en: 'Research' }, how: { ar: 'تلخيص المصادر وتحليل المنافسين وتجهيز أسئلة المقابلات.', en: 'Summarising sources, competitor analysis and preparing interview questions.' } },
    { area: { ar: 'كتابة المحتوى', en: 'Content creation' }, how: { ar: 'صياغة أوصاف المشاريع والنصوص بلغتين ثم تحريرها بأسلوبي.', en: 'Drafting project descriptions and bilingual copy, then editing it in my own voice.' } },
    { area: { ar: 'الإنتاجية', en: 'Productivity' }, how: { ar: 'تقسيم المشروع إلى مراحل وخطط، وتوثيق القرارات.', en: 'Breaking projects into phases and plans, and documenting decisions.' } },
  ] as { area: L; how: L }[],
  aiTools: ['Claude', 'ChatGPT', 'Gemini', 'Codex'],

  languages: [
    { name: { ar: 'العربية', en: 'Arabic' }, level: { ar: 'اللغة الأم', en: 'Native' } },
    { name: { ar: 'الإنجليزية', en: 'English' }, level: { ar: 'متوسط', en: 'Intermediate' } },
  ] as { name: L; level: L }[],
};
