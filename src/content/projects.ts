import type { L } from '@/lib/i18n';

export type Status = 'done' | 'progress' | 'prototype';
export type Kind = 'android' | 'uiux';

export interface Shot { src: string; alt: L }

export interface Project {
  slug: string;
  name: L;
  kind: Kind;
  /** Leave undefined until the real status is confirmed: no badge is shown. */
  status?: Status;
  year: string;
  solo: boolean;
  summary: L;
  problem?: L;
  solution?: L;
  role?: L;
  stack: string[];
  features?: Record<'ar' | 'en', string[]>;
  challenge?: { problem: L; solution: L };
  shots?: Shot[];
  shotsAreDesign?: boolean;
  /** Shots are wide case-study slides, not single phone screens. */
  shotsWide?: boolean;
  cover?: string;
  github?: string;
  demo?: string;
  /** Figma file or profile link. */
  figma?: string;
  caseStudy?: string;
  featured: boolean;
}

/**
 * One entry per project. Add a project by adding an object here (and its images under public/images/<slug>/).
 * Never mark a prototype as completed.
 */
export const projects: Project[] = [
  {
    slug: 'mikhzaan',
    name: { ar: 'مِخزان MIKHZAAN', en: 'MIKHZAAN (مِخزان)' },
    kind: 'android',
    status: 'progress',
    year: '2026',
    solo: true,
    summary: {
      ar: 'تطبيق أندرويد عربي أولاً يساعد أصحاب المحلات والمشاريع الصغيرة على متابعة مخزونهم ومعرفة النواقص قبل نفادها. يعمل دون إنترنت.',
      en: 'An Arabic-first Android app that helps small shops track their stock and spot shortages before they run out. Works offline.',
    },
    problem: {
      ar: 'أصحاب البقالات والمحلات الصغيرة والمشاريع المنزلية يعتمدون على الدفاتر أو الذاكرة أو Excel. يصعب عليهم معرفة الكمية الفعلية وتتبع الوارد والصادر، فتنفد المنتجات دون ملاحظة وتقع أخطاء في الأرصدة.',
      en: 'Grocery and small shop owners rely on notebooks, memory or Excel. It is hard for them to know the real quantity or track what came in and went out, so products run out unnoticed and balances go wrong.',
    },
    solution: {
      ar: 'سجل رقمي بسيط بالعربية: كمية كل منتج الآن، ما دخل وما خرج، وما يوشك أن ينفد. تسجيل الحركة في ثلاث نقرات، ومنع الخطأ قبل وقوعه بدلاً من إصلاحه بعده.',
      en: 'A simple digital record in Arabic: the quantity of each product right now, what came in and went out, and what is about to run out. Logging a movement takes three taps, and errors are prevented before they happen instead of fixed afterwards.',
    },
    role: {
      ar: 'عمل فردي من البداية للنهاية: اكتشاف المنتج، الهياكل الأولية، نظام التصميم، الشاشات النهائية، ثم البرمجة بلغة Java.',
      en: 'Solo, end to end: product discovery, wireframes, design system, high-fidelity screens, then the Java implementation.',
    },
    stack: ['Java', 'XML', 'Room Database', 'Android Studio', 'Material 3', 'Figma'],
    features: {
      ar: [
        'إدارة المنتجات: إضافة وتعديل وحذف، مع متابعة الكمية المتوفرة لكل منتج.',
        'تسجيل حركة المخزون: إدخال وإخراج مع تحديث الكميات تلقائياً.',
        'تنبيهات انخفاض المخزون عند الوصول إلى الحد الأدنى المحدد.',
        'سجل كامل لكل الحركات يمكن مراجعته في أي وقت.',
        'لوحة رئيسية تلخّص المخزون: إجمالي الأصناف والمنخفض والنافد.',
        'يعمل دون اتصال بالإنترنت، والبيانات محفوظة محلياً في Room Database.',
      ],
      en: [
        'Product management: add, edit and delete products and follow each one\'s quantity.',
        'Stock movements: stock-in and stock-out with automatic quantity updates.',
        'Low-stock alerts when a product reaches its minimum level.',
        'A full history of every movement, open for review at any time.',
        'A home dashboard summarising stock: total items, low and out of stock.',
        'Works offline, with all data stored locally in Room Database.',
      ],
    },
    challenge: {
      problem: {
        ar: 'تنظيم بيانات المنتجات وربطها بحركات المخزون، مع ضمان تحديث الكميات بشكل صحيح عند الإضافة أو الصرف، ودون فقدان أي بيانات.',
        en: 'Organising product data and linking it to stock movements, while making sure quantities update correctly on every stock-in or stock-out, without losing data.',
      },
      solution: {
        ar: 'استخدمت Room Database لتنظيم البيانات وتخزينها محلياً، ونفّذت بلغة Java عمليات الإضافة والتعديل والحذف وتحديث الكميات، مع التحقق من الكمية المتاحة قبل كل عملية صرف حتى لا يصبح الرصيد سالباً.',
        en: 'I used Room Database to structure and store the data locally, and implemented add, edit, delete and quantity updates in Java, checking the available quantity before every stock-out so a balance can never go negative.',
      },
    },
    cover: '/images/mikhzaan/home.webp',
    shots: [
      { src: '/images/mikhzaan/home.webp', alt: { ar: 'الشاشة الرئيسية: ملخص المخزون وما يحتاج طلب', en: 'Home: stock summary and items to reorder' } },
      { src: '/images/mikhzaan/product.webp', alt: { ar: 'تفاصيل منتج مع الكمية الحالية وسجل الحركات', en: 'Product details with current quantity and movement history' } },
      { src: '/images/mikhzaan/new-movement.webp', alt: { ar: 'حركة جديدة: منع الإخراج إذا تجاوز المتاح', en: 'New movement: stock-out blocked when it exceeds what is available' } },
      { src: '/images/mikhzaan/movements.webp', alt: { ar: 'سجل الحركات مع فلترة الإدخال والإخراج', en: 'Movement log filtered by stock-in and stock-out' } },
      { src: '/images/mikhzaan/reports.webp', alt: { ar: 'التقارير: الإدخال والإخراج وقيمة المخزون', en: 'Reports: stock in and out, and stock value' } },
      { src: '/images/mikhzaan/login.webp', alt: { ar: 'تسجيل الدخول', en: 'Sign in' } },
    ],
    shotsAreDesign: true,
    caseStudy: 'mikhzaan',
    featured: true,
  },
  {
    slug: 'healthmart-ai',
    name: { ar: 'HealthMart AI', en: 'HealthMart AI' },
    kind: 'uiux',
    status: 'prototype',
    year: '2026',
    solo: true,
    summary: {
      ar: 'إعادة تصميم كاملة لتطبيق صيدلية إلكترونية عربي أولاً، مع توصيات ذكية تشرح سبب كل اقتراح. هوية جديدة ونظام تصميم و64 شاشة (34 عربية و30 إنجليزية) ونموذج تفاعلي مترابط في Figma.',
      en: 'A full redesign of an Arabic-first pharmacy shopping app, with recommendations that explain themselves. New identity, a token-based design system, 64 screens (34 Arabic, 30 English) and a fully linked Figma prototype.',
    },
    problem: {
      ar: 'ملف التصميم الأصلي كان مزدحماً ولا يوحي بالثقة: الذكاء الاصطناعي في كل شاشة، صور وأسعار وعملات غير متطابقة، عناصر متداخلة، ولا يوجد أي نظام ألوان أو خطوط. في تطبيق صحي، هذا يضعف الثقة بالمنتج.',
      en: 'The original design file was busy and did not feel trustworthy: AI on every screen, mismatched photos, prices and currencies, overlapping elements, and no colour or type system at all. In a health app, that undermines trust.',
    },
    solution: {
      ar: 'راجعت الملف شاشة بشاشة، ثم بنيت هوية هادئة ونظام تصميم من 73 متغيراً و41 مكوّناً، وأعدت تصميم الرحلة من أول تشغيل حتى استلام الطلب: رفع الوصفة الطبية، محادثة الصيدلي، معلوماتي الصحية، وإعادة الطلب. التوصيات أصبحت ميزة هادئة واحدة تقول دائماً لماذا ظهرت.',
      en: 'I audited the file screen by screen, then built a calm identity and a design system of 73 variables and 41 components, and redesigned the journey from first launch to delivered order: prescription upload, pharmacist chat, my health info and reorder. Recommendations became one quiet feature that always says why it appears.',
    },
    role: {
      ar: 'تصميم المنتج كاملاً بشكل فردي: المراجعة، تجربة المستخدم، الواجهات، نظام التصميم، والنموذج التفاعلي في Figma.',
      en: 'All of the product design, solo: audit, UX, UI, design system and prototype, in Figma.',
    },
    stack: ['Figma', 'Design System', 'UX Audit', 'RTL / LTR', 'Prototyping'],
    features: {
      ar: [
        'الوصول إلى الدفع في 4 نقرات من الرئيسية داخل النموذج التفاعلي.',
        'رفع الوصفة الطبية من الرئيسية، مع مراجعة الصيدلي قبل الطلب.',
        'توصيات بمطابقة اختيارية وسبب مكتوب بلغة بسيطة، وتذكير بإعادة الطلب.',
        'تصميم عربي أولاً بالكامل، وكل شاشة أساسية لها نسخة إنجليزية معكوسة.',
        '524 تفاعلاً في النموذج، وحركة تتبع اتجاه القراءة في كل لغة.',
        'تباين ألوان مقاس حسب WCAG، ومساحات لمس لا تقل عن 44 × 44.',
      ],
      en: [
        'Checkout in 4 taps from Home in the prototype.',
        'Prescription upload from Home, with a pharmacist review before ordering.',
        'Recommendations with an optional match badge, a plain-language reason, and refill reminders.',
        'Arabic-first throughout, with every core screen mirrored for English.',
        '524 prototype interactions, with motion that follows the reading direction.',
        'Measured WCAG colour contrast and 44 × 44 minimum touch targets.',
      ],
    },
    challenge: {
      problem: {
        ar: 'المطلوب كان نظام توصيات بالذكاء الاصطناعي، لكن دون أن يطغى الذكاء الاصطناعي على تجربة الشراء أو يبدو كإعلان.',
        en: 'The brief asked for AI recommendations, without letting AI take over the shopping experience or feel like advertising.',
      },
      solution: {
        ar: 'أخرجت الذكاء الاصطناعي من التنقل تماماً، وحصرته في صف «مقترح لك» وصفحة واحدة. كل اقتراح يعرض منتجاً حقيقياً بسعره، وسبباً واضحاً، وزر إضافة واحداً، مع تنبيه أنه ليس بديلاً عن استشارة الصيدلي.',
        en: 'I took AI out of the navigation entirely and kept it to one "Recommended for you" row and one screen. Each suggestion shows a real product and price, a clear reason and one add button, with a note that it is not a substitute for pharmacist advice.',
      },
    },
    cover: '/images/healthmart-ai/cover.webp',
    shots: [
      { src: '/images/healthmart-ai/hero.webp', alt: { ar: 'واجهة المشروع: الرئيسية وصفحة المنتج بالعربية والإنجليزية', en: 'Project hero: Home and product page in Arabic and English' } },
      { src: '/images/healthmart-ai/final-design.webp', alt: { ar: 'التصميم النهائي: السلة والوصفة الطبية والرئيسية والمنتج والحساب', en: 'Final design: cart, prescription, home, product and account' } },
      { src: '/images/healthmart-ai/ai-recommendations.webp', alt: { ar: 'تجربة التوصيات قبل وبعد إعادة التصميم', en: 'The recommendation experience, before and after' } },
      { src: '/images/healthmart-ai/all-screens.webp', alt: { ar: 'كل الشاشات: 34 عربية و30 إنجليزية', en: 'Every screen: 34 Arabic and 30 English' } },
    ],
    shotsAreDesign: true,
    shotsWide: true,
    figma: 'https://www.figma.com/@khadrarami00',
    caseStudy: 'healthmart-ai',
    featured: true,
  },
  {
    slug: 'goal-tracker',
    name: { ar: 'Goal Tracker', en: 'Goal Tracker' },
    kind: 'android',
    year: '',
    solo: true,
    summary: {
      ar: 'تطبيق أندرويد لتحديد الأهداف الشخصية ومتابعة التقدم فيها، مع تخزين البيانات محلياً في SQLite.',
      en: 'An Android app for setting personal goals and tracking progress, with local storage in SQLite.',
    },
    stack: ['Java', 'SQLite', 'Android Studio'],
    featured: true,
  },
  {
    slug: 'stockflow',
    name: { ar: 'StockFlow', en: 'StockFlow' },
    kind: 'uiux',
    year: '',
    solo: true,
    summary: {
      ar: 'فكرة لإدارة المخزون والمهام تركّز على تجربة مستخدم واضحة وسريعة.',
      en: 'An inventory and task management concept focused on a clear, efficient user experience.',
    },
    stack: ['Figma', 'UX Design'],
    featured: true,
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
