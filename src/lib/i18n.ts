export const locales = ['ar', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'ar';
export type L = Record<Locale, string>;

export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);
export const dir = (l: Locale) => (l === 'ar' ? 'rtl' : 'ltr');
export const other = (l: Locale): Locale => (l === 'ar' ? 'en' : 'ar');
export const t = (v: L, l: Locale) => v[l];

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://abdelazizkhadra.vercel.app').replace(/\/$/, '');
export const LAST_UPDATED = '2026-12-15';

export const ui = {
  nav: {
    projects: { ar: 'المشاريع', en: 'Projects' },
    caseStudy: { ar: 'دراسة الحالة', en: 'Case study' },
    about: { ar: 'من أنا', en: 'About' },
    resume: { ar: 'السيرة الذاتية', en: 'Resume' },
    contact: { ar: 'تواصل', en: 'Contact' },
    menu: { ar: 'القائمة', en: 'Menu' },
    close: { ar: 'إغلاق القائمة', en: 'Close menu' },
    skip: { ar: 'تخطَّ إلى المحتوى', en: 'Skip to content' },
    home: { ar: 'الصفحة الرئيسية', en: 'Home' },
    switchLang: { ar: 'English', en: 'العربية' },
    switchLangLabel: { ar: 'Switch to English', en: 'التبديل إلى العربية' },
    theme: { ar: 'تبديل الوضع الفاتح والداكن', en: 'Toggle light and dark mode' },
  },
  cta: {
    projects: { ar: 'تصفّح مشاريعي', en: 'View my projects' },
    cv: { ar: 'حمّل السيرة الذاتية', en: 'Download CV' },
    contact: { ar: 'تواصل معي', en: 'Contact me' },
    details: { ar: 'التفاصيل', en: 'View details' },
    readCase: { ar: 'اقرأ دراسة الحالة', en: 'Read the case study' },
    allProjects: { ar: 'كل المشاريع', en: 'All projects' },
    back: { ar: 'العودة إلى المشاريع', en: 'Back to projects' },
  },
  status: {
    done: { ar: 'مكتمل', en: 'Completed' },
    progress: { ar: 'قيد التطوير', en: 'In progress' },
    prototype: { ar: 'نموذج أولي', en: 'Prototype' },
  },
  kind: {
    all: { ar: 'الكل', en: 'All' },
    android: { ar: 'أندرويد', en: 'Android' },
    uiux: { ar: 'UI/UX', en: 'UI/UX' },
  },
  project: {
    problem: { ar: 'المشكلة', en: 'The problem' },
    solution: { ar: 'الحل', en: 'The solution' },
    role: { ar: 'دوري', en: 'My role' },
    stack: { ar: 'الأدوات والتقنيات', en: 'Tools & technologies' },
    features: { ar: 'أهم المميزات', en: 'Key features' },
    challenge: { ar: 'التحدي والحل', en: 'Challenge & solution' },
    gallery: { ar: 'الواجهات', en: 'Screens' },
    links: { ar: 'الروابط', en: 'Links' },
    github: { ar: 'الكود على GitHub', en: 'Code on GitHub' },
    demo: { ar: 'نسخة تجريبية', en: 'Live demo' },
    noLinks: { ar: 'رابط الكود والنسخة التجريبية يُضافان عند جاهزيتهما.', en: 'Code and demo links will be added when ready.' },
    pending: { ar: 'تفاصيل هذا المشروع وصوره تُضاف قريباً.', en: 'Details and screens for this project are coming soon.' },
    year: { ar: 'السنة', en: 'Year' },
    type: { ar: 'النوع', en: 'Type' },
    status: { ar: 'الحالة', en: 'Status' },
    team: { ar: 'الفريق', en: 'Team' },
    solo: { ar: 'عمل فردي', en: 'Solo' },
    imageNote: { ar: 'شاشات من ملف التصميم عالي الدقة (High-Fidelity)، وليست لقطات من التطبيق المنشور.', en: 'Screens from the high-fidelity design file, not screenshots of a released app.' },
  },
  form: {
    name: { ar: 'الاسم', en: 'Name' },
    email: { ar: 'البريد الإلكتروني', en: 'Email' },
    message: { ar: 'رسالتك', en: 'Your message' },
    send: { ar: 'إرسال الرسالة', en: 'Send message' },
    sending: { ar: 'جارٍ الإرسال…', en: 'Sending…' },
    sent: { ar: 'وصلت رسالتك. سأرد عليك قريباً.', en: 'Your message was sent. I will reply soon.' },
    failed: { ar: 'لم تُرسل الرسالة. جرّب مرة أخرى أو راسلني على البريد مباشرة.', en: 'The message did not send. Try again or email me directly.' },
    mailFallback: { ar: 'سيفتح تطبيق البريد لديك وفيه رسالتك جاهزة للإرسال.', en: 'Your email app will open with the message ready to send.' },
    errName: { ar: 'اكتب اسمك.', en: 'Enter your name.' },
    errEmail: { ar: 'اكتب بريداً صحيحاً، مثل name@mail.com', en: 'Enter a valid email, like name@mail.com' },
    errMessage: { ar: 'اكتب رسالة من 10 أحرف على الأقل.', en: 'Write a message of at least 10 characters.' },
  },
  footer: {
    rights: { ar: 'جميع الحقوق محفوظة', en: 'All rights reserved' },
    updated: { ar: 'آخر تحديث', en: 'Last updated' },
  },
} satisfies Record<string, Record<string, L>>;
