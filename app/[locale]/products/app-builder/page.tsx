import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle, Edit, Smartphone, Layers, Shield, Zap, Database } from 'lucide-react';
import { CTABanner } from '@/components/sections/CTABanner';
import { FAQAccordion } from '@/components/sections/FAQAccordion';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { DashboardMock } from '@/components/ui/DashboardMock';

interface PageProps {
  params: Promise<{ locale: string }> | { locale: string };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = typeof params === 'object' && 'then' in params ? await params : params;
  const locale = resolvedParams?.locale || 'en';
  return {
    title: locale === 'ar' 
      ? 'منشئ تطبيقات ونماذج بدون كود — أدوات ونماذج جوال مخصصة | EMVIVE' 
      : 'No-Code App & Form Builder — Custom Mobile Tools & Forms | EMVIVE',
    description: locale === 'ar'
      ? 'أنشئ نماذج مخصصة، وتطبيقات تفتيش جوال، وبوابات عملاء تتصل بشكل أصيل بقواعد بيانات الـ ERP الخاصة بك. تدعم العمل دون اتصال بالإنترنت بالكامل والـ GPS والتوقيع.'
      : 'Create custom forms, mobile inspection apps, and client portals that connect natively to your ERP databases. Fully offline-first with GPS and signature support.',
  };
}

