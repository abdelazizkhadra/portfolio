import type { L } from '@/lib/i18n';

export interface CaseSection {
  id: string;
  title: L;
  /** Paragraphs per language. */
  body?: Record<'ar' | 'en', string[]>;
  bullets?: Record<'ar' | 'en', string[]>;
  table?: { head: L[]; rows: L[][] };
  images?: { src: string; alt: L }[];
  /** Images are wide slides rather than phone screens. */
  wide?: boolean;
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

/** Built only from the user's own project files: MIKHZAAN (discovery, wireframes, design system, hi-fi) and HealthMart AI (Figma case-study slides, Dec 2026). */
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
  {
    slug: 'healthmart-ai',
    project: 'healthmart-ai',
    title: { ar: 'HealthMart AI: تطبيق صيدلية يشعرك بالثقة كصيدلية الحي', en: 'HealthMart AI: a pharmacy app that feels like a pharmacy you trust' },
    intro: {
      ar: 'دراسة حالة لإعادة تصميم تطبيق تسوق أدوية ومكمّلات ومنتجات عناية، عربي أولاً، فيه توصيات ذكية. نقطة البداية كانت ملف Figma موجوداً، والهدف تحويله إلى منتج يمكن لشركة ناشئة إطلاقه.',
      en: 'A case study of redesigning an Arabic-first shopping app for medicines, supplements and personal care, with built-in recommendations. The starting point was an existing Figma file; the goal was a product a real start-up could launch.',
    },
    meta: [
      { label: { ar: 'الدور', en: 'Role' }, value: { ar: 'تصميم المنتج كاملاً (عمل فردي)', en: 'Product design, end to end (solo)' } },
      { label: { ar: 'النطاق', en: 'Scope' }, value: { ar: 'تطبيق العميل، عربي (RTL) وإنجليزي (LTR)', en: 'Customer app, Arabic (RTL) and English (LTR)' } },
      { label: { ar: 'الأدوات', en: 'Tools' }, value: { ar: 'Figma: المتغيرات والمكوّنات والنماذج التفاعلية', en: 'Figma: variables, components, prototyping' } },
      { label: { ar: 'الحالة', en: 'Status' }, value: { ar: 'التصميم والنموذج التفاعلي مكتملان، واختبار المستخدمين لم يُجرَ بعد', en: 'Design and prototype complete; user testing not yet run' } },
    ],
    process: [
      { name: { ar: 'نظرة عامة', en: 'Project overview' }, done: true },
      { name: { ar: 'تعريف المشكلة', en: 'Problem statement' }, done: true },
      { name: { ar: 'أهداف المشروع', en: 'Project goals' }, done: true },
      { name: { ar: 'الشخصيات (افتراضية، لم يُتحقق منها)', en: 'Proto-personas (assumed, not validated)' }, done: true },
      { name: { ar: 'البحث المكتبي والمراجعة', en: 'Desk research & audit' }, done: true },
      { name: { ar: 'تحليل المنافسين', en: 'Competitor analysis' }, done: true },
      { name: { ar: 'هندسة المعلومات', en: 'Information architecture' }, done: true },
      { name: { ar: 'مسارات المستخدم', en: 'User flows' }, done: true },
      { name: { ar: 'الهياكل الأولية', en: 'Wireframes' }, done: true },
      { name: { ar: 'الهوية ونظام التصميم', en: 'Visual identity & design system' }, done: true },
      { name: { ar: 'الواجهات النهائية', en: 'High-fidelity UI' }, done: true },
      { name: { ar: 'النموذج التفاعلي', en: 'Interactive prototype' }, done: true },
      { name: { ar: 'المقابلات واختبار قابلية الاستخدام', en: 'Interviews & usability testing' }, done: false },
      { name: { ar: 'النتائج المقاسة', en: 'Measured results' }, done: false },
    ],
    sections: [
      {
        id: 'overview',
        title: { ar: 'نظرة عامة', en: 'Overview' },
        body: {
          ar: ['راجعت الملف الأصلي شاشة بشاشة قبل تغيير أي شيء، ثم أعدت بناء الهوية ونظام التصميم، وصمّمت رحلة العميل كاملة من أول تشغيل حتى استلام الطلب، وعكستها للإنجليزية، وربطت كل شيء في نموذج تفاعلي. كل ما يظهر هنا موجود في ملف Figma، وما هو افتراض أو خطوة قادمة مكتوب بوضوح.'],
          en: ['I audited the original file screen by screen before changing anything, then rebuilt the identity and design system, redesigned the full customer journey from first launch to delivered order, mirrored it for English, and linked everything into a prototype. Everything shown lives in the Figma file; anything that is an assumption or a next step is labelled.'],
        },
        table: {
          head: [{ ar: 'المخرج', en: 'Output' }, { ar: 'العدد', en: 'Count' }],
          rows: [
            [{ ar: 'شاشات', en: 'Screens' }, { ar: '64 (34 عربية + 30 إنجليزية)', en: '64 (34 Arabic + 30 English)' }],
            [{ ar: 'نوافذ منبثقة وتنبيهات', en: 'Overlays' }, { ar: '24 (12 لكل لغة)', en: '24 (12 per language)' }],
            [{ ar: 'مكوّنات', en: 'Components' }, { ar: '41 مكوّناً و51 حالة', en: '41 components, 51 variants' }],
            [{ ar: 'تفاعلات النموذج', en: 'Prototype interactions' }, { ar: '524', en: '524' }],
          ],
        },
        images: [{ src: '/images/healthmart-ai/overview.webp', alt: { ar: 'نظرة عامة على المشروع', en: 'Project overview' } }],
        wide: true,
      },
      {
        id: 'problem',
        title: { ar: 'المشكلة', en: 'The problem' },
        body: {
          ar: ['الملف الأصلي كان مزدحماً ولا يوحي بالثقة: شريط التنقل في منتصف الشاشات الطويلة، والذكاء الاصطناعي في كل شاشة تقريباً، وصورة فيتامين D3 فوق اسم غسول، وأسعار بثلاث عملات، وأكثر من 10 درجات للأخضر و18 حجماً للخط دون أي متغيرات.', 'سؤال التصميم: كيف نجعل طلب الأدوية والمنتجات الصحية موثوقاً وسهلاً كزيارة صيدلية جيدة في الحي، بالعربية أولاً، دون أن يسيطر «الذكاء الاصطناعي» على التجربة؟'],
          en: ['The original file was busy and did not feel trustworthy: the tab bar sat mid-screen on long pages, AI appeared on almost every screen, a vitamin D3 photo sat above a cleanser name, prices came in three currencies, and there were 10+ greens and 18 font sizes with no variables.', 'Design question: how might we make ordering medicines and health products feel as trustworthy and effortless as visiting a good neighbourhood pharmacy, in Arabic first, without letting "AI" take over the experience?'],
        },
        images: [{ src: '/images/healthmart-ai/problem.webp', alt: { ar: 'مراجعة الملف الأصلي ومشكلاته', en: 'Audit of the original file and its issues' } }],
        wide: true,
      },
      {
        id: 'research',
        title: { ar: 'البحث: ما الذي فعلته فعلاً', en: 'Research: what I actually did' },
        body: {
          ar: ['لم يشمل المشروع مقابلات أو اختبارات مستخدمين بعد. استخدمت بدلاً منها طرقاً لا تحتاج مشاركين: تقييماً حسب مبادئ Nielsen العشرة، وجرداً لعناصر التصميم، ومراجعة للمحتوى، ومراجعة مكتبية لثلاثة تطبيقات صيدليات في المنطقة من صفحاتها على App Store. الشخصيتان المستخدمتان افتراضيتان من وصف المنتج، وتحتاجان إلى تحقق بالمقابلات.'],
          en: ['The project did not include interviews or usability tests yet. Instead I used methods that need no participants: a heuristic evaluation against Nielsen\'s 10 heuristics, a design-token inventory, a content audit, and a desk review of three regional pharmacy apps from their App Store listings. The two personas are assumption-based from the brief and still need validating with interviews.'],
        },
        images: [{ src: '/images/healthmart-ai/research.webp', alt: { ar: 'طرق البحث المستخدمة وأهم الاستنتاجات', en: 'Research methods used and key insights' } }, { src: '/images/healthmart-ai/competitors.webp', alt: { ar: 'تحليل المنافسين', en: 'Competitor analysis' } }, { src: '/images/healthmart-ai/personas.webp', alt: { ar: 'الشخصيات الافتراضية', en: 'Proto-personas' } }, { src: '/images/healthmart-ai/goals.webp', alt: { ar: 'أهداف المشروع الستة', en: 'The six project goals' } }],
        wide: true,
      },
      {
        id: 'structure',
        title: { ar: 'الهيكل والمسارات', en: 'Structure and flows' },
        body: {
          ar: ['خمس وجهات ثابتة في شريط سفلي: الرئيسية، التسوق، السلة، الطلبات، الحساب. والذكاء الاصطناعي خرج من التنقل تماماً. يدعم النموذج ثلاث رحلات كاملة: أول شراء (من الرئيسية إلى الدفع في 4 نقرات)، وطلب بوصفة طبية مع مراجعة الصيدلي، وإعادة الطلب مع التوصيات.'],
          en: ['Five fixed bottom-bar destinations: Home, Shop, Cart, Orders, Account, with AI removed from navigation entirely. The prototype supports three end-to-end journeys: first purchase (Home to paid in 4 taps), a prescription order with a pharmacist in the loop, and reorder with recommendations.'],
        },
        images: [{ src: '/images/healthmart-ai/ia.webp', alt: { ar: 'هندسة المعلومات', en: 'Information architecture' } }, { src: '/images/healthmart-ai/flows.webp', alt: { ar: 'مسارات المستخدم الثلاثة', en: 'The three user flows' } }, { src: '/images/healthmart-ai/wireframes.webp', alt: { ar: 'الهياكل الأولية', en: 'Wireframes' } }],
        wide: true,
      },
      {
        id: 'design-system',
        title: { ar: 'الهوية ونظام التصميم', en: 'Identity and design system' },
        body: {
          ar: ['أخضر هادئ للثقة والإجراءات، ولون رملي دافئ يُستخدم بقلة، ومحايدات مائلة للأخضر. خط Tajawal للعربية وIBM Plex Sans للإنجليزية. النظام فيه 73 متغيراً و23 نمط نص و56 أيقونة و41 مكوّناً.'],
          en: ['A calm green for trust and action, a warm sand accent used sparingly, and green-tinted neutrals. Tajawal for Arabic and IBM Plex Sans for English. The system has 73 variables, 23 text styles, 56 icons and 41 components.'],
        },
        swatches: [
          { name: 'Deep green', hex: '#0F4F3F', meaning: { ar: 'الخلفيات القوية', en: 'Strong backgrounds' } },
          { name: 'Primary', hex: '#176B55', meaning: { ar: 'الإجراءات', en: 'Actions' } },
          { name: 'Sand accent', hex: '#E9B96E', meaning: { ar: 'لمسة دافئة بقلة', en: 'Sparing warm accent' } },
          { name: 'Danger', hex: '#B4362F', meaning: { ar: 'الأخطاء', en: 'Errors' } },
        ],
        images: [{ src: '/images/healthmart-ai/design-system.webp', alt: { ar: 'الهوية البصرية ونظام التصميم', en: 'Visual identity and design system' } }],
        wide: true,
      },
      {
        id: 'ai',
        title: { ar: 'ذكاء اصطناعي يشرح نفسه ويبقى في مكانه', en: 'AI that explains itself and stays in its lane' },
        body: {
          ar: ['في النسخة الأولى كان الذكاء الاصطناعي تبويباً وبطاقة رئيسية وزراً في أغلب الشاشات. في النسخة الجديدة هو ميزة هادئة واحدة: صف «مقترح لك» في الرئيسية، و«يُشترى معاً» في صفحة المنتج، وشاشة واحدة كاملة. كل اقتراح يعرض نسبة مطابقة اختيارية، ومنتجاً حقيقياً بسعره، وسبباً بكلمات بسيطة، وزر إضافة واحداً. والتطبيق لا يشخّص أبداً.'],
          en: ['In v1, AI was a tab, a hero card and a button on most screens. In v2 it is one quiet feature: a "Recommended for you" row on Home, "Frequently bought together" on the product page, and one full screen. Each suggestion shows an optional match, a real product and price, the reason in plain words and one action. The app never diagnoses.'],
        },
        images: [{ src: '/images/healthmart-ai/ai-recommendations.webp', alt: { ar: 'تجربة التوصيات قبل وبعد', en: 'Recommendation experience, before and after' } }, { src: '/images/healthmart-ai/prototype.webp', alt: { ar: 'النموذج التفاعلي والحركة', en: 'Prototype and interactions' } }],
        wide: true,
      },
      {
        id: 'ui',
        title: { ar: 'الواجهات والوصول الشامل', en: 'UI and accessibility' },
        body: {
          ar: ['العربية هي الأساس وليست ترجمة: التصميم من اليمين لليسار أولاً ثم يُعكس للإنجليزية، بما في ذلك الأيقونات والأسهم والحركة. قست تباين الألوان، وعدّلت لونين لم يحققا AA. مساحات اللمس 44 × 44 على الأقل، ولا تعتمد أي حالة على اللون وحده.'],
          en: ['Arabic is the default, not a translation: layouts are designed right-to-left first, then mirrored for English, including icons, arrows and motion. I measured colour contrast and darkened two tokens that failed AA. Touch targets are at least 44 × 44, and no state relies on colour alone.'],
        },
        images: [{ src: '/images/healthmart-ai/final-design.webp', alt: { ar: 'التصميم النهائي', en: 'Final design' } }, { src: '/images/healthmart-ai/all-screens.webp', alt: { ar: 'كل الشاشات بالعربية والإنجليزية', en: 'Every screen, Arabic and English' } }, { src: '/images/healthmart-ai/accessibility.webp', alt: { ar: 'الوصول الشامل والتصميم ثنائي الاتجاه', en: 'Accessibility and bidirectional design' } }],
        wide: true,
      },
      {
        id: 'next',
        title: { ar: 'الخلاصة والخطوات القادمة', en: 'Conclusion and next steps' },
        body: {
          ar: ['ما تعلّمته: في المجال الصحي، الاتساق إشارة ثقة. صورة مطابقة وعملة واحدة وصيدلي ظاهر فعلت للمنتج أكثر من أي زخرفة، والتعامل مع الذكاء الاصطناعي كمساعد هادئ جعله أنفع لا أقل.', 'لم يُنفَّذ بعد: اختبارات قابلية استخدام مع 5 إلى 8 مشاركين بالعربية والإنجليزية، والتحقق من الشخصيات بالمقابلات، واستبدال الصور المؤقتة بصور منتجات حقيقية، وتحديد نموذج التوصيات وبياناته، والوضع الداكن، ومراجعة قارئات الشاشة. لا توجد نتائج مقاسة بعد، ولن أكتب أرقاماً قبل قياسها.'],
          en: ['What I learned: in healthcare, consistency is a trust signal. A matching photo, one currency and a visible pharmacist did more for this product than any visual flourish, and treating AI as a quiet helper made it more useful, not less.', 'Not done yet: moderated usability tests with 5 to 8 participants in Arabic and English, validating the personas with interviews, replacing placeholder photography with real product shots, defining the recommendation model and data, dark mode, and a screen-reader audit. There are no measured results yet, and I will not publish numbers before measuring them.'],
        },
        images: [{ src: '/images/healthmart-ai/conclusion.webp', alt: { ar: 'الخلاصة والخطوات القادمة', en: 'Conclusion and what is next' } }],
        wide: true,
      },
    ],
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);
