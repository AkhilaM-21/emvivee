import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle, CheckSquare, Layers, Bell, BarChart, Shield, Zap } from 'lucide-react';
import { CTABanner } from '@/components/sections/CTABanner';
import { FAQAccordion } from '@/components/sections/FAQAccordion';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { DashboardMock } from '@/components/ui/DashboardMock';

export const metadata: Metadata = {
  title: 'Workflow Automation — No-Code Approvals & Business Process Automation | EMVIVE',
  description: 'Automate approvals, purchase requests, leave workflows, and custom business processes. No-code workflow builder built for Middle East enterprise operations.',
};

const content = {
  en: {
    hero: {
      tag: 'No-Code Approvals & Process Engine',
      title: 'Automate Workflows Without Complexity',
      subtitle: 'Create approval flows, automate repetitive tasks, and streamline operations without manual coordination.',
      ctaDemo: 'See Workflow Demo',
      ctaPricing: 'View Pricing',
      benefits: [
        { icon: Shield, text: 'Audit trail & compliance' },
        { icon: Zap, text: 'Auto-reminders via WhatsApp' },
        { icon: CheckSquare, text: '100% No-code builder' },
      ],
    },
    metrics: [
      { to: 18, suffix: ' min', label: 'Avg Approval Time', sub: 'Down from 5 days over email' },
      { to: 100, suffix: '%', label: 'SLA Compliance', sub: 'Automatic escalation triggers' },
      { to: 12, suffix: '+', label: 'Active Workflows', sub: 'POs, Expenses, Leave, Onboarding' },
      { to: 85, suffix: '%', label: 'Processing time saved', sub: 'Eliminated approval bottlenecks' },
    ],
    featuresTitle: 'Re-engineer your business operations.',
    featuresSub: 'Design visual paths, eliminate email threads, automate compliance records, and unlock lightning-fast approvals across teams.',
    features: [
      {
        icon: CheckSquare,
        color: '#EF9F27',
        tag: 'Approvals Engine',
        title: 'Approval workflows that move at business speed.',
        body: 'Stop chasing signatures over WhatsApp or waiting on emails. EMVIVE sets up multi-level, conditional approval chains for purchase orders, business expenses, HR requests, and vendor agreements. Managers approve, reject, or comment on any request with a single click.',
        bullets: [
          'Multi-level approvals based on amount threshold or department',
          'Mobile-first layout for quick sign-offs on the go',
          'Sequential or parallel approval routing',
          'Digital signature capture with secure timestamping',
          'Ad-hoc delegators for when managers are on annual leave',
        ],
        mockData: {
          rows: [
            { label: 'PO-9928 — SAR 450,000 (Local Vendor)', value: 'Approved ✓ (L2)', status: 'green' as const },
            { label: 'PO-9929 — SAR 1.2M (International)', value: 'Pending L3 (CFO)', status: 'amber' as const },
            { label: 'SLA Escalation Timer', value: '45m remaining', status: 'blue' as const },
            { label: 'Audit Trail Signature', value: 'Verified ✓', status: 'green' as const },
          ],
        },
      },
      {
        icon: Layers,
        color: '#0F6E56',
        tag: 'No-Code Builder',
        title: 'Design custom workflows without writing code.',
        body: 'Empower operations, finance, and HR managers to build their own approval routing. Drag-and-drop triggers, define condition paths (e.g. if purchase amount > SAR 100K, route to CEO), and set automated actions without waiting for IT resources.',
        bullets: [
          'Drag-and-drop process visualizer',
          'Conditional routing logic based on form fields',
          'Custom form creation for data collection',
          'Version control to safely edit and test workflows',
          'Pre-built templates for standard business processes',
        ],
        mockData: {
          kpis: [
            { label: 'Workflow Drafts', value: '2 in testing' },
            { label: 'Live Workflows', value: '12 active' },
            { label: 'Total Runs', value: '4,821 runs' },
            { label: 'Builder Status', value: 'Ready' },
          ],
        },
      },
      {
        icon: Bell,
        color: '#378ADD',
        tag: 'Smart Notifications',
        title: 'Never lose a request in an inbox again.',
        body: 'Auto-reminders and escalations keep approvals moving. If a manager does not approve a high-priority purchase request within the SLA period, EMVIVE automatically sends a WhatsApp/SMS notification or escalates the request to the next manager.',
        bullets: [
          'WhatsApp Business, SMS, and Email integrations',
          'Push notifications for mobile app users',
          'Custom SLA timers and automatic escalation logic',
          'Bilingual notifications (Arabic & English)',
          'Real-time request status tracking for employees',
        ],
        mockData: {
          rows: [
            { label: 'WhatsApp Alert — CFO', value: 'Sent ✓', status: 'green' as const },
            { label: 'Email reminder — Procurement', value: 'Sent ✓', status: 'green' as const },
            { label: 'SLA Escalated — PO-9929', value: 'Auto-Route', status: 'red' as const },
            { label: 'Push Notification — Manager A', value: 'Received', status: 'blue' as const },
          ],
        },
      },
      {
        icon: BarChart,
        color: '#D85A30',
        tag: 'Analytics & Compliance',
        title: 'Spot bottlenecks. Audit every single step.',
        body: 'Gain absolute visibility into process efficiency. Identify which department or manager takes the longest to approve requests. Every single approval, rejection, and comment is logged with a secure tamper-proof audit trail for regulatory compliance.',
        bullets: [
          'Dashboard view of average approval time by department',
          'Identification of operational bottlenecks',
          'Full exportable audit log for internal and external auditors',
          'SLA compliance rate tracking over time',
          'Process bottleneck auto-detection',
        ],
        mockData: {
          kpis: [
            { label: 'Avg PO Time', value: '18 mins', change: '↓ 40% this month', positive: true },
            { label: 'SLA Breach Rate', value: '0%', change: 'Perfect month', positive: true },
            { label: 'Audit Trail Logs', value: '100% Signed', change: 'SEC compliant', positive: true },
            { label: 'System Uptime', value: '99.99%', change: 'All active', positive: true },
          ],
        },
      },
    ],
    testimonialQuote: 'Our purchase approvals used to take 5 days over WhatsApp with no audit trail. With EMVIVE workflows, the CFO approves on mobile in minutes and every single step is logged.',
    testimonialAuthor: 'Khalid Ibrahim',
    testimonialRole: 'Operations Director, Al Noor Group',
    faqTitle: 'Common questions about workflow automation',
    faqs: [
      {
        q: 'Can I build custom workflows without IT?',
        a: "Yes. EMVIVE's no-code builder is designed for business users. HR, procurement, and finance managers can configure approval steps, condition paths, and notification rules using our visual builder without writing code.",
      },
      {
        q: 'Does it integrate with EMVIVE ERP?',
        a: 'Yes. The workflow engine is natively embedded in the EMVIVE platform. Approved purchase requests automatically create purchase orders in the ERP, expense approvals flow directly to AP ledger entries, and leave approvals update the payroll system.',
      },
      {
        q: 'Can approvals happen on mobile devices?',
        a: 'Yes. Approvers can act on requests through our mobile app, responsive web client, or even directly via interactive links in WhatsApp/Email notifications, allowing business decisions to proceed from anywhere.',
      },
      {
        q: 'What triggers can I use to initiate a workflow?',
        a: 'Workflows can be triggered by form submissions, ERP events (such as a new invoice matching threshold), date-based events, stock dropping below reorder levels, or manual triggers from specific users.',
      },
      {
        q: 'How do escalations work if someone is away?',
        a: 'You can set up SLA timers for each approval stage. If an action is not taken within the specified hours, the system can automatically escalate the request to the next level of management or auto-delegate to an designated alternate approver.',
      },
    ],
  },
  ar: {
    hero: {
      tag: 'موافقة بدون كود ومحرك العمليات',
      title: 'أتمتة سير العمل بدون تعقيد',
      subtitle: 'إنشاء تدفقات الموافقات، وأتمتة المهام المتكررة، وتبسيط العمليات دون تنسيق يدوي.',
      ctaDemo: 'شاهد عرض أتمتة العمليات',
      ctaPricing: 'عرض الأسعار',
      benefits: [
        { icon: Shield, text: 'سجل تدقيق كامل للالتزام' },
        { icon: Zap, text: 'تنبيهات تلقائية عبر واتساب' },
        { icon: CheckSquare, text: 'منشئ موافقات 100% بدون كود' },
      ],
    },
    metrics: [
      { to: 18, suffix: ' دقيقة', label: 'متوسط وقت الموافقة', sub: 'بدلاً من 5 أيام سابقاً بالإيميلات' },
      { to: 100, suffix: '%', label: 'الالتزام باتفاقية الخدمة', sub: 'مشغلات تصعيد تلقائية فورية' },
      { to: 12, suffix: '+', label: 'سير عمل نشط', sub: 'أوامر شراء، نفقات، فواتير، فروع' },
      { to: 85, suffix: '%', label: 'توفير الوقت المالي', sub: 'القضاء تماماً على عنق الزجاجة' },
    ],
    featuresTitle: 'أعد تنظيم عمليات منشأتك لتصبح أسرع.',
    featuresSub: 'صمّم مسارات مرئية، وتخلص من سلاسل الإيميلات الطويلة، وأتمت سجلات الامتثال للحصول على موافقات فورية.',
    features: [
      {
        icon: CheckSquare,
        color: '#EF9F27',
        tag: 'محرك الموافقات',
        title: 'تدفقات موافقات تتحرك بسرعة أعمالك الفعلية.',
        body: 'توقف عن ملاحقة التوقيعات عبر واتساب أو انتظار ردود الإيميلات. يؤسس EMVIVE سلاسل موافقات مشروطة ومتعددة المستويات لأوامر الشراء، ونفقات الأعمال، وطلبات الموارد البشرية، واتفاقيات الموردين. يوافق المديرون أو يرفضون أو يعلقون بنقرة واحدة.',
        bullets: [
          'موافقات متعددة المستويات بناءً على مبلغ الفاتورة أو القسم',
          'تصميم يدعم الجوال أولاً لتوقيع المعاملات بسرعة أثناء التنقل',
          'توجيه موافقات متتابع (توالي) أو متوازٍ (توازي)',
          'توقيع رقمي للموافقة مع طابع زمني آمن بالكامل',
          'تخصيص مفوضين مؤقتين في حال إجازات المديرين',
        ],
        mockData: {
          rows: [
            { label: 'طلب شراء 9928 — 450,000 ريال', value: 'تمت الموافقة ✓', status: 'green' as const },
            { label: 'طلب شراء 9929 — 1.2 مليون ريال', value: 'بانتظار المدير المالي', status: 'amber' as const },
            { label: 'مؤقت تصعيد اتفاقية الخدمة', value: 'متبقي 45 دقيقة', status: 'blue' as const },
            { label: 'سجل التوقيعات الرقمي', value: 'موثق ✓', status: 'green' as const },
          ],
        },
      },
      {
        icon: Layers,
        color: '#0F6E56',
        tag: 'منشئ بدون كود',
        title: 'صمم سير عمل مخصصاً بالكامل دون كتابة سطر كود.',
        body: 'امنح مديري العمليات والمالية والموارد البشرية القوة لتصميم وتوجيه الموافقات بأنفسهم. اسحب وأسقط المشغلات، وحدد المسارات الشرطية (مثال: إذا كان مبلغ الشراء > 100,000 ريال، وجه الطلب للرئيس التنفيذي)، واضبط الإجراءات التلقائية دون انتظار فريق IT.',
        bullets: [
          'واجهة مرئية بالكامل لسحب وإفلات العناصر والعمليات',
          'توجيه شرطي ذكي للمسارات بناءً على حقول النموذج الأساسي',
          'بناء نماذج مخصصة بالكامل لجمع البيانات من الفروع والموظفين',
          'إدارة الإصدارات لاختبار وتعديل سير العمل بأمان قبل إطلاقه',
          'قوالب جاهزة مسبقاً للعمليات التشغيلية القياسية للشركات',
        ],
        mockData: {
          kpis: [
            { label: 'مسودات تحت الاختبار', value: 'مسودتين' },
            { label: 'سير عمل نشط حالياً', value: '12 مساراً فعالاً' },
            { label: 'إجمالي مرات التشغيل', value: '4,821 تشغيل' },
            { label: 'حالة المنشئ مرئياً', value: 'جاهز تماماً' },
          ],
        },
      },
      {
        icon: Bell,
        color: '#378ADD',
        tag: 'إشعارات ذكية',
        title: 'لن تضيع معاملة أو طلب في صندوق الوارد بعد اليوم.',
        body: 'تحافظ التذكيرات والتصعيدات التلقائية على حركة الموافقات. إذا لم يوافق المدير على طلب شراء عاجل خلال الفترة المحددة، يقوم EMVIVE تلقائياً بإرسال إشعار تفاعلي عبر الواتساب/SMS أو يصعد الطلب للمدير الأعلى.',
        bullets: [
          'ربط مباشر مع واتساب الأعمال (WhatsApp Business) والرسائل النصية والبريد',
          'إشعارات فورية على شاشة الجوال لمستخدمي تطبيق المنصة',
          'مؤقتات اتفاقية خدمة مخصصة مع منطق تصعيد آلي بالكامل',
          'إشعارات ثنائية اللغة تدعم العربية والإنجليزية بامتياز',
          'تتبع فوري لحالة الطلبات من قِبل الموظف مرسل الطلب',
        ],
        mockData: {
          rows: [
            { label: 'تنبيه واتساب — المدير المالي', value: 'تم الإرسال ✓', status: 'green' as const },
            { label: 'تذكير بالبريد — المشتريات', value: 'تم الإرسال ✓', status: 'green' as const },
            { label: 'تصعيد تلقائي — طلب 9929', value: 'تم التوجيه آلياً', status: 'red' as const },
            { label: 'إشعار منبثق — مدير العمليات', value: 'تم الاستلام', status: 'blue' as const },
          ],
        },
      },
      {
        icon: BarChart,
        color: '#D85A30',
        tag: 'تحليلات والامتثال',
        title: 'حدد الاختناقات. راجع كل خطوة مع سجل كامل.',
        body: 'احصل على رؤية كاملة لكفاءة العمليات وسرعتها. اعرف بدقة أي قسم أو مدير يستغرق الوقت الأطول للموافقة على المعاملات. يتم تسجيل كل موافقة أو رفض أو تعليق في سجل تدقيق آمن غير قابل للتعديل لضمان الامتثال التام.',
        bullets: [
          'لوحة تحكم لمتوسط وقت الموافقات مقسماً حسب الأقسام وفترات العمل',
          'تحديد فوري للمديرين أو الفروع التي تشكل عنق زجاجة للعمليات',
          'سجل تدقيق كامل قابل للتصدير للمدققين الداخليين والخارجيين',
          'تتبع نسبة الالتزام باتفاقية مستوى الخدمة (SLA) بمرور الوقت',
          'كشف تلقائي للمهام المتأخرة واقتراح تبسيط الإجراءات',
        ],
        mockData: {
          kpis: [
            { label: 'وقت أمر الشراء', value: '18 دقيقة', change: '↓ 40% هذا الشهر', positive: true },
            { label: 'معدل خرق الاتفاقية', value: '0%', change: 'شهر مثالي', positive: true },
            { label: 'سجلات التدقيق', value: 'موقعة بالكامل', change: 'مطابقة للالتزام', positive: true },
            { label: 'جاهزية خوادم السحابة', value: '99.99%', change: 'فعال بالكامل', positive: true },
          ],
        },
      },
    ],
    testimonialQuote: 'كانت موافقات الشراء لدينا تستغرق 5 أيام وتتم بصورة عشوائية عبر الواتساب دون سجل رسمي. مع EMVIVE، يعتمد المدير المالي الطلبات من جواله في دقائق معدودة، وكل معاملة موثقة.',
    testimonialAuthor: 'خالد إبراهيم',
    testimonialRole: 'مدير العمليات، مجموعة النور · الرياض',
    faqTitle: 'الأسئلة الشائعة حول أتمتة سير العمل والموافقات',
    faqs: [
      {
        q: 'هل يمكنني بناء مسارات العمل والموافقات دون معرفة بالبرمجة؟',
        a: 'نعم بالكامل. تم تصميم منشئ المسارات البصري في EMVIVE ليعمل بدون كود. يستطيع مديرو الموارد البشرية والمشتريات والمالية تهيئة شروط الموافقات والتنبيهات بأنفسهم وسحب وإفلات العناصر وتحديد الصلاحيات بسهولة.',
      },
      {
        q: 'هل يتكامل محرك العمليات مع نظام EMVIVE ERP؟',
        a: 'نعم، التكامل مدمج وتلقائي. بمجرد اعتماد طلب الشراء، يتحول تلقائياً لأمر شراء رسمي بالـ ERP، واعتماد المصروفات يرحل كقيد محاسبي فوري بحسابات الدائنين، وتحديث موافقات الإجازة يغذي الرواتب مباشرة.',
      },
      {
        q: 'هل يمكن للمديرين الموافقة على الطلبات عبر الجوال؟',
        a: 'نعم. يستطيع المديرون تصفح واعتماد الطلبات عبر تطبيق الجوال، أو الويب، أو حتى مباشرة بالنقر على الروابط التفاعلية المرسلة إليهم عبر تنبيهات الواتساب الرسمية أو البريد الإلكتروني.',
      },
      {
        q: 'ما هي المشغلات التي يمكن استخدامها لبدء العمليات تلقائياً؟',
        a: 'يمكن بدء العملية تلقائياً عند تقديم نموذج، أو عند حدوث حركة بالـ ERP (مثل إصدار فاتورة فوق مبلغ محدد)، أو بناءً على تواريخ معينة، أو انخفاض المخزون عن حد الأمان، أو تشغيل يدوي من موظف مخول.',
      },
      {
        q: 'كيف يعمل تصعيد المعاملات في حال غياب أو تأخر المسؤول؟',
        a: 'يمكن تحديد زمن أقصى (اتفاقية خدمة) لكل مرحلة موافقة. وإذا انتهت المدة المحددة ولم يتخذ المسؤول إجراءً، يقوم النظام تلقائياً بتصعيد المعاملة للمستوى التالي أو تفويض بديل معين مسبقاً لمنع تعطل العمل.',
      },
    ],
  },
};