const content = {
  en: {
    hero: {
      tag: 'No-Code Custom App Builder',
      title: 'Build custom business tools. No code needed.',
      subtitle: 'Create custom mobile tools, data collection checklists, and branch forms that connect directly to your ERP database. Built-in offline synchronization, photo attachments, and workflow triggers.',
      ctaDemo: 'Book a Demo',
      ctaPricing: 'View Pricing',
      benefits: [
        { icon: Shield, text: 'Natively connected to ERP' },
        { icon: Zap, text: 'Runs fully offline' },
        { icon: CheckCircle, text: 'No software development cost' },
      ],
    },
    metrics: [
      { to: 8, suffix: ' apps', label: 'Custom apps deployed', sub: 'HSE, Inspections, Delivery' },
      { to: 45, suffix: ' min', label: 'Average build time', sub: 'From blank canvas to live app' },
      { to: 100, suffix: '%', label: 'Offline capability', sub: 'Works in desert oilfields' },
      { to: 0, suffix: ' lines', label: 'Code required', sub: 'Drag-and-drop workflow visualizer' },
    ],
    featuresTitle: 'Create apps at the speed of operations.',
    featuresSub: 'Never wait months for custom software developments. Connect inputs to databases, sync offline logs, and automate workflows in a single platform.',
    featuresTag: 'Builder Capabilities',
    features: [
      {
        icon: Edit,
        color: '#8A37DD',
        tag: 'Visual Builder',
        title: 'Drag-and-drop forms for any operational need.',
        body: 'Design rich data collection tools without opening an IDE. Pick from text fields, drop-down selection menus, file upload boxes, digital signature pads, photo uploads, and GPS coordinate grabbers. Standardize your fieldwork instantly.',
        bullets: [
          'Visual form designer with live viewport mockups',
          'Calculated fields and custom validation rules',
          'Section breaks and multi-page step forms',
          'Pre-built fields for Saudi national ID and CR numbers',
        ],
        mockData: {
          rows: [
            { label: 'Form Section: Basic Info', value: '✓ Added', status: 'green' as const },
            { label: 'Photo Upload (Mandatory)', value: '✓ Added', status: 'green' as const },
            { label: 'GPS Coordinates validator', value: '✓ Added', status: 'green' as const },
            { label: 'Signature Canvas block', value: '✓ Added', status: 'green' as const },
          ],
        },
      },
      {
        icon: Smartphone,
        color: '#0F6E56',
        tag: 'Offline Mobile',
        title: 'Offline-first apps that run in remote locations.',
        body: 'Enable field workers, warehouse pickers, and truck drivers to perform inspections, document deliveries, or record safety audits without internet. EMVIVE stores submissions securely in the local device storage and automatically syncs to the server when network is detected.',
        bullets: [
          'Fully responsive native layouts for iOS and Android',
          'Local database engine for offline persistence',
          'Automated background synchronization protocol',
          'Optimized file uploads with auto-compressed image sizes',
        ],
        mockData: {
          kpis: [
            { label: 'Offline Logs Saved', value: '14 records' },
            { label: 'Network status', value: 'Offline' },
            { label: 'Sync Status', value: 'Awaiting WiFi' },
            { label: 'Cache capacity', value: '100% free' },
          ],
        },
      },
      {
        icon: Database,
        color: '#378ADD',
        tag: 'ERP-Embedded',
        title: 'Read and write directly to your core ERP tables.',
        body: 'Unlike standalone form apps (like Google Forms or Jotform), EMVIVE App Builder links directly to your ERP database. Select your customer master list, inventory SKUs, or employee directory to populate drop-down fields. Submit inputs to trigger immediate database modifications.',
        bullets: [
          'Live query filters to select active customers or suppliers',
          'Automatic update of ERP stock or ledger levels',
          'Custom database tables created directly from form fields',
          'Strict role-based access control for security compliance',
        ],
        mockData: {
          rows: [
            { label: 'Query Customer list', value: '420 active', status: 'green' as const },
            { label: 'Read inventory stock levels', value: '18,482 SKUs', status: 'green' as const },
            { label: 'Write back: Maintenance Log', value: '✓ Configured', status: 'blue' as const },
            { label: 'Encrypted field transmission', value: 'AES-256', status: 'green' as const },
          ],
        },
      },
      {
        icon: Layers,
        color: '#D85A30',
        tag: 'Auto-Workflows',
        title: 'Turn submissions into multi-stage processes.',
        body: 'A submission is just the start. Tie custom forms to the EMVIVE workflow engine. When an inspector submits a failed quality check form, automatically notify the department manager, trigger an approval process, and lock the inventory SKU in the ERP.',
        bullets: [
          'Trigger workflows on any form submit event',
          'Dynamic routing based on submission inputs',
          'Automated email notification sequences and PDF attachment delivery',
          'ZATCA tax clearance triggers for invoices',
        ],
        mockData: {
          kpis: [
            { label: 'Triggered Actions', value: '420 this week', change: 'All processed', positive: true },
            { label: 'SLA Success rate', value: '99.8%', change: 'Target: 99%', positive: true },
            { label: 'Email Alerts sent', value: '184 alerts', change: 'Auto-triggered', positive: true },
            { label: 'Status dashboard', value: 'Online', change: 'All routes active', positive: true },
          ],
        },
      },
    ],
    testimonialQuote: 'We built a custom field inspection app in two hours. Our inspectors submit photos and checklists offline in remote desert sites, and it syncs to the ERP the second they get network.',
    testimonialAuthor: 'Tariq Al-Jamil',
    testimonialRole: 'HSE Manager, Saudi Infrastructure Corp. · Dammam',
    faqTitle: 'Common questions about App Builder',
    faqs: [
      {
        q: 'Do I need programming experience to build apps?',
        a: 'No. EMVIVE App Builder uses a visual, drag-and-drop designer. You can configure data fields, conditions, and connections to the ERP using intuitive UI settings without writing any code.',
      },
      {
        q: 'Can custom apps collect data offline?',
        a: 'Yes. EMVIVE mobile apps are designed offline-first. Field teams can fill out forms, capture photos, and collect signatures without internet connection. Data is saved locally and synced automatically once internet becomes available.',
      },
      {
        q: 'Can I restrict who can access specific custom apps?',
        a: 'Yes. You can manage permissions based on user groups or departments. For example, the Warehouse Inspection app can be restricted to the logistics team, while expense submission apps are available to all staff.',
      },
      {
        q: 'Do custom apps cost extra?',
        a: 'No. The App Builder is included in Growth and Enterprise packages. You can build and deploy an unlimited number of custom apps and forms for your internal team members.',
      },
      {
        q: 'What mobile device capabilities does the builder support?',
        a: 'Custom forms can access mobile device hardware, allowing users to snap photos (and compress them automatically), record GPS coordinates for field validation, and capture digital signatures on touchscreens.',
      },
    ],
  },
  ar: {
    hero: {
      tag: 'منشئ تطبيقات مخصص بدون كود',
      title: 'ابنِ أدوات عمل مخصصة. بدون الحاجة لكود.',
      subtitle: 'أنشئ أدوات جوال مخصصة، وقوائم مراجعة لجمع البيانات، ونماذج فروع تتصل مباشرة بقاعدة بيانات الـ ERP الخاصة بك. مزامنة مدمجة دون اتصال بالإنترنت، ومرفقات الصور، ومحفزات سير العمل.',
      ctaDemo: 'احجز عرضاً',
      ctaPricing: 'عرض الأسعار',
      benefits: [
        { icon: Shield, text: 'متصل بشكل أصيل بنظام الـ ERP' },
        { icon: Zap, text: 'يعمل بالكامل دون اتصال بالإنترنت' },
        { icon: CheckCircle, text: 'بدون تكلفة تطوير برمجيات' },
      ],
    },
    metrics: [
      { to: 8, suffix: ' تطبيقات', label: 'تطبيقات مخصصة تم نشرها', sub: 'السلامة والصحة المهنية، العمليات، والتوصيل' },
      { to: 45, suffix: ' دقيقة', label: 'متوسط وقت البناء', sub: 'من لوحة فارغة إلى تطبيق حي' },
      { to: 100, suffix: '%', label: 'إمكانية العمل دون اتصال', sub: 'يعمل في حقول النفط الصحراوية النائية' },
      { to: 0, suffix: ' أسطر', label: 'كود مطلوب للبناء', sub: 'مخطط مرئي لسير العمل بالسحب والإفلات' },
    ],
    featuresTitle: 'أنشئ تطبيقاتك بسرعة العمليات الفعلية.',
    featuresSub: 'لا تنتظر شهوراً لتطوير برمجيات مخصصة. اربط المدخلات بقواعد البيانات، ومزامنة السجلات دون اتصال بالإنترنت، وأتمتة العمليات في منصة واحدة.',
    featuresTag: 'قدرات منشئ التطبيقات',
    features: [
      {
        icon: Edit,
        color: '#8A37DD',
        tag: 'منشئ مرئي',
        title: 'نماذج سحب وإفلات لكل احتياجاتك التشغيلية.',
        body: 'صمم أدوات جمع بيانات غنية دون فتح بيئة تطوير. اختر من بين الحقول النصية، القوائم المنسدلة، حقول رفع الملفات، لوحات التوقيع الرقمي، رفع الصور، والتقاط إحداثيات الموقع (GPS). وحد عملك الميداني فوراً.',
        bullets: [
          'مصمم نماذج مرئي مع معاينات حية',
          'حقول محسوبة وقواعد تحقق مخصصة',
          'فواصل أقسام ونماذج خطوات متعددة',
          'حقول مسبقة للبناء للهوية الوطنية ورقم السجل التجاري',
        ],
        mockData: {
          rows: [
            { label: 'قسم النموذج: معلومات أساسية', value: 'تمت الإضافة ✓', status: 'green' as const },
            { label: 'رفع الصورة (إجباري)', value: 'تمت الإضافة ✓', status: 'green' as const },
            { label: 'التحقق من إحداثيات الموقع GPS', value: 'تمت الإضافة ✓', status: 'green' as const },
            { label: 'لوحة التوقيع الرقمي المدمجة', value: 'تمت الإضافة ✓', status: 'green' as const },
          ],
        },
      },
      {
        icon: Smartphone,
        color: '#0F6E56',
        tag: 'موبايل دون اتصال',
        title: 'تطبيقات تعمل أولاً دون اتصال في المواقع النائية.',
        body: 'مكن العمال الميدانيين، وجامعي مستودعات التخزين، وسائقي الشاحنات من إجراء عمليات التفتيش، وتوثيق عمليات التسليم، أو تسجيل تدقيق السلامة دون إنترنت. يحفظ EMVIVE السجلات بأمان في جهاز المستخدم ويقوم بمزامنتها تلقائياً بمجرد اكتشاف الشبكة.',
        bullets: [
          'تنسيقات أصلية متجاوبة بالكامل لنظامي iOS وAndroid',
          'محرك قاعدة بيانات محلي للموثوقية دون اتصال',
          'بروتوكول مزامنة خلفية مؤتمت بالكامل',
          'تحميل صور محسن بضغط تلقائي لحجم الملف',
        ],
        mockData: {
          kpis: [
            { label: 'السجلات المحفوظة دون اتصال', value: '14 سجلاً' },
            { label: 'حالة الشبكة', value: 'أوفلاين' },
            { label: 'حالة المزامنة', value: 'في انتظار الواي فاي' },
            { label: 'السعة التخزينية المحلية', value: '100% فارغة' },
          ],
        },
      },
      {
        icon: Database,
        color: '#378ADD',
        tag: 'مدمج في الـ ERP',
        title: 'اقرأ واكتب مباشرة في جداول الـ ERP الأساسية.',
        body: 'على عكس تطبيقات النماذج المستقلة (مثل نماذج جوجل أو جوت فورم)، يرتبط منشئ تطبيقات EMVIVE مباشرة بقاعدة بيانات الـ ERP. اختر قائمة عملائك النشطين، أو رموز مستودعات المخزون، أو دليل الموظفين لتغذية حقول الاختيار. تؤدي المدخلات لتعديلات فورية في الحسابات.',
        bullets: [
          'مرشحات استعلام حية لتحديد العملاء أو الموردين',
          'تحديث تلقائي لمستويات المخزون أو دفاتر الحسابات',
          'جداول قواعد بيانات مخصصة تنشأ من حقول النموذج مباشرة',
          'تحكم صارم في صلاحيات الوصول القائم على الأدوار للامتثال الأمني',
        ],
        mockData: {
          rows: [
            { label: 'استعلام قائمة العملاء', value: '420 نشط', status: 'green' as const },
            { label: 'قراءة مستويات المخزون', value: '18,482 منتج', status: 'green' as const },
            { label: 'الكتابة الخلفية: سجل الصيانة', value: 'تم الإعداد ✓', status: 'blue' as const },
            { label: 'تشفير حقول نقل البيانات', value: 'AES-256', status: 'green' as const },
          ],
        },
      },
      {
        icon: Layers,
        color: '#D85A30',
        tag: 'أتمتة سير العمل',
        title: 'حول المدخلات والنماذج إلى عمليات متعددة المراحل.',
        body: 'إرسال النموذج هو مجرد البداية. اربط النماذج المخصصة بمحرك سير عمل EMVIVE. عندما يرسل مفتش نموذج فحص جودة فاشل، قم بإعلام مدير القسم تلقائياً، وشغل عملية موافقة، وقفل بند المخزون في الـ ERP.',
        bullets: [
          'تشغيل مسارات العمل عند أي حدث لإرسال النموذج',
          'توجيه ديناميكي بناءً على مدخلات النماذج والبيانات',
          'سلاسل إشعارات بريد إلكتروني مؤتمتة وإرسال تقارير PDF',
          'مشغلات تخليص ضريبة هيئة الزكاة للفواتير',
        ],
        mockData: {
          kpis: [
            { label: 'العمليات المشغلة', value: '420 هذا الأسبوع', change: 'تمت المعالجة بالكامل', positive: true },
            { label: 'معدل نجاح اتفاقية الخدمة', value: '99.8%', change: 'الهدف: 99%', positive: true },
            { label: 'تنبيهات البريد المرسلة', value: '184 تنبيهاً', change: 'مشغلة تلقائياً', positive: true },
            { label: 'لوحة حالة العمليات', value: 'نشط', change: 'جميع المسارات تعمل', positive: true },
          ],
        },
      },
    ],
    testimonialQuote: 'قمنا ببناء تطبيق فحص ميداني مخصص في ساعتين فقط. يرسل المفتشون لدينا الصور وقوائم المراجعة دون اتصال بالإنترنت في مواقع صحراوية نائية، ويتم مزامنتها مع نظام ERP في اللحظة التي تتوفر فيها الشبكة.',
    testimonialAuthor: 'طارق الجميل',
    testimonialRole: 'مدير الصحة والسلامة والبيئة، الشركة السعودية للبنية التحتية · الدمام',
    faqTitle: 'الأسئلة الشائعة حول منشئ التطبيقات',
    faqs: [
      {
        q: 'هل أحتاج إلى خبرة برمجية لبناء التطبيقات؟',
        a: 'لا. يستخدم منشئ تطبيقات EMVIVE مصمماً مرئياً يعتمد على السحب والإفلات. يمكنك تكوين حقول البيانات والشروط والربط بالـ ERP عبر إعدادات واجهة مستخدم بديهية دون كتابة سطر كود واحد.',
      },
      {
        q: 'هل يمكن للتطبيقات المخصصة جمع البيانات دون اتصال بالإنترنت؟',
        a: 'نعم. تم تصميم تطبيقات الجوال في EMVIVE لتعمل دون اتصال بالإنترنت أولاً. يمكن للفرق الميدانية ملء النماذج والتقاط الصور وجمع التوقيعات بدون اتصال بالشبكة، وتُحفظ محلياً وتُزامن تلقائياً بمجرد توفر الاتصال.',
      },
      {
        q: 'هل يمكنني تحديد من يمكنه الوصول إلى تطبيقات مخصصة معينة؟',
        a: 'نعم. يمكنك إدارة الصلاحيات والأذونات بناءً على مجموعات المستخدمين أو الأقسام. على سبيل المثال، يمكن تقييد الوصول لتطبيق فحص المستودعات لفريق الخدمات اللوجستية، بينما تتوفر تطبيقات تقديم النفقات لجميع الموظفين.',
      },
      {
        q: 'هل هناك تكلفة إضافية لمنشئ التطبيقات المخصصة؟',
        a: 'لا. يتوفر منشئ التطبيقات المخصصة كجزء مدمج في باقتي النمو والمؤسسات. يمكنك بناء ونشر عدد غير محدود من التطبيقات والنماذج المخصصة لأفراد فريقك الداخليين.',
      },
      {
        q: 'ما هي قدرات الجهاز المحمول التي يدعمها منشئ التطبيقات؟',
        a: 'يمكن للنماذج المخصصة الوصول إلى أجهزة الهاتف المحمول، مما يسمح للمستخدمين بالتقاط الصور (وضغطها تلقائياً)، وتسجيل إحداثيات الموقع (GPS) للتحقق الميداني، وجمع التوقيعات الرقمية على الشاشات التي تعمل باللمس.',
      },
    ],
  },
};

