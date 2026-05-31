import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle, Users, CreditCard, Clock, Shield, Smartphone, Zap } from 'lucide-react';
import { CTABanner } from '@/components/sections/CTABanner';
import { FAQAccordion } from '@/components/sections/FAQAccordion';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { DashboardMock } from '@/components/ui/DashboardMock';

export const metadata: Metadata = {
  title: 'HR & Payroll Software for Saudi Arabia & UAE — WPS, GOSI, ZATCA | EMVIVE',
  description: 'Run payroll for 500 employees in minutes. WPS-compliant, GOSI automated, end-of-service calculated. Leave management, digital payslips, and Arabic-first employee portal.',
};

const content = {
  en: {
    hero: {
      tag: 'WPS · GOSI · Saudi Labour Law',
      title: 'Modern HR & Payroll Management Simplified',
      subtitle: 'Manage attendance, payroll, employee lifecycle, and workforce operations from one unified system.',
      ctaDemo: 'Talk to HR Expert',
      ctaPricing: 'View Pricing',
      benefits: [
        { icon: Shield, text: 'Saudi Labour Law built-in' },
        { icon: Users, text: 'WPS & GOSI automated' },
        { icon: Smartphone, text: 'Employee self-service' },
      ],
    },
    metrics: [
      { to: 487, suffix: '+', label: 'Employees managed', sub: 'On a single account' },
      { to: 40, suffix: ' min', label: 'Monthly payroll run', sub: 'Down from 3 days' },
      { to: 100, suffix: '%', label: 'WPS compliance', sub: 'On-time every month' },
      { to: 0, suffix: ' errors', label: 'GOSI miscalculations', sub: 'Fully automated' },
    ],
    featuresTitle: 'Everything HR needs — with zero manual work.',
    featuresSub: 'From payroll calculation to WPS submission to employee self-service — EMVIVE HR handles the entire cycle.',
    features: [
      {
        icon: CreditCard,
        color: '#0F6E56',
        tag: 'Payroll Engine',
        title: 'Run payroll for 500 employees in 40 minutes.',
        body: 'EMVIVE processes every salary element — basic pay, allowances, deductions, overtime, and end-of-service accruals — in one automated run. Saudi Labour Law provisions are built-in. GOSI contributions (9% employer + 10% employee for Saudi nationals) are calculated automatically with no manual formulas.',
        bullets: [
          'Housing, transport, and other allowances per employee',
          'GOSI 9% / 10% split for Saudi nationals, auto-calculated',
          'End-of-service gratuity accrual updated monthly',
          'Retroactive pay adjustment for mid-month joiners',
          'Multi-bank salary disbursement in one click',
        ],
      },
      {
        icon: Shield,
        color: '#378ADD',
        tag: 'WPS & Compliance',
        title: 'WPS files that go direct to your bank.',
        body: 'EMVIVE generates the SIF (Salary Information File) in the exact format required by MOHRE (UAE) and HRSD (Saudi Arabia). The file is uploaded directly to your bank — Al Rajhi, NCB/SNB, Riyad Bank, SABB, Emirates NBD, and others. No manual file conversion. No portal logins.',
        bullets: [
          'Saudi WPS via HRSD-linked bank upload',
          'UAE WPS via MOHRE portal in SIF format',
          'Bank-direct integration with 12+ banks',
          'WPS compliance certificate auto-generated',
          'Late payment tracking and MOHRE fine alerts',
        ],
      },
      {
        icon: Clock,
        color: '#EF9F27',
        tag: 'Leave & Attendance',
        title: 'Leave management without the WhatsApp.',
        body: 'Employees submit leave requests from the mobile app. Managers approve with a tap. EMVIVE checks entitlement, deducts from balance, updates attendance, and feeds the payroll for the month — all automatically. No HR team involvement needed for routine requests.',
        bullets: [
          'Annual, sick, emergency, and Hajj leave types',
          'Manager approval on mobile with audit trail',
          'Attendance integration with fingerprint/access systems',
          'Public holiday calendar for KSA and UAE',
          'Leave liability calculated for end-of-service',
        ],
      },
      {
        icon: Smartphone,
        color: '#D85A30',
        tag: 'Employee Self-Service',
        title: 'Your employees never need to email HR.',
        body: 'The EMVIVE employee portal gives every team member access to their payslips, leave balances, documents, and salary certificates — in Arabic and English — on any device. HR workload drops by 60% as routine requests are handled digitally without intervention.',
        bullets: [
          'Arabic and English payslips on mobile',
          'Salary certificate generation in 10 seconds',
          'Employment letter auto-generation',
          'Leave balance and request history',
          'Expense claim submission with receipt photo',
        ],
      },
    ],
    testimonialQuote: "Our HR team of 2 people was spending 4 days every month on payroll. With EMVIVE it's 2 hours. WPS is handled automatically and we've never had a GOSI discrepancy since go-live.",
    testimonialAuthor: 'Fatima Al-Ansari',
    testimonialRole: 'HR Director, Riyadh Contracting Co. · 420 employees',
    faqTitle: 'Common questions about HR & Payroll',
    faqs: [
      {
        q: 'Is EMVIVE HR compliant with Saudi Labour Law?',
        a: 'Yes. EMVIVE HR is built around Saudi Labour Law provisions — including end-of-service gratuity calculations (half month per year for the first 5 years, full month thereafter), notice periods, and annual leave entitlements. The system is updated whenever HRSD issues new regulations.',
      },
      {
        q: 'Does it support WPS for both Saudi Arabia and UAE?',
        a: 'Yes. EMVIVE generates WPS-compliant salary files for both Saudi Arabia (HRSD/Mudad) and the UAE (MOHRE). The file format is specific to each country and links to your bank accounts for direct submission.',
      },
      {
        q: 'How is GOSI calculated?',
        a: 'GOSI contributions are calculated automatically based on employee nationality. For Saudi nationals: 9% employer + 10% employee contribution on base salary. For expatriates: 2% workplace hazard contribution only. The GOSI monthly file is generated automatically for submission.',
      },
      {
        q: 'Can employees access their own payslips?',
        a: 'Yes. Every employee gets access to the EMVIVE employee portal via mobile or web. They can view and download their payslips in Arabic and English, request salary certificates, check leave balances, and submit expense claims — without contacting HR.',
      },
      {
        q: 'Does it calculate end-of-service gratuity?',
        a: 'Yes. EMVIVE accrues end-of-service gratuity monthly for every employee according to Saudi Labour Law (Article 84). The accrual appears on your balance sheet every month. When an employee leaves, the final calculation is instant — showing years of service, the correct gratuity multiplier, and the net payable amount.',
      },
    ],
  },
  ar: {
    hero: {
      tag: 'حماية الأجور · التأمينات الاجتماعية · نظام العمل السعودي',
      title: 'إدارة الموارد البشرية والرواتب الحديثة بكل سهولة',
      subtitle: 'إدارة الحضور، الرواتب، دورة حياة الموظف، وعمليات القوى العاملة من نظام موحد واحد.',
      ctaDemo: 'تحدث مع خبير الموارد البشرية',
      ctaPricing: 'عرض الأسعار',
      benefits: [
        { icon: Shield, text: 'متوافق مع قانون العمل السعودي' },
        { icon: Users, text: 'أتمتة حماية الأجور والتأمينات' },
        { icon: Smartphone, text: 'خدمة ذاتية للموظفين' },
      ],
    },
    metrics: [
      { to: 487, suffix: '+', label: 'موظف يدار بالنظام', sub: 'في حساب واحد موحد' },
      { to: 40, suffix: ' دقيقة', label: 'تشغيل الرواتب شهرياً', sub: 'بدلاً من 3 أيام عمل سابقاً' },
      { to: 100, suffix: '%', label: 'الالتزام بحماية الأجور', sub: 'في الوقت المحدد كل شهر' },
      { to: 0, suffix: ' خطأ', label: 'أخطاء التأمينات (GOSI)', sub: 'أتمتة الحسابات بالكامل' },
    ],
    featuresTitle: 'كل ما تحتاجه الموارد البشرية — بصفر عمل يدوي.',
    featuresSub: 'من احتساب الرواتب إلى تقديمات حماية الأجور إلى الخدمة الذاتية للموظفين — EMVIVE تغطي الدورة بالكامل.',
    features: [
      {
        icon: CreditCard,
        color: '#0F6E56',
        tag: 'محرك الرواتب',
        title: 'شغّل رواتب 500 موظف في 40 دقيقة فقط.',
        body: 'يعالج EMVIVE كافة عناصر الراتب — الأجر الأساسي، البدلات، الاستقطاعات، العمل الإضافي، ومستحقات نهاية الخدمة — في تشغيل مؤتمت واحد. متطلبات نظام العمل السعودي مبنية بالكامل في النظام. تُحتسب اشتراكات التأمينات الاجتماعية (9% صاحب العمل + 10% الموظف للمواطنين) تلقائياً دون معادلات يدوية.',
        bullets: [
          'بدلات السكن والنقل والبدلات الأخرى لكل موظف',
          'تقسيم نسب التأمينات 9% / 10% للمواطنين تلقائياً',
          'مستحقات مكافأة نهاية الخدمة تُحدث وتُرحل محاسبياً شهرياً',
          'تسويات الرواتب بأثر رجعي للمنضمين في منتصف الشهر',
          'صرف الرواتب لعدة بنوك بضغطة زر واحدة',
        ],
      },
      {
        icon: Shield,
        color: '#378ADD',
        tag: 'حماية الأجور والامتثال',
        title: 'ملفات حماية الأجور تذهب مباشرة لبنكك.',
        body: 'يصدر EMVIVE ملف الرواتب (SIF) بالصيغة الدقيقة المطلوبة من وزارة الموارد البشرية والتنمية الاجتماعية بالسعودية (مدد) والإمارات. يُرفع الملف مباشرة لبنكك — الراجحي، الأهلي، الرياض، ساب، الإمارات دبي الوطني، وغيرها. لا حاجة لتحويل صيغ الملفات يدوياً.',
        bullets: [
          'نظام حماية الأجور السعودي عبر الرفع المباشر للبنوك',
          'نظام حماية الأجور الإماراتي بالصيغة القياسية المعتمدة',
          'ربط مباشر مع أكثر من 12 بنكاً محلياً وإقليمياً',
          'تحديث وإصدار شهادة الامتثال لحماية الأجور تلقائياً',
          'تنبيهات الغرامات المالية وتأخر سداد الأجور لمنع المخالفات',
        ],
      },
      {
        icon: Clock,
        color: '#EF9F27',
        tag: 'الإجازات والحضور',
        title: 'إدارة الإجازات بدون جروبات الواتساب.',
        body: 'يقدم الموظفون طلبات الإجازة من تطبيق الجوال. يوافق المديرون بنقرة واحدة. يتحقق EMVIVE تلقائياً من الأرصدة المتبقية، ويخصم أيام الإجازة، ويحدث سجلات الحضور، ويغذي محرك الرواتب للشهر — كل ذلك تلقائياً دون تدخل بشري.',
        bullets: [
          'أنواع إجازات متعددة: سنوية، مرضية، اضطرارية، والحج',
          'موافقة المدير عبر الجوال مع سجل تدقيق وتاريخ كامل',
          'تكامل مع أجهزة البصمة وأنظمة حضور الموظفين',
          'تقاويم الإجازات الرسمية والعطلات للمملكة والإمارات',
          'احتساب مخصص الإجازة لمستحقات نهاية الخدمة محاسبياً',
        ],
      },
      {
        icon: Smartphone,
        color: '#D85A30',
        tag: 'خدمة الموظفين الذاتية',
        title: 'لن يحتاج موظفوك لإرسال إيميل للموارد البشرية.',
        body: 'تمنح بوابة الخدمة الذاتية الموظفين وصولاً فورياً لكشوف رواتبهم، وأرصدة إجازاتهم، ومستنداتهم، وشهادات تعريف الراتب باللغتين العربية والإنجليزية، على أي جهاز. ينخفض عبء العمل الإداري على HR بنسبة 60%.',
        bullets: [
          'كشوف رواتب باللغتين على تطبيق الجوال',
          'إصدار فوري لخطاب تعريف الراتب المعتمد خلال 10 ثوانٍ',
          'إنشاء خطابات الموارد البشرية وتوجيهها تلقائياً',
          'متابعة رصيد الإجازات وتاريخ الطلبات السابقة',
          'تقديم عهد ومطالبات المصاريف مع إرفاق صور الفواتير',
        ],
      },
    ],
    testimonialQuote: 'كان فريق الموارد البشرية لدينا المكون من شخصين يقضي 4 أيام كاملة شهرياً لإعداد الرواتب. مع EMVIVE يستغرق الأمر ساعتين فقط. يتم معالجة ملفات حماية الأجور تلقائياً ولم نواجه أي تباين في التأمينات منذ تطبيق النظام.',
    testimonialAuthor: 'فاطمة الأنصاري',
    testimonialRole: 'مديرة الموارد البشرية، شركة الرياض للمقاولات · 420 موظفاً',
    faqTitle: 'الأسئلة الشائعة حول الموارد البشرية والرواتب',
    faqs: [
      {
        q: 'هل نظام الموارد البشرية متوافق تماماً مع نظام العمل السعودي؟',
        a: 'نعم. تم تصميم EMVIVE بالكامل حول أحكام نظام العمل السعودي — بما في ذلك احتساب مكافأة نهاية الخدمة بدقة (نصف راتب للخمس سنوات الأولى، وراتب كامل بعد ذلك)، وفترات الإنذار، ومستحقات الإجازات. ويتم تحديث النظام فور صدور أي تعديلات تشريعية من الوزارة.',
      },
      {
        q: 'هل يدعم نظام حماية الأجور (WPS) في السعودية والإمارات؟',
        a: 'نعم. يصدر EMVIVE ملفات حماية الأجور المعتمدة والمتوافقة مع متطلبات مدد (السعودية) ووزارة الموارد البشرية (الإمارات). يتم توليد الملف بالصيغة المطلوبة لبنكك لتسهيل عملية التحويل المباشر.',
      },
      {
        q: 'كيف يتم احتساب نسب التأمينات الاجتماعية (GOSI)؟',
        a: 'تُحتسب نسب التأمينات تلقائياً بناءً على جنسية الموظف. للمواطنين السعوديين: يتم اقتطاع 9% حصة صاحب العمل + 10% حصة الموظف من الأجر الخاضع للاشتراك. ولغير السعوديين: تُحتسب 2% نسبة الأخطار المهنية وتتحملها المنشأة بالكامل.',
      },
      {
        q: 'هل يستطيع الموظفون الاطلاع على كشوف رواتبهم بشكل مستقل؟',
        a: 'نعم. يحصل كل موظف على حساب خاص في بوابة الموظفين الذاتية. يمكنهم استعراض كشوف الرواتب وتحميلها بالعربية والإنجليزية، والتقدم بطلب إجازة، ومعرفة الأرصدة المتبقية دون الحاجة لمراجعة إدارة شؤون الموظفين.',
      },
      {
        q: 'كيف يتم احتساب وتأمين مستحقات مكافأة نهاية الخدمة؟',
        a: 'يقوم النظام باحتساب مخصص مكافأة نهاية الخدمة بشكل تراكمي شهري لكل موظف وفق المادة 84 من قانون العمل، ويظهر كالتزام مالي في الميزانية العمومية بشكل دوري. وعند التصفية أو إنهاء الخدمة، يتم الحساب فورياً بناءً على مدة الخدمة الفعلية والأجر الأخير.',
      },
    ],
  },
};

