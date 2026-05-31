import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle, Monitor, ZoomIn, Mail, Database, Shield, Zap } from 'lucide-react';
import { CTABanner } from '@/components/sections/CTABanner';
import { FAQAccordion } from '@/components/sections/FAQAccordion';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { DashboardMock } from '@/components/ui/DashboardMock';

export const metadata: Metadata = {
  title: 'Business Intelligence & Reporting — Live KPI Dashboards for GMs & CFOs | EMVIVE',
  description: 'Consolidated reporting, live financial dashboards, and automated email reports. Connect to Power BI or use built-in drill-down tools. No BI team required.',
};

const content = {
  en: {
    hero: {
      tag: 'Real-time BI & Executive Analytics',
      title: 'Real-Time Reporting Built for Decision Makers',
      subtitle: 'Track business performance with live dashboards, operational insights, and executive-ready analytics.',
      ctaDemo: 'Explore Reporting',
      ctaPricing: 'View Pricing',
      benefits: [
        { icon: Shield, text: 'Consolidated reporting' },
        { icon: Zap, text: 'No BI resources required' },
        { icon: CheckCircle, text: 'Real-time performance metrics' },
      ],
    },
    metrics: [
      { to: 100, suffix: '%', label: 'Real-time accuracy', sub: 'No batch processing delays' },
      { to: 50, suffix: '+', label: 'Built-in reports', sub: 'P&L, AR, AP, Inventory, Payroll' },
      { to: 15, suffix: ' min', label: 'Report generation time', sub: 'Instantly build custom grids' },
      { to: 3, suffix: 'x', label: 'Faster decisions', sub: 'For GMs, CFOs, and owners' },
    ],
    featuresTitle: 'Re-engineer your business intelligence.',
    featuresSub: 'Stop compiling reports manually. EMVIVE delivers live executive dashboards, detailed drill-down analytics, and scheduled reporting directly to your inbox. Unified data, zero BI overhead.',
    features: [
      {
        icon: Monitor,
        color: '#D85A30',
        tag: 'Live Dashboards',
        title: "Your GM needs live numbers, not last month's.",
        body: 'Eliminate the week-long wait for monthly close. EMVIVE aggregates operational and financial data instantly. Keep track of sales pipelines, operational cash flows, and regional entity performances on real-time widgets.',
        bullets: [
          'Interactive widgets for revenue, margin, cash position, and aging AR',
          'Configurable layouts tailored to C-Suite, GMs, or department heads',
          'Per-branch or consolidated group tracking',
          'Real-time cash flow runway calculations',
        ],
        mockData: {
          kpis: [
            { label: 'Cash Inflow', value: 'SAR 842K' },
            { label: 'Cash Outflow', value: 'SAR 520K' },
            { label: 'Net Change', value: '+SAR 322K' },
            { label: 'Bank Feeds', value: 'Connected' },
          ],
        },
      },
      {
        icon: ZoomIn,
        color: '#0F6E56',
        tag: 'Drill-Down Analytics',
        title: 'From board-level summary to individual invoice in 2 clicks.',
        body: "Never take a static PDF report at face value. If you notice a spike in administrative expenses or a drop in a product line's gross margin, click directly into the chart to drill down to the transactions, journal entries, and originating receipts.",
        bullets: [
          'Interactive drill-down on every financial statement item',
          'Cross-reference audits directly to scan attachments and receipts',
          'Custom transactional query tools for accountants',
          'Filter tables by department, cost center, project, or employee',
        ],
        mockData: {
          rows: [
            { label: 'Group Operating Expense', value: 'SAR 142,000', status: 'blue' as const },
            { label: '└ Riyadh HQ Rent', value: 'SAR 80,000', status: 'green' as const },
            { label: '└ Marketing Campaigns', value: 'SAR 42,000', status: 'green' as const },
            { label: '└ Travel Claims (Unapproved)', value: 'SAR 20,000', status: 'amber' as const },
          ],
        },
      },
      {
        icon: Mail,
        color: '#378ADD',
        tag: 'Scheduled Reports',
        title: 'Automated delivery to the right inbox, on schedule.',
        body: 'Keep stakeholders aligned without manual emails. Set EMVIVE to compile and send automated daily, weekly, or monthly reports to board members, external auditors, or operations leads. Export in Excel, PDF, or CSV format.',
        bullets: [
          'Daily morning sales summaries via email',
          'Monthly consolidated package exports for the Board',
          'Excel-native exports with pre-built formulas',
          'Custom recipient lists with permission controls',
        ],
        mockData: {
          rows: [
            { label: 'Daily Sales Report — 8:00 AM', value: 'Emailed ✓', status: 'green' as const },
            { label: 'Monthly Consolidated P&L', value: 'PDF Exported', status: 'green' as const },
            { label: 'AR Aging Report — Monday', value: 'Excel Sent', status: 'green' as const },
            { label: 'Trigger Event Email', value: 'Active', status: 'blue' as const },
          ],
        },
      },
      {
        icon: Database,
        color: '#EF9F27',
        tag: 'BI Integration',
        title: 'Sync directly to Power BI, Tableau, or Looker.',
        body: 'For companies with advanced data analytics teams, EMVIVE offers direct secure read-replicas and standard API endpoints. Export clean, normalized tables straight into your business intelligence tools without complex CSV dumps.',
        bullets: [
          'Direct secure SQL database read-replica access',
          'REST API endpoints for ERP and HR data schemas',
          'Power BI data connector ready out of the box',
          'Incremental sync to preserve reporting database performance',
        ],
        mockData: {
          kpis: [
            { label: 'API Queries Today', value: '2,481' },
            { label: 'Data Sync Latency', value: '< 2.4s' },
            { label: 'Active BI Clients', value: '3 endpoints' },
            { label: 'API Gateway', value: 'Online' },
          ],
        },
      },
    ],
    testimonialQuote: "I used to wait until the 10th of the month to see last month's P&L. Now I open EMVIVE on my phone every morning and know exactly where we stand.",
    testimonialAuthor: 'Rami Khalil',
    testimonialRole: 'General Manager, Gulf Star Trading',
    faqTitle: 'Common questions about reporting & analytics',
    faqs: [
      {
        q: 'What standard reports are built into EMVIVE?',
        a: 'EMVIVE includes 50+ pre-built compliance reports. These include IFRS-compliant Balance Sheets, P&Ls, and Statements of Cash Flows. You also get operational reports like AR/AP Aging tables, Inventory Valuation ledger, Cost-Center breakups, and GOSI/WPS payroll summaries.',
      },
      {
        q: 'Can I build custom report layouts?',
        a: 'Yes. Our drag-and-drop report builder allows you to select fields, create custom groupings, group by cost-centers, and write conditional formulas. Once saved, you can add them to dashboards or set them on automated delivery schedules.',
      },
      {
        q: 'How frequently does reporting data update?',
        a: 'All data is real-time. The moment an invoice is cleared, a payroll run is completed, or a inventory goods receipt note is signed, the numbers are instantly consolidated and reflected in all reporting widgets.',
      },
      {
        q: 'Does it support multi-currency consolidation?',
        a: 'Yes. You can run consolidated group reports in your primary currency (such as SAR) while subsidiaries invoice in AED, OMR, or USD. Conversion rates are fetched daily from trusted financial networks, with automatic realized and unrealized FX gain/loss entries.',
      },
      {
        q: 'Can we connect third-party BI tools like Power BI?',
        a: 'Yes. You can access your EMVIVE database using our REST API or pull transactional history directly using our Power BI connector to build advanced custom modeling pipelines.',
      },
    ],
  },
  ar: {
    hero: {
      tag: 'تحليلات مباشرة وذكاء أعمال تشغيلي',
      title: 'تقارير في الوقت الفعلي مصممة لصناع القرار',
      subtitle: 'تتبع أداء الأعمال من خلال لوحات معلومات مباشرة، ورؤى تشغيلية، وتحليلات جاهزة للمديرين التنفيذيين.',
      ctaDemo: 'استكشف التقارير والتحليلات',
      ctaPricing: 'عرض الأسعار',
      benefits: [
        { icon: Shield, text: 'تقارير مالية وتشغيلية موحدة' },
        { icon: Zap, text: 'لا يتطلب توظيف محللي بيانات' },
        { icon: CheckCircle, text: 'مؤشرات أداء حية ومحدثة فورياً' },
      ],
    },
    metrics: [
      { to: 100, suffix: '%', label: 'دقة فورية للبيانات', sub: 'بدون تأخير لمعالجة الدفعات' },
      { to: 50, suffix: '+', label: 'تقرير مبني مسبقاً بالنظام', sub: 'أرباح وخسائر، أعمار ديون، مخازن، رواتب' },
      { to: 15, suffix: ' دقيقة', label: 'زمن تصميم تقرير مخصص', sub: 'بناء جداول ومقارنات فورية' },
      { to: 3, suffix: ' أضعاف', label: 'قرارات تشغيلية أسرع', sub: 'للمديرين العامين والشركاء والمديرين الماليين' },
    ],
    featuresTitle: 'أعد تنظيم ذكاء الأعمال وصناعة القرار لديك.',
    featuresSub: 'توقف عن تجميع التقارير يدوياً. يقدم EMVIVE لوحات قيادة تنفيذية مباشرة، وتحليلات تفصيلية للأرقام، وتقارير مجدولة تصل لصندوق بريدك تلقائياً ببيانات موحدة وتكلفة تشغيلية منعدمة.',
    features: [
      {
        icon: Monitor,
        color: '#D85A30',
        tag: 'لوحات تحكم مباشرة',
        title: 'مديرك العام يحتاج أرقاماً حية، وليس أرقام الشهر الماضي.',
        body: 'ألغِ الانتظار الذي يستمر أسبوعاً لإغلاق الشهر. يجمع EMVIVE البيانات التشغيلية والمالية على الفور. تتبع قنوات المبيعات، والتدفقات النقدية التشغيلية، وأداء الفروع والكيانات الجغرافية على لوحات تحكم حية ومحدثة لحظياً.',
        bullets: [
          'عناصر تفاعلية للإيرادات، الهوامش، النقدية، وأعمار الديون',
          'تخطيط لوحات مخصص للإدارات التنفيذية أو مديري الأقسام والفروع',
          'تتبع مخصص لكل فرع أو تتبع موحد للمجموعة بأكملها',
          'احتساب فوري ومستقبلي لمعدلات التدفق والسيولة النقدية',
        ],
        mockData: {
          kpis: [
            { label: 'التدفق النقدي الوارد', value: '842,000 ريال' },
            { label: 'التدفق النقدي الخارج', value: '520,000 ريال' },
            { label: 'صافي التغير المالي', value: '+322,000 ريال' },
            { label: 'حالة الحسابات البنكية', value: 'متصلة بالكامل' },
          ],
        },
      },
      {
        icon: ZoomIn,
        color: '#0F6E56',
        tag: 'تحليلات تفصيلية وعميقة',
        title: 'من ملخص مستوى مجلس الإدارة إلى الفاتورة الفردية بنقرتين.',
        body: 'لا تقبل أبداً بتقرير PDF جامد. إذا لاحظت ارتفاعاً مفاجئاً في المصاريف الإدارية أو انخفاضاً بهامش ربح منتج ما، انقر مباشرة على الرسم البياني للانتقال للتفاصيل، والوصول للقيود اليومية والفواتير والوصولات الأصلية.',
        bullets: [
          'استعراض تفصيلي تفاعلي لأي بند في القوائم المالية والميزانية',
          'تدقيق مرجعي متبادل للمرفقات والفواتير الممسوحة ضوئياً',
          'أدوات استعلام تشغيلية ومحاسبية مخصصة للماليين',
          'تصفية الجداول حسب القسم، مركز التكلفة، المشروع، أو الموظف',
        ],
        mockData: {
          rows: [
            { label: 'المصاريف التشغيلية للمجموعة', value: '142,000 ريال', status: 'blue' as const },
            { label: '└ إيجار مقر الرياض الرئيسي', value: '80,000 ريال', status: 'green' as const },
            { label: '└ الحملات التسويقية الرقمية', value: '42,000 ريال', status: 'green' as const },
            { label: '└ مطالبات السفر المعلقة', value: '20,000 ريال', status: 'amber' as const },
          ],
        },
      },
      {
        icon: Mail,
        color: '#378ADD',
        tag: 'تقارير مجدولة آلياً',
        title: 'توصيل تقارير تلقائي لصندوق الوارد المناسب بالوقت المناسب.',
        body: 'حافظ على توافق أصحاب المصلحة دون إرسال إيميلات يدوية كل مرة. اضبط EMVIVE لتجميع وإرسال تقارير يومية أو أسبوعية أو شهرية تلقائياً لأعضاء مجلس الإدارة أو المدققين أو مديري الفروع بصيغة Excel أو PDF.',
        bullets: [
          'ملخصات مبيعات صباحية يومية عبر البريد الإلكتروني للشركاء',
          'حزم تقارير موحدة تصدر وتوجه لمجلس الإدارة شهرياً',
          'تصدير ملفات Excel مع صياغة ومعادلات محاسبية مدمجة تلقائياً',
          'قوائم مستلمين مخصصة مع صلاحيات دقيقة للتحكم بالوصول',
        ],
        mockData: {
          rows: [
            { label: 'تقرير المبيعات اليومي — 8:00 صباحاً', value: 'تم الإرسال ✓', status: 'green' as const },
            { label: 'الأرباح والخسائر الموحدة الشهرية', value: 'تم التصدير PDF', status: 'green' as const },
            { label: 'تقرير أعمار الديون — كل إثنين', value: 'تم الإرسال Excel', status: 'green' as const },
            { label: 'إرسال بناءً على تجاوز حدود معينة', value: 'نشط وفعال', status: 'blue' as const },
          ],
        },
      },
      {
        icon: Database,
        color: '#EF9F27',
        tag: 'التكامل مع أنظمة ذكاء الأعمال',
        title: 'ربط مباشر وموثق مع Power BI و Tableau و Looker.',
        body: 'للشركات التي تمتلك فرق تحليل بيانات متطورة، يوفر EMVIVE ربطاً مباشراً آمناً بقواعد البيانات (Read-Replicas) وواجهات برمجية قياسية (APIs) لتصدير الجداول دون الحاجة لتصدير ملفات CSV يدوياً.',
        bullets: [
          'وصول آمن ومباشر لقاعدة البيانات لفرق تحليل البيانات الخاصة بك',
          'واجهات برمجة تطبيقات (REST APIs) للموارد البشرية والـ ERP',
          'موصل Power BI معتمد وجاهز للتشغيل مباشرة دون إعدادات معقدة',
          'مزامنة تصاعدية ذكية للمحافظة على سرعة وأداء خوادم التشغيل',
        ],
        mockData: {
          kpis: [
            { label: 'استعلامات واجهة التطبيق اليوم', value: '2,481 استعلام' },
            { label: 'زمن مزامنة البيانات والتحليل', value: '< 2.4 ثانية' },
            { label: 'نقاط ربط BI النشطة', value: '3 واجهات' },
            { label: 'بوابة الـ API التشغيلية', value: 'متصلة بالكامل' },
          ],
        },
      },
    ],
    testimonialQuote: 'كنت أنتظر حتى العاشر من كل شهر لأستعرض أرباح وخسائر الشهر الماضي. الآن، أفتح EMVIVE من جوالي كل صباح وأعرف بدقة أين تقف أعمالنا.',
    testimonialAuthor: 'رامي خليل',
    testimonialRole: 'المدير العام، شركة نجم الخليج للتجارة',
    faqTitle: 'الأسئلة الشائعة حول التقارير وتحليلات الأعمال',
    faqs: [
      {
        q: 'ما هي التقارير الافتراضية المدمجة في EMVIVE؟',
        a: 'يتضمن EMVIVE أكثر من 50 تقريراً قياسياً جاهزاً للامتثال وقراءة الأداء، تشمل الميزانيات العمومية وفق معايير IFRS، قائمة التدفقات النقدية، أعمار ديون العملاء والموردين، تقييم المخازن، وتفاصيل رواتب الموظفين وWPS.',
      },
      {
        q: 'هل يمكنني بناء قالب تقرير مخصص بالكامل؟',
        a: 'نعم. تتيح لك أداة تصميم التقارير سحب وإفلات الحقول، وتصنيف الأرقام حسب مراكز التكلفة، وإضافة معادلات محاسبية مخصصة وحفظ القالب للوصول إليه مستقبلاً أو جدولته للإرسال الآلي.',
      },
      {
        q: 'ما مدى سرعة تحديث الأرقام والتقارير المالية؟',
        a: 'كافة البيانات محدثة وفورية. بمجرد اعتماد قيد يومية، أو إغلاق فاتورة مبيعات، أو استلام بضاعة بالمخزن، تنعكس التغيرات فوراً في كافة التقارير ولوحات التحكم دون أي تأخير.',
      },
      {
        q: 'هل يدعم النظام توحيد القوائم المالية متعددة العملات؟',
        a: 'نعم بالكامل. يمكنك مراجعة التقارير الموحدة للمجموعة بعملتك الأساسية (مثال: الريال السعودي) بينما تصدر فروعك أو شركاتك التابعة فواتيرها بالدرهم الإماراتي، أو الدولار، مع مطابقة أسعار الصرف تلقائياً وتسجيل الفروقات.',
      },
      {
        q: 'هل يمكننا ربط أدوات خارجية مثل Power BI بالمنصة؟',
        a: 'نعم. توفر EMVIVE نقاط اتصال برمجية (APIs) وموصل Power BI مخصصاً يسمح لفرق تحليل البيانات لديك بسحب البيانات التشغيلية وبناء نماذج تحليل متقدمة وتوقعات إحصائية خاصة بك.',
      },
    ],
  },
};

