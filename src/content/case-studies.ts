import type { L } from '@/lib/i18n';

export interface CaseSection {
  id: string;
  title: L;
  /** Paragraphs per language. */
  body?: Record<'ar' | 'en', string[]>;
  bullets?: Record<'ar' | 'en', string[]>;
  table?: { head: L[]; rows: L[][] };
  images?: { src: string; alt: L }[];
  swatches?: { name: string; hex: string; meaning: L }[];
}

export interface CaseStep { name: L; done: boolean }

export interface CaseStudy {
  slug: string;
  project: string;
  title: L;
  intro: L;
  meta: { label: L; value: L }[];
  /** The full UX process, with an honest mark for what is documented here. */
  process: CaseStep[];
  sections: CaseSection[];
}

/** Built only from MIKHZAAN's approved project files (product discovery, wireframes, design system, high-fidelity screens). */
export const caseStudies: CaseStudy[] = [
  {
    slug: 'mikhzaan',
    project: 'mikhzaan',
    title: { ar: 'مِخزان: كيف تجعل المخزون واضحاً لصاحب محل لا يحب الجداول', en: 'MIKHZAAN: making stock obvious for shop owners who hate spreadsheets' },
    intro: {
      ar: 'دراسة حالة لتطبيق أندرويد عربي أولاً لإدارة مخزون المحلات الصغيرة، صمّمته وأبنيه وحدي. الهدف: أن يعرف صاحب المحل حالة مخزونه بنظرة واحدة، دون خبرة تقنية.',
      en: 'A case study of an Arabic-first Android app for small-shop inventory, which I designed and am building on my own. The goal: a shop owner understands their stock at a glance, with no technical background.',
    },
    meta: [
      { label: { ar: 'الدور', en: 'Role' }, value: { ar: 'باحث ومصمم ومطوّر (عمل فردي)', en: 'Researcher, designer, developer (solo)' } },
      { label: { ar: 'المنصة', en: 'Platform' }, value: { ar: 'أندرويد، هاتف أولاً', en: 'Android, phone first' } },
      { label: { ar: 'الأدوات', en: 'Tools' }, value: { ar: 'Figma، Java، XML، Room', en: 'Figma, Java, XML, Room' } },
      { label: { ar: 'الحالة', en: 'Status' }, value: { ar: 'قيد التطوير، التسليم ديسمبر 2026', en: 'In development, due December 2026' } },
    ],
    process: [
      { name: { ar: 'نظرة عامة', en: 'Project overview' }, done: true },
      { name: { ar: 'تعريف المشكلة', en: 'Problem statement' }, done: true },
      { name: { ar: 'البحث وأهداف المستخدم', en: 'Research & user goals' }, done: true },
      { name: { ar: 'الشخصيات (Personas)', en: 'User personas' }, done: false },
      { name: { ar: 'رحلة المستخدم', en: 'User journey map' }, done: false },
      { name: { ar: 'تحليل المنافسين', en: 'Competitor analysis' }, done: false },
      { name: { ar: 'هندسة المعلومات', en: 'Information architecture' }, done: true },
      { name: { ar: 'مسارات المستخدم', en: 'User flow' }, done: true },
      { name: { ar: 'الهياكل الأولية', en: 'Wireframes' }, done: true },
      { name: { ar: 'نظام التصميم', en: 'Design system' }, done: true },
      { name: { ar: 'الواجهات النهائية', en: 'High-fidelity UI' }, done: true },
      { name: { ar: 'النموذج التفاعلي', en: 'Interactive prototype' }, done: false },
      { name: { ar: 'اختبار قابلية الاستخدام', en: 'Usability testing' }, done: false },
      { name: { ar: 'النتائج', en: 'Final results' }, done: false },
    ],
    sections: [
      {
        id: 'problem',
        title: { ar: 'المشكلة', en: 'The problem' },
        body: {
          ar: ['أصحاب البقالات والمحلات الصغيرة والمشاريع المنزلية يديرون مخزونهم بالدفاتر أو الذاكرة أو Excel. النتيجة: لا يعرفون الكمية الفعلية، يصعب تتبع ما دخل وما خرج، تنفد منتجات دون ملاحظة، وتظهر أرصدة سالبة أو غير واقعية بسبب الأخطاء البشرية.'],
          en: ['Grocery, small shop and home business owners run their stock with notebooks, memory or Excel. The result: they do not know the real quantity, cannot easily track what came in and went out, products run out unnoticed, and human errors produce negative or unrealistic balances.'],
        },
      },
      {
        id: 'goals',
        title: { ar: 'أهداف المستخدم والرؤية', en: 'User goals and vision' },
        body: {
          ar: ['الرؤية: أن يعرف صاحب المحل حالة مخزونه بنظرة واحدة. المهمة: تبسيط تسجيل حركة البضاعة إلى 3 نقرات، ومنع أخطاء الكميات قبل وقوعها.'],
          en: ['Vision: the owner knows the state of their stock at a glance. Mission: logging a movement in 3 taps, and preventing quantity errors before they happen.'],
        },
        bullets: {
          ar: ['معرفة كمية أي منتج بسرعة.', 'تسجيل الوارد والصادر دون تعطيل العمل.', 'معرفة ما يجب طلبه قبل نفاده.', 'الرجوع إلى سجل يوضح ماذا حدث ومتى.'],
          en: ['See any product\'s quantity fast.', 'Log stock in and out without stopping work.', 'Know what to reorder before it runs out.', 'Look back at a log of what happened and when.'],
        },
      },
      {
        id: 'principles',
        title: { ar: 'مبادئ التصميم', en: 'Design principles' },
        table: {
          head: [{ ar: 'المبدأ', en: 'Principle' }, { ar: 'كيف ظهر في التصميم', en: 'How the design applies it' }],
          rows: [
            [{ ar: 'الإجابة قبل السؤال', en: 'Answer before the question' }, { ar: 'الكمية هي أكبر عنصر في كل بطاقة.', en: 'The quantity is the largest element on every card.' }],
            [{ ar: 'امنع الخطأ ولا تعاتب عليه', en: 'Prevent errors, never blame' }, { ar: 'زر الحفظ يتعطّل مع سطر يشرح السبب، مثل «المتاح 3 فقط».', en: 'Save is disabled with a line explaining why, e.g. "only 3 available".' }],
            [{ ar: 'الصمت حين يكون كل شيء بخير', en: 'Silence when all is well' }, { ar: 'مؤشر المزامنة لا يظهر في الحالة الطبيعية.', en: 'The sync indicator only appears when something needs attention.' }],
            [{ ar: 'اللون يعني حالة', en: 'Colour means status' }, { ar: '4 عائلات ألوان فقط، ولكل لون معنى واحد، ودائماً مع أيقونة وكلمة.', en: 'Only 4 colour families, one meaning each, always with an icon and a word.' }],
            [{ ar: 'إبهام واحد', en: 'One thumb' }, { ar: 'كل عنصر تفاعلي 48dp على الأقل، والإجراءات الرئيسية أسفل الشاشة.', en: 'Every control is at least 48dp; main actions sit at the bottom.' }],
          ],
        },
      },
      {
        id: 'ia',
        title: { ar: 'هندسة المعلومات والمسارات', en: 'Information architecture and flows' },
        body: {
          ar: ['خمسة تبويبات ثابتة في الأسفل: الرئيسية، المنتجات، الحركات، التقارير، المتجر. أهم مسار هو تسجيل حركة: من الرئيسية مباشرة، اختيار الأصناف، الكمية، ثم الحفظ. كل حركة تُحفظ كقيد مستقل، والرصيد هو مجموع القيود، فلا تضيع حركة.'],
          en: ['Five fixed bottom tabs: Home, Products, Movements, Reports, Store. The key flow is logging a movement: straight from Home, pick items, set quantities, save. Each movement is stored as its own entry and the balance is their sum, so no movement is ever lost.'],
        },
      },
      {
        id: 'wireframes',
        title: { ar: 'الهياكل الأولية', en: 'Wireframes' },
        body: {
          ar: ['بدأت بهياكل رمادية لترتيب المحتوى قبل أي لون، مع ترقيم الأولويات في كل شاشة.'],
          en: ['I started with grey wireframes to settle content order before any colour, numbering the priorities on each screen.'],
        },
        images: [
          { src: '/images/mikhzaan/wire-home.webp', alt: { ar: 'الهيكل الأولي للشاشة الرئيسية', en: 'Home screen wireframe' } },
          { src: '/images/mikhzaan/wire-add-product.webp', alt: { ar: 'الهيكل الأولي لإضافة منتج', en: 'Add product wireframe' } },
        ],
      },
      {
        id: 'design-system',
        title: { ar: 'نظام التصميم', en: 'Design system' },
        body: {
          ar: ['نظام مبني على Material Design 3 بالعربية أولاً: خط Tajawal للعربية و Inter للإنجليزية، شبكة 4px، و20 مكوّناً بكل حالاتها. كل نص يحقق تباين 4.5:1، ولا يُعتمد على اللون وحده أبداً.'],
          en: ['An Arabic-first system on Material Design 3: Tajawal for Arabic and Inter for English, a 4px grid, and 20 components with all their states. Every text meets 4.5:1 contrast, and colour is never the only signal.'],
        },
        swatches: [
          { name: 'primary-600', hex: '#2447D8', meaning: { ar: 'التفاعل فقط', en: 'Interaction only' } },
          { name: 'success-700', hex: '#0B6B44', meaning: { ar: 'متوفر · إدخال', en: 'In stock · stock-in' } },
          { name: 'warning-500', hex: '#F2A900', meaning: { ar: 'منخفض', en: 'Low stock' } },
          { name: 'danger-600', hex: '#C9343A', meaning: { ar: 'نفد · إخراج · خطأ', en: 'Out · stock-out · error' } },
        ],
      },
      {
        id: 'hifi',
        title: { ar: 'الواجهات النهائية', en: 'High-fidelity UI' },
        images: [
          { src: '/images/mikhzaan/splash.webp', alt: { ar: 'شاشة البداية', en: 'Splash screen' } },
          { src: '/images/mikhzaan/home.webp', alt: { ar: 'الرئيسية', en: 'Home' } },
          { src: '/images/mikhzaan/new-movement.webp', alt: { ar: 'حركة جديدة مع منع تجاوز المتاح', en: 'New movement, blocking over-stock-out' } },
          { src: '/images/mikhzaan/filter.webp', alt: { ar: 'فلترة وترتيب المنتجات', en: 'Filter and sort products' } },
        ],
      },
      {
        id: 'next',
        title: { ar: 'الخطوات التالية', en: 'What comes next' },
        body: {
          ar: ['التطبيق قيد البرمجة بلغة Java و Room وموعد تسليمه ديسمبر 2026. بعدها: اختبار قابلية الاستخدام مع أصحاب محلات حقيقيين، ثم إضافة النتائج هنا. لا توجد نتائج منشورة بعد، ولن أكتب أرقاماً قبل قياسها.'],
          en: ['The app is being built in Java and Room, due December 2026. Next: usability testing with real shop owners, then the findings will be added here. There are no results yet, and I will not publish numbers before measuring them.'],
        },
      },
    ],
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);