const kpis = [
  { label: 'Active Custom Apps', value: '8 deployed', change: 'Across operations', positive: true },
  { label: 'Total Submissions', value: '14,820', change: '+240 today', positive: true },
  { label: 'Offline Sync Queue', value: '0 pending', change: 'All databases synced', positive: true },
  { label: 'Avg App Build Time', value: '45 mins', change: 'Zero IT support', positive: true },
];

const rows = [
  { label: 'HSE Inspections Form — 240 today', value: 'Sync Completed ✓', status: 'green' as const },
  { label: 'Field Service checklist — 42 items', value: 'Active Deployed', status: 'blue' as const },
  { label: 'Client Onboarding Form — KSA', value: '12 new logs', status: 'green' as const },
  { label: 'ZATCA Compliance Sync app', value: 'Connected', status: 'blue' as const },
];

export default async function AppBuilderPage({ params }: PageProps) {
  const resolvedParams = typeof params === 'object' && 'then' in params ? await params : params;
  const locale = resolvedParams?.locale || 'en';
  const isRtl = locale === 'ar';
  const localePath = (href: string) => `/${locale}${href}`;
  const t = content[locale as 'en' | 'ar'] || content.en;

  return (
    <>
      {/* Hero */}
      <section
        className="relative page-hero overflow-x-hidden"
        style={{ background: 'linear-gradient(135deg, #0D2B52 0%, #20133c 50%, #0a2d21 100%)' }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 60% 50% at 70% 50%, rgba(138,55,221,0.15) 0%, transparent 70%)' }}
        />
        <div className="container relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-start">
              <ScrollReveal direction={isRtl ? 'right' : 'left'}>
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest mb-5 px-3 py-1.5 rounded-full" style={{ background: 'rgba(138,55,221,0.2)', color: '#8A37DD', border: '1px solid rgba(138,55,221,0.3)' }}>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8A37DD] animate-pulse" />
                  {t.hero.tag}
                </span>
                <h1 className="text-white mt-2 mb-6">
                  {t.hero.title}
                </h1>
                <p className="text-[#C8CDD6] text-xl leading-relaxed mb-8">
                  {t.hero.subtitle}
                </p>
                <div className="flex flex-wrap gap-4 mb-10">
                  <Link href={localePath('/demo')} className="btn btn-amber btn-lg">
                    {t.hero.ctaDemo} <ArrowRight size={18} className="rtl-flip" />
                  </Link>
                  <Link href={localePath('/pricing')} className="btn btn-ghost btn-lg">
                    {t.hero.ctaPricing}
                  </Link>
                </div>
                <div className="flex flex-wrap gap-4">
                  {t.hero.benefits.map(({ icon: I, text }) => (
                    <div key={text} className="flex items-center gap-2 text-sm text-[#C8CDD6]">
                      <I size={14} className="text-[#8A37DD]" />
                      {text}
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>
            <ScrollReveal direction={isRtl ? 'left' : 'right'} delay={200}>
              <DashboardMock
                title={locale === 'ar' ? 'تطبيقات EMVIVE — بوابة السلامة المخصصة' : 'EMVIVE Apps — Custom HSE Portal'}
                accentColor="#8A37DD"
                kpis={kpis}
                rows={rows}
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {t.metrics.map((m, i) => (
              <ScrollReveal key={m.label} delay={i * 80}>
                <div className="text-center">
                  <div className="text-4xl lg:text-5xl font-bold mb-2" style={{ color: '#8A37DD' }}>
                    <AnimatedCounter to={m.to} suffix={m.suffix} />
                  </div>
                  <div className="font-semibold text-[#0D2B52] mb-1">{m.label}</div>
                  <div className="text-xs text-[#888780]">{m.sub}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Feature sections */}
      <section className="section-py bg-[#F5F7FA]">
        <div className="container">
          <ScrollReveal>
            <div className="text-center mb-20">
              <span className="eyebrow">{t.featuresTag}</span>
              <h2 className="mt-4 text-[#0D2B52] max-w-2xl mx-auto">{t.featuresTitle}</h2>
              <p className="mt-4 text-[#888780] max-w-xl mx-auto">{t.featuresSub}</p>
            </div>
          </ScrollReveal>
          <div className="flex flex-col gap-28">
            {t.features.map((f, i) => {
              const Icon = f.icon;
              const isEven = i % 2 === 0;
              return (
                <div key={f.tag} className="grid lg:grid-cols-2 gap-14 items-center">
                  <ScrollReveal
                    direction={isEven ? 'left' : 'right'}
                    className={isEven ? 'lg:order-1' : 'lg:order-2'}
                  >
                    <div className="text-start">
                      <div className="flex items-center gap-3 mb-5">
                        <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: `${f.color}15` }}>
                          <Icon size={22} style={{ color: f.color }} />
                        </div>
                        <span className="text-xs font-bold uppercase tracking-widest" style={{ color: f.color }}>{f.tag}</span>
                      </div>
                      <h2 className="text-[#0D2B52] mb-5">{f.title}</h2>
                      <p className="text-[#888780] leading-relaxed mb-6">{f.body}</p>
                      <ul className="flex flex-col gap-3">
                        {f.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-3 text-sm text-[#374151]">
                            <CheckCircle size={16} className="flex-shrink-0 mt-0.5" style={{ color: f.color }} />
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </ScrollReveal>
                  <ScrollReveal
                    direction={isEven ? 'right' : 'left'}
                    delay={150}
                    className={isEven ? 'lg:order-2' : 'lg:order-1'}
                  >
                    <DashboardMock
                      title={locale === 'ar' ? `تطبيقات EMVIVE — ${f.tag}` : `EMVIVE Apps — ${f.tag}`}
                      accentColor={f.color}
                      kpis={f.mockData.kpis ?? []}
                      rows={f.mockData.rows ?? []}
                    />
                  </ScrollReveal>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="section-py bg-[#0D2B52]">
        <div className="container max-w-3xl text-center">
          <ScrollReveal>
            <div className="text-5xl mb-6" style={{ color: '#8A37DD' }}>"</div>
            <p className="text-xl text-white leading-relaxed mb-8">
              {t.testimonialQuote}
            </p>
            <div className="flex items-center justify-center gap-3">
              <div className="w-12 h-12 rounded-full bg-[#8A37DD]/30 flex items-center justify-center text-white font-bold">
                {locale === 'ar' ? 'طج' : 'TA'}
              </div>
              <div className="text-start">
                <div className="text-white font-semibold">{t.testimonialAuthor}</div>
                <div className="text-[#C8CDD6] text-sm">{t.testimonialRole}</div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-py bg-white">
        <div className="container max-w-2xl">
          <ScrollReveal>
            <div className="text-center mb-10">
              <span className="eyebrow">{locale === 'ar' ? 'الأسئلة الشائعة' : 'FAQ'}</span>
              <h2 className="mt-4 text-[#0D2B52]">{t.faqTitle}</h2>
            </div>
          </ScrollReveal>
          <FAQAccordion items={t.faqs} />
        </div>
      </section>

      <CTABanner />
    </>
  );
}