const kpis = [
  { label: 'Revenue Today', value: 'SAR 148,200', change: '+8.4% vs avg', positive: true },
  { label: 'Gross Margin', value: '38.4%', change: 'Target: 35%', positive: true },
  { label: 'Outstanding AR', value: 'SAR 2.1M', change: 'Avg: 42 days', positive: true },
  { label: 'Cash Runway', value: '94 days', change: 'Across 3 currencies', positive: true },
];

const chartBars = [
  { height: 45, label: 'Mon' },
  { height: 62, label: 'Tue' },
  { height: 55, label: 'Wed' },
  { height: 78, label: 'Thu' },
  { height: 68, label: 'Fri' },
  { height: 92, label: 'Sat' },
  { height: 84, label: 'Sun', highlight: true },
];

const rows = [
  { label: 'Monthly P&L Report', value: 'On track ✓', status: 'green' as const },
  { label: 'AR Aging >60d', value: 'SAR 142K', status: 'amber' as const },
  { label: 'Top Customer — Al Futtaim Group', value: 'SAR 820K MTD', status: 'blue' as const },
  { label: 'ZATCA Compliance rate', value: '100% Cleared', status: 'green' as const },
];

interface PageProps {
  params: Promise<{ locale: string }> | { locale: string };
}

export default async function ReportingPage({ params }: PageProps) {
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
        style={{ background: 'linear-gradient(135deg, #0D2B52 0%, #1c2730 50%, #2b1f1a 100%)' }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 60% 50% at 70% 50%, rgba(216,90,48,0.15) 0%, transparent 70%)' }}
        />
        <div className="container relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-start">
              <ScrollReveal direction={isRtl ? 'right' : 'left'}>
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest mb-5 px-3 py-1.5 rounded-full" style={{ background: 'rgba(216,90,48,0.2)', color: '#D85A30', border: '1px solid rgba(216,90,48,0.3)' }}>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D85A30] animate-pulse" />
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
                <div className="flex flex-wrap gap-6">
                  {t.hero.benefits.map(({ icon: I, text }) => (
                    <div key={text} className="flex items-center gap-2 text-sm text-[#C8CDD6]">
                      <I size={14} className="text-[#D85A30]" />
                      {text}
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>
            <ScrollReveal direction={isRtl ? 'left' : 'right'} delay={200}>
              <DashboardMock title={locale === 'ar' ? 'ذكاء الأعمال — تحليلات الأداء والتقارير' : 'EMVIVE BI — Analytics Dashboard'} accentColor="#D85A30" kpis={kpis} chartBars={chartBars} rows={rows} />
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
                  <div className="text-4xl lg:text-5xl font-bold mb-2" style={{ color: '#D85A30' }}>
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
              <span className="eyebrow">{locale === 'ar' ? 'ذكاء أعمال متقدم للمؤسسات' : 'Advanced Business Intelligence'}</span>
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
                      title={`EMVIVE BI — ${f.tag}`}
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
            <div className="text-5xl mb-6" style={{ color: '#D85A30' }}>"</div>
            <p className="text-xl text-white leading-relaxed mb-8">
              {t.testimonialQuote}
            </p>
            <div className="flex items-center justify-center gap-3">
              <div className="w-12 h-12 rounded-full bg-[#D85A30]/30 flex items-center justify-center text-white font-bold">{locale === 'ar' ? 'رك' : 'RK'}</div>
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