const kpis = [
  { label: 'Employees on Payroll', value: '487', change: '+12 this month', positive: true },
  { label: 'Payroll Processed', value: 'SAR 2.84M', change: 'This month', positive: true },
  { label: 'WPS Status', value: '✓ Submitted', change: 'All 487 employees', positive: true },
  { label: 'GOSI Contribution', value: 'SAR 142K', change: 'Auto-calculated', positive: true },
];

const rows = [
  { label: 'Basic Salary — 487 employees', value: 'SAR 2,284,000', status: 'green' as const },
  { label: 'Housing Allowance', value: 'SAR 342,000', status: 'blue' as const },
  { label: 'GOSI (9% employer)', value: 'SAR 142,200', status: 'amber' as const },
  { label: 'Income Tax Deductions', value: 'SAR 18,400', status: 'amber' as const },
  { label: 'WPS File — Al Rajhi Bank', value: 'Ready to submit', status: 'green' as const },
];

function FeatureBlock({
  feature,
  index,
  locale,
}: {
  feature: (typeof content.en.features)[0];
  index: number;
  locale: string;
}) {
  const Icon = feature.icon;
  const isEven = index % 2 === 0;
  return (
    <div className="grid lg:grid-cols-2 gap-14 items-center">
      <ScrollReveal
        direction={isEven ? 'left' : 'right'}
        className={isEven ? 'lg:order-1' : 'lg:order-2'}
      >
        <div className="text-start">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: `${feature.color}15` }}>
              <Icon size={22} style={{ color: feature.color }} />
            </div>
            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: feature.color }}>{feature.tag}</span>
          </div>
          <h2 className="text-[#0D2B52] mb-5">{feature.title}</h2>
          <p className="text-[#888780] leading-relaxed mb-6">{feature.body}</p>
          <ul className="flex flex-col gap-3">
            {feature.bullets.map((b) => (
              <li key={b} className="flex items-start gap-3 text-sm text-[#374151]">
                <CheckCircle size={16} className="flex-shrink-0 mt-0.5" style={{ color: feature.color }} />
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
          title={`EMVIVE HR — ${feature.tag}`}
          accentColor={feature.color}
          kpis={index === 0 ? kpis : [
            { label: locale === 'ar' ? 'درجة الامتثال' : 'Compliance Score', value: '100%', change: locale === 'ar' ? 'ملتزم بالكامل' : 'Fully compliant', positive: true },
            { label: locale === 'ar' ? 'موافقات معلقة' : 'Pending Approvals', value: '3', change: locale === 'ar' ? 'طلبات إجازة' : 'Leave requests', positive: true },
            { label: locale === 'ar' ? 'إجمالي الرواتب' : 'This Month', value: 'SAR 2.84M', change: locale === 'ar' ? 'رواتب الشهر' : 'Payroll total', positive: true },
            { label: locale === 'ar' ? 'التشغيل القادم' : 'Next Run', value: '28 May', change: locale === 'ar' ? 'خلال 6 أيام' : 'In 6 days', positive: true },
          ]}
          rows={index === 0 ? rows : [
            { label: locale === 'ar' ? 'أحمد خالد — إجازة سنوية (5 أيام)' : 'Ahmed Khalid — Annual Leave (5d)', value: locale === 'ar' ? 'مقبول ✓' : 'Approved ✓', status: 'green' as const },
            { label: locale === 'ar' ? 'سارة المنصوري — إجازة مرضية' : 'Sara Al-Mansouri — Sick Leave', value: locale === 'ar' ? 'بانتظار المدير' : 'Pending Manager', status: 'amber' as const },
            { label: locale === 'ar' ? 'تقديم حماية الأجور — مايو' : 'WPS Submission — May 2025', value: locale === 'ar' ? '487 موظفاً' : '487 employees', status: 'green' as const },
            { label: locale === 'ar' ? 'ملف التأمينات — مايو' : 'GOSI File — May 2025', value: locale === 'ar' ? 'جاهز للرفع' : 'Ready to upload', status: 'blue' as const },
          ]}
        />
      </ScrollReveal>
    </div>
  );
}

interface PageProps {
  params: Promise<{ locale: string }> | { locale: string };
}

export default async function HRPayrollPage({ params }: PageProps) {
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
        style={{ background: 'linear-gradient(135deg, #0D2B52 0%, #1a1a3a 50%, #0a2d1f 100%)' }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 60% 50% at 70% 50%, rgba(55,138,221,0.15) 0%, transparent 70%)' }}
        />
        <div className="container relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-start">
              <ScrollReveal direction={isRtl ? 'right' : 'left'}>
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest mb-5 px-3 py-1.5 rounded-full" style={{ background: 'rgba(55,138,221,0.2)', color: '#378ADD', border: '1px solid rgba(55,138,221,0.3)' }}>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#378ADD] animate-pulse" />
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
                      <I size={14} className="text-[#378ADD]" />
                      {text}
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>
            <ScrollReveal direction={isRtl ? 'left' : 'right'} delay={200}>
              <DashboardMock title={locale === 'ar' ? 'نظام EMVIVE المالي — شؤون الموظفين والرواتب' : 'EMVIVE HR — Payroll Dashboard'} accentColor="#378ADD" kpis={kpis} rows={rows} />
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
                  <div className="text-4xl lg:text-5xl font-bold mb-2" style={{ color: '#378ADD' }}>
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
              <span className="eyebrow">{locale === 'ar' ? 'إمكانيات النظام' : 'Capabilities'}</span>
              <h2 className="mt-4 text-[#0D2B52] max-w-2xl mx-auto">{t.featuresTitle}</h2>
              <p className="mt-4 text-[#888780] max-w-xl mx-auto">{t.featuresSub}</p>
            </div>
          </ScrollReveal>
          <div className="flex flex-col gap-28">
            {t.features.map((f, i) => <FeatureBlock key={f.tag} feature={f} index={i} locale={locale} />)}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="section-py bg-[#0D2B52]">
        <div className="container max-w-3xl text-center">
          <ScrollReveal>
            <div className="text-5xl mb-6" style={{ color: '#378ADD' }}>"</div>
            <p className="text-xl text-white leading-relaxed mb-8">
              {t.testimonialQuote}
            </p>
            <div className="flex items-center justify-center gap-3">
              <div className="w-12 h-12 rounded-full bg-[#378ADD]/30 flex items-center justify-center text-white font-bold">{locale === 'ar' ? 'فا' : 'FA'}</div>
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