const kpis = [
  { label: 'PO Approvals Today', value: '24 approved', change: 'Avg: 18 min', positive: true },
  { label: 'Avg Approval Time', value: '18 min', change: 'SLA: 2 hours', positive: true },
  { label: 'SLA Breaches', value: '0 this week', change: '100% compliant', positive: true },
  { label: 'Active Workflows', value: '12', change: 'Across departments', positive: true },
];

const rows = [
  { label: 'Purchase Request (SAR 2.4M) — Al Noor Group', value: 'Approved ✓', status: 'green' as const },
  { label: 'Leave Request (12 pending) — Operations', value: 'Under Review', status: 'amber' as const },
  { label: 'Expense Claim (SAR 18,400) — Finance', value: 'Awaiting CFO', status: 'amber' as const },
  { label: 'Vendor Onboarding — Riyadh Branch', value: 'Completed ✓', status: 'green' as const },
];

interface PageProps {
  params: Promise<{ locale: string }> | { locale: string };
}

export default async function WorkflowPage({ params }: PageProps) {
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
        style={{ background: 'linear-gradient(135deg, #0D2B52 0%, #17243c 50%, #1F170A 100%)' }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 60% 50% at 70% 50%, rgba(239,159,39,0.15) 0%, transparent 70%)' }}
        />
        <div className="container relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-start">
              <ScrollReveal direction={isRtl ? 'right' : 'left'}>
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest mb-5 px-3 py-1.5 rounded-full" style={{ background: 'rgba(239,159,39,0.2)', color: '#EF9F27', border: '1px solid rgba(239,159,39,0.3)' }}>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#EF9F27] animate-pulse" />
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
                      <I size={14} className="text-[#EF9F27]" />
                      {text}
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>
            <ScrollReveal direction={isRtl ? 'left' : 'right'} delay={200}>
              <DashboardMock title={locale === 'ar' ? 'أتمتة العمليات — الموافقات وسير العمل' : 'EMVIVE Workflows — Approvals'} accentColor="#EF9F27" kpis={kpis} rows={rows} />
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
                  <div className="text-4xl lg:text-5xl font-bold mb-2" style={{ color: '#EF9F27' }}>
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
              <span className="eyebrow">{locale === 'ar' ? 'القدرات التشغيلية للمؤسسات' : 'Enterprise Capabilities'}</span>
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
                      title={`EMVIVE Workflows — ${f.tag}`}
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
            <div className="text-5xl mb-6" style={{ color: '#EF9F27' }}>"</div>
            <p className="text-xl text-white leading-relaxed mb-8">
              {t.testimonialQuote}
            </p>
            <div className="flex items-center justify-center gap-3">
              <div className="w-12 h-12 rounded-full bg-[#EF9F27]/30 flex items-center justify-center text-white font-bold">{locale === 'ar' ? 'خإ' : 'KI'}</div>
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
