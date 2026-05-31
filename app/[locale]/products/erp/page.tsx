import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle, Shield, Zap, TrendingUp, Globe, FileText, Building2, BarChart3, RefreshCcw } from 'lucide-react';
import { CTABanner } from '@/components/sections/CTABanner';
import { FAQAccordion } from '@/components/sections/FAQAccordion';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { DashboardMock } from '@/components/ui/DashboardMock';

export const metadata: Metadata = {
  title: 'Cloud ERP for Saudi Arabia & UAE — ZATCA Phase 2 Certified | EMVIVE',
  description: 'EMVIVE ERP closes your books in 1 day, automates ZATCA Phase 2 e-invoicing, and gives your CFO real-time visibility across every entity. Built for Saudi Arabia and UAE.',
};

const content = {
  en: {
    hero: {
      tag: 'ZATCA Phase 2 Certified',
      title: 'ERP Software Designed for Growing Enterprises',
      subtitle: 'Manage finance, procurement, inventory, operations, and approvals from one centralized ERP platform.',
      ctaDemo: 'Book ERP Demo',
      ctaPricing: 'View Pricing',
      benefits: [
        { icon: Shield, text: 'ZATCA Phase 2 Certified' },
        { icon: Globe, text: 'Arabic-first UI' },
        { icon: Zap, text: 'Live in 3 weeks' },
      ],
    },
    metrics: [
      { to: 1, suffix: ' day', label: 'Month-end close', sub: 'Down from 5 days' },
      { to: 100, suffix: '%', label: 'ZATCA compliance', sub: 'Automated, zero manual' },
      { to: 3, suffix: ' weeks', label: 'Go-live timeline', sub: 'From kickoff to live' },
      { to: 40, suffix: '%', label: 'Finance team saved', sub: 'Eliminated manual work' },
    ],
    featuresTitle: 'Every financial process your business needs — automated.',
    featuresSub: 'From ZATCA e-invoicing to multi-entity consolidation, EMVIVE handles the work your finance team currently does manually.',
    features: [
      {
        icon: FileText,
        color: '#0F6E56',
        tag: 'ZATCA Phase 2',
        title: 'E-Invoicing that submits itself.',
        body: 'Every invoice you generate is automatically signed with your ZATCA digital certificate, submitted to the FATOORA portal, and archived — in seconds. No manual portal logins. No risk of submission failure. EMVIVE is directly certified, not through a third-party connector.',
        bullets: [
          'QR code embedded on every B2C invoice',
          'Clearance mode for B2B invoices over SAR 1,000',
          'Credit notes and debit notes handled automatically',
          'Full ZATCA archive for 7-year compliance period',
        ],
        mockData: {
          rows: [
            { label: 'INV-4821 — Al Futtaim Group', value: 'Cleared ✓', status: 'green' as const },
            { label: 'INV-4822 — Saudi Aramco Vendor', value: 'Cleared ✓', status: 'green' as const },
            { label: 'INV-4823 — Government Entity', value: 'Pending...', status: 'amber' as const },
            { label: 'ZATCA Compliance Rate', value: '100%', status: 'blue' as const },
          ],
        },
      },
      {
        icon: Building2,
        color: '#378ADD',
        tag: 'Multi-Entity',
        title: 'Manage 10 companies like 1.',
        body: 'Whether you run a holding group, subsidiaries in multiple countries, or branches across Saudi Arabia — EMVIVE gives you consolidated financial reporting across all entities from a single login. Inter-company transactions are automatically eliminated from group reports.',
        bullets: [
          'Consolidated P&L across all entities',
          'Inter-company transaction auto-elimination',
          'Per-entity and per-branch P&L and balance sheet',
          'Multi-currency with daily rate uploads',
        ],
        mockData: {
          kpis: [
            { label: 'Al Madar KSA', value: 'SAR 2.1M' },
            { label: 'Al Madar UAE', value: 'AED 1.4M' },
            { label: 'Al Madar India', value: 'INR 18.4M' },
            { label: 'Group Consolidated', value: 'SAR 4.8M' },
          ],
        },
      },
      {
        icon: RefreshCcw,
        color: '#EF9F27',
        tag: 'AR / AP',
        title: "Collections that don't need chasing.",
        body: 'EMVIVE AR automation sends payment reminders, escalates overdue invoices, and matches incoming bank payments to open invoices without manual intervention. Your AR aging clears itself. AP workflows route purchase invoices for approval before payment runs.',
        bullets: [
          'Automatic payment reminder sequences (3, 7, 14 day)',
          '3-way PO matching: Purchase Order → Receipt → Invoice',
          'Bank payment auto-matching via bank feed',
          'One-click WPS payment file for salaries',
        ],
        mockData: {
          rows: [
            { label: 'Reminder sent — INV-3820 (7 days)', value: 'Auto ✓', status: 'green' as const },
            { label: 'Al Rashidi Group (30 days)', value: 'SAR 44,200', status: 'red' as const },
            { label: 'Bank match — SAR 84,200', value: 'Matched ✓', status: 'green' as const },
            { label: 'Pending AP approval', value: '3 invoices', status: 'amber' as const },
          ],
        },
      },
      {
        icon: BarChart3,
        color: '#D85A30',
        tag: 'Inventory & Procurement',
        title: 'Never run out. Never overstock.',
        body: 'Real-time inventory across all warehouses. EMVIVE tracks every stock movement, automatically triggers purchase orders at reorder points, and reconciles received goods against POs. No more stockouts that stop production. No more overstocked warehouses draining cash.',
        bullets: [
          'Multi-warehouse with inter-location transfers',
          'Automatic reorder triggers based on safety stock',
          'Batch and serial number tracking',
          '3-way GRN reconciliation before payment',
        ],
        mockData: {
          rows: [
            { label: 'SKU-8821 — Steel Bars (Warehouse A)', value: '240 units', status: 'green' as const },
            { label: 'SKU-8834 — Electrical Fittings', value: '12 units ⚠', status: 'amber' as const },
            { label: 'Auto PO triggered — Supplier X', value: '200 units', status: 'blue' as const },
            { label: 'GRN-4821 awaiting approval', value: 'SAR 24,800', status: 'amber' as const },
          ],
        },
      },
    ],
    whoTitle: 'Built for every finance leader',
    whoSub: 'Who benefits',
    personas: [
      {
        role: 'CFO / Finance Director',
        pain: 'Month-end close takes 5 days. ZATCA submissions are manual and stressful. No real-time cash visibility.',
        outcome: 'Close books in 1 day. ZATCA runs automatically. Live P&L and cash dashboard, always current.',
        color: '#0F6E56',
      },
      {
        role: 'Accounts Manager',
        pain: 'Chasing payments manually. AR aging tracked in spreadsheets. Bank reconciliation takes 2 days.',
        outcome: 'Auto payment reminders. AR aging live on dashboard. Bank feeds reconcile daily, automatically.',
        color: '#378ADD',
      },
      {
        role: 'Operations / Procurement',
        pain: 'PO approvals over WhatsApp. No visibility into stock levels. Supplier invoices take weeks to approve.',
        outcome: 'Digital PO approvals with mobile sign-off. Real-time inventory. 3-way matching before payment.',
        color: '#EF9F27',
      },
    ],
    integrationsTitle: 'Connects to your existing tools',
    integrationsSub: '50+ pre-built integrations. From Saudi bank feeds to shipping partners and e-commerce platforms.',
    testimonialQuote: 'We moved from manual Excel-based accounting to EMVIVE in 3 weeks. Our month-end close went from 6 days to less than 1. The ZATCA integration alone saved us 20 hours a month.',
    testimonialAuthor: 'Mohammed Al-Rashidi',
    testimonialRole: 'CFO, Al Madar Trading Group · Riyadh',
    faqTitle: 'Common questions about EMVIVE ERP',
    ctaHeading: 'See EMVIVE ERP live',
    ctaSub: '30-minute session, tailored to your business.',
    ctaBtn: 'Request ERP Demo',
    formFirst: 'First Name',
    formEmail: 'Work Email',
    formCompany: 'Company Name',
    faqs: [
      {
        q: 'Is EMVIVE ERP ZATCA Phase 2 certified?',
        a: 'Yes. EMVIVE ERP holds direct ZATCA Phase 2 certification. It integrates with FATOORA via API — invoices are signed with your certificate and submitted automatically. No manual portal login required. We are not a connector to a third-party system; the certification is built-in.',
      },
      {
        q: 'How long does ERP implementation take?',
        a: 'Most customers go live in 2–4 weeks. Week 1: configuration and chart of accounts setup. Week 2: data migration (customers, suppliers, opening balances). Week 3: user training. Week 4: parallel run and go-live. We assign a dedicated implementation consultant from the Riyadh or Dubai office.',
      },
      {
        q: 'Can EMVIVE manage multiple companies in one system?',
        a: 'Yes. Multi-entity management is included in Growth and Enterprise plans. You can manage subsidiaries, holding companies, and branches from a single login. Consolidated financial reports (P&L, balance sheet, cashflow) across all entities are generated instantly with inter-company eliminations.',
      },
      {
        q: 'Does it support Arabic invoicing?',
        a: 'Yes. EMVIVE generates bilingual (Arabic + English) invoices. Arabic is the first language on all tax invoices, which is a requirement for many Saudi government and quasi-government buyers. The system is also fully operable in Arabic with a right-to-left interface.',
      },
      {
        q: 'What accounting standards does EMVIVE support?',
        a: 'EMVIVE supports IFRS (International Financial Reporting Standards) which is mandated for listed Saudi companies, and local GAAP standards. It generates financial statements in the format required by SOCPA (Saudi Organization for Chartered and Professional Accountants).',
      },
    ],
  },
  ar: {
    hero: {
      tag: 'معتمد للمرحلة الثانية من هيئة الزكاة',
      title: 'نظام ERP مصمم للشركات المتنامية',
      subtitle: 'إدارة المالية والمشتريات والمخزون والعمليات والموافقات من منصة ERP مركزية واحدة.',
      ctaDemo: 'احجز عرضاً لنظام ERP',
      ctaPricing: 'عرض الأسعار',
      benefits: [
        { icon: Shield, text: 'معتمد للمرحلة الثانية من هيئة الزكاة' },
        { icon: Globe, text: 'واجهة مستخدم عربية أولاً' },
        { icon: Zap, text: 'تشغيل مباشر خلال 3 أسابيع' },
      ],
    },
    metrics: [
      { to: 1, suffix: ' يوم', label: 'إغلاق نهاية الشهر', sub: 'بدلاً من 5 أيام سابقاً' },
      { to: 100, suffix: '%', label: 'الامتثال لهيئة الزكاة', sub: 'مؤتمت، صفر إدخال يدوي' },
      { to: 3, suffix: ' أسابيع', label: 'الجدول الزمني للتشغيل', sub: 'من البداية إلى البث الحي' },
      { to: 40, suffix: '%', label: 'وقت مالي موفر', sub: 'إلغاء العمل اليدوي المتكرر' },
    ],
    featuresTitle: 'كل عملية مالية يحتاجها عملك — مؤتمتة بالكامل.',
    featuresSub: 'من الفوترة الإلكترونية لهيئة الزكاة إلى توحيد الكيانات المتعددة، تتعامل EMVIVE مع المهام التي يقوم بها فريقك المالي يدوياً حالياً.',
    features: [
      {
        icon: FileText,
        color: '#0F6E56',
        tag: 'هيئة الزكاة المرحلة الثانية',
        title: 'فوترة إلكترونية تقدم وتثبت نفسها.',
        body: 'يتم توقيع كل فاتورة تصدرها تلقائياً بشهادتك الرقمية المعتمدة من هيئة الزكاة والدخل، وتُقدم إلى بوابة فاتورة، وتُحفظ خلال ثوانٍ. بدون تسجيل دخول يدوي للبوابة. EMVIVE معتمد مباشرة، وليس عبر وسيط.',
        bullets: [
          'رمز استجابة سريعة (QR) مدمج في كل فاتورة للأفراد (B2C)',
          'وضع التخليص المسبق لفواتير الأعمال (B2B) فوق 1000 ريال',
          'إصدار ومعالجة إشعارات الدائن والمدين تلقائياً',
          'أرشيف كامل متوافق مع متطلبات الحفظ لـ 7 سنوات للامتثال',
        ],
        mockData: {
          rows: [
            { label: 'فاتورة 4821 — مجموعة الفطيم', value: 'تم التخليص ✓', status: 'green' as const },
            { label: 'فاتورة 4822 — مورد أرامكو السعودية', value: 'تم التخليص ✓', status: 'green' as const },
            { label: 'فاتورة 4823 — جهة حكومية', value: 'قيد الانتظار...', status: 'amber' as const },
            { label: 'معدل الامتثال للزكاة والضريبة', value: '100%', status: 'blue' as const },
          ],
        },
      },
      {
        icon: Building2,
        color: '#378ADD',
        tag: 'متعدد الكيانات',
        title: 'إدارة 10 شركات كأنها شركة واحدة.',
        body: 'سواء كنت تدير مجموعة قابضة، أو شركات تابعة في دول متعددة، أو فروعاً في جميع أنحاء المملكة العربية السعودية — تمنحك EMVIVE تقارير مالية موحدة لجميع الكيانات من تسجيل دخول واحد. يتم استبعاد المعاملات البينية تلقائياً.',
        bullets: [
          'أرباح وخسائر موحدة عبر جميع الكيانات',
          'استبعاد تلقائي للمعاملات البينية والتحويلات',
          'أرباح وخسائر وميزانية عمومية لكل كيان وفرع على حدة',
          'دعم العملات المتعددة مع تحديث يومي لأسعار الصرف',
        ],
        mockData: {
          kpis: [
            { label: 'المدار السعودية', value: '2.1 مليون ريال' },
            { label: 'المدار الإماراتية', value: '1.4 مليون درهم' },
            { label: 'المدار الهند', value: '18.4 مليون روبية' },
            { label: 'المجموعة الموحدة', value: '4.8 مليون ريال' },
          ],
        },
      },
      {
        icon: RefreshCcw,
        color: '#EF9F27',
        tag: 'حسابات القبض والدفع',
        title: 'تحصيلات لا تحتاج إلى متابعة وملاحقة مستمرة.',
        body: 'تُرسل أتمتة حسابات القبض في EMVIVE تذكيرات بالدفع، وتُصعد الفواتير المتأخرة، وتطابق المدفوعات البنكية الواردة مع الفواتير المفتوحة دون تدخل يدوي. يتم توجيه فواتير المشتريات تلقائياً للموافقة.',
        bullets: [
          'سلسلة تذكيرات دفع تلقائية (3، 7، 14 يوماً) عبر الواتساب والبريد',
          'مطابقة ثلاثية لأوامر الشراء: أمر الشراء ← الاستلام ← الفاتورة',
          'مطابقة تلقائية للمدفوعات البنكية عبر التغذية المباشرة للحسابات',
          'ملف حماية الأجور (WPS) بضغطة واحدة متوافق مع البنوك المحلية',
        ],
        mockData: {
          rows: [
            { label: 'تم إرسال تذكير — فاتورة 3820', value: 'تلقائي ✓', status: 'green' as const },
            { label: 'مجموعة الرشيدي (متأخر 30 يوماً)', value: '44,200 ريال', status: 'red' as const },
            { label: 'تطابق بنكي — 84,200 ريال', value: 'متطابق ✓', status: 'green' as const },
            { label: 'فواتير شراء بانتظار الاعتماد', value: '3 فواتير', status: 'amber' as const },
          ],
        },
      },
      {
        icon: BarChart3,
        color: '#D85A30',
        tag: 'المخزون والمشتريات',
        title: 'لا ينفد المخزون أبداً. لا تزيد الكمية عن الحاجة.',
        body: 'تتبع المخزون في الوقت الفعلي عبر جميع المستودعات. يراقب EMVIVE مستويات المخزون، ويصدر أوامر الشراء تلقائياً عند نقاط إعادة الطلب، ويطابق البضائع المستلمة مع أوامر الشراء لمنع الهدر المالي.',
        bullets: [
          'مستودعات متعددة مع تحويلات بين الفروع والمستودعات',
          'مشغلات إعادة طلب تلقائية بناءً على مخزون الأمان والطلب',
          'تتبع الدفعات (Batches) والأرقام التسلسلية للمنتجات بدقة',
          'مطابقة ثلاثية لإشعار استلام البضائع (GRN) قبل السداد للورد',
        ],
        mockData: {
          rows: [
            { label: 'قضبان حديد (مستودع أ)', value: '240 وحدة', status: 'green' as const },
            { label: 'وصلات كهربائية (مستودع ب)', value: '12 وحدة ⚠', status: 'amber' as const },
            { label: 'أمر شراء تلقائي — المورد X', value: '200 وحدة', status: 'blue' as const },
            { label: 'استلام بضاعة 4821 بانتظار الاعتماد', value: '24,800 ريال', status: 'amber' as const },
          ],
        },
      },
    ],
    whoTitle: 'مصمم خصيصاً للقادة الماليين والتنفيذيين',
    whoSub: 'من المستفيد',
    personas: [
      {
        role: 'مدير مالي / رئيس الحسابات',
        pain: 'يستغرق إغلاق الشهر 5 أيام. تقديمات هيئة الزكاة يدوية ومرهقة. لا رؤية فورية للنقدية.',
        outcome: 'إغلاق الدفاتر في يوم واحد. الزكاة تعمل تلقائياً. لوحة أرباح وخسائر ونقدية حية دائماً.',
        color: '#0F6E56',
      },
      {
        role: 'مدير حسابات المقبوضات',
        pain: 'ملاحقة مستمرة للمدفوعات. تتبع أعمار الديون في جداول البيانات. تستغرق المطابقة يومين.',
        outcome: 'تذكيرات دفع تلقائية. تتبع أعمار الديون حياً على لوحة التحكم. مطابقة يومية بنكية تلقائية.',
        color: '#378ADD',
      },
      {
        role: 'العمليات والمشتريات',
        pain: 'موافقات أوامر الشراء عبر الواتساب. لا رؤية واضحة للمخزون. اعتماد فواتير الموردين يستغرق أسابيع.',
        outcome: 'موافقات رقمية مع اعتماد عبر الجوال. مخزون فوري. مطابقة ثلاثية قبل صرف المبالغ.',
        color: '#EF9F27',
      },
    ],
    integrationsTitle: 'يتكامل بسلاسة مع أدواتك الحالية',
    integrationsSub: 'أكثر من 50 تكاملاً جاهزاً. من التغذية البنكية للبنوك السعودية إلى شركاء الشحن ومنصات التجارة الإلكترونية.',
    testimonialQuote: 'انتقلنا من المحاسبة اليدوية القائمة على إكسل إلى EMVIVE خلال 3 أسابيع فقط. تقلص إغلاق نهاية الشهر لدينا من 6 أيام إلى أقل من يوم واحد. وفر علينا تكامل هيئة الزكاة وحده 20 ساعة عمل شهرياً.',
    testimonialAuthor: 'محمد الرشيدي',
    testimonialRole: 'المدير المالي، مجموعة المدار التجارية · الرياض',
    faqTitle: 'الأسئلة الشائعة حول نظام EMVIVE ERP',
    ctaHeading: 'شاهد نظام EMVIVE ERP حياً',
    ctaSub: 'جلسة مخصصة مدتها 30 دقيقة، تلبي احتياجات عملك بدقة.',
    ctaBtn: 'اطلب عرض ERP الآن',
    formFirst: 'الاسم الأول',
    formEmail: 'البريد الإلكتروني للعمل',
    formCompany: 'اسم الشركة',
    faqs: [
      {
        q: 'هل نظام EMVIVE ERP معتمد من هيئة الزكاة والضريبة والجمارك؟',
        a: 'نعم. نظام EMVIVE ERP حاصل على اعتماد مباشر للمرحلة الثانية من الفوترة الإلكترونية. يتكامل مع منصة فاتورة عبر واجهة برمجة التطبيقات (API) — يتم توقيع فواتيرك وتقديمها تلقائياً بالكامل دون تدخل يدوي.',
      },
      {
        q: 'كم يستغرق تطبيق النظام والتشغيل الفعلي؟',
        a: 'يستغرق معظم عملائنا من 2 إلى 4 أسابيع للبدء الفعلي. الأسبوع الأول: الإعداد وتهيئة شجرة الحسابات. الأسبوع الثاني: ترحيل البيانات (العملاء، الموردون، الأرصدة الافتتاحية). الأسبوع الثالث: تدريب المستخدمين. الأسبوع الرابع: التشغيل الموازي ثم الانطلاق المباشر.',
      },
      {
        q: 'هل يمكن لإدارة شركات متعددة من حساب واحد؟',
        a: 'نعم. تتوفر إدارة الكيانات المتعددة في خطط النمو والمؤسسات. يمكنك إدارة الشركات التابعة والفروع القابضة من تسجيل دخول موحد، مع إصدار فوري لتقارير أرباح وخسائر وميزانيات موحدة بعد استبعاد العمليات البينية تلقائياً.',
      },
      {
        q: 'هل يدعم الفواتير باللغة العربية؟',
        a: 'نعم بالكامل. يصدر EMVIVE فواتير ضريبية ثنائية اللغة (العربية والإنجليزية) متوافقة تماماً مع شروط الهيئة، وتظهر اللغة العربية أولاً وهي معتمدة لدى الجهات الحكومية والشركات الكبرى.',
      },
      {
        q: 'ما هي المعايير المحاسبية التي يدعمها النظام؟',
        a: 'يدعم EMVIVE المعايير الدولية للتقارير المالية (IFRS) المعتمدة للشركات في الخليج، ويصدر القوائم والتقارير المالية بالشكل المطلوب للامتثال للهيئة السعودية للمراجعين والمحاسبين (SOCPA).',
      },
    ],
  },
};

const kpis = [
  { label: 'Revenue MTD', value: 'SAR 4.82M', change: '12.4% vs last month', positive: true },
  { label: 'ZATCA Invoices', value: '2,847', change: 'All submitted', positive: true },
  { label: 'Pending AR', value: 'SAR 342K', change: '↓ 18% this week', positive: true },
  { label: 'Cash Position', value: 'SAR 1.24M', change: 'Across 3 banks', positive: true },
];

const chartBars = [
  { height: 55, label: 'Jan' },
  { height: 70, label: 'Feb' },
  { height: 60, label: 'Mar' },
  { height: 85, label: 'Apr' },
  { height: 72, label: 'May' },
  { height: 90, label: 'Jun' },
  { height: 78, label: 'Jul', highlight: true },
];

const rows = [
  { label: 'Al Madar Trading — INV-2847', value: 'SAR 84,200', status: 'green' as const },
  { label: 'ZATCA Submission #2847', value: '✓ Cleared', status: 'green' as const },
  { label: 'Al Rashidi Group — Overdue 15d', value: 'SAR 22,000', status: 'amber' as const },
  { label: 'Bank Reconciliation', value: '3 of 3 banks', status: 'blue' as const },
];

/* ─── Feature Section ─── */
function FeatureSection({
  feature,
  index,
  locale,
}: {
  feature: (typeof content.en.features)[0];
  index: number;
  locale: string;
}) {
  const isEven = index % 2 === 0;
  const Icon = feature.icon;

  return (
    <div className="grid lg:grid-cols-2 gap-12 items-center">
      {/* Copy */}
      <ScrollReveal
        direction={isEven ? 'left' : 'right'}
        className={isEven ? 'lg:order-1' : 'lg:order-2'}
      >
        <div className="text-start">
          <div className="flex items-center gap-2 mb-4">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: `${feature.color}15` }}
            >
              <Icon size={20} style={{ color: feature.color }} />
            </div>
            <span
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: feature.color }}
            >
              {feature.tag}
            </span>
          </div>
          <h2 className="text-[#0D2B52] mb-4">{feature.title}</h2>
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

      {/* Dashboard mock */}
      <ScrollReveal
        direction={isEven ? 'right' : 'left'}
        delay={150}
        className={isEven ? 'lg:order-2' : 'lg:order-1'}
      >
        <DashboardMock
          title={`EMVIVE ERP — ${feature.tag}`}
          accentColor={feature.color}
          kpis={feature.mockData.kpis ?? []}
          rows={feature.mockData.rows ?? []}
        />
      </ScrollReveal>
    </div>
  );
}

/* ─── Page ─── */
interface PageProps {
  params: Promise<{ locale: string }> | { locale: string };
}

export default async function ERPPage({ params }: PageProps) {
  const resolvedParams = typeof params === 'object' && 'then' in params ? await params : params;
  const locale = resolvedParams?.locale || 'en';
  const isRtl = locale === 'ar';
  const localePath = (href: string) => `/${locale}${href}`;
  const t = content[locale as 'en' | 'ar'] || content.en;

  return (
    <>
      {/* ── Hero ── */}
      <section
        className="relative page-hero overflow-x-hidden"
        style={{ background: 'linear-gradient(135deg, #0D2B52 0%, #0a3d6b 50%, #052038 100%)' }}
      >
        {/* Background glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 60% 50% at 70% 50%, rgba(15,110,86,0.18) 0%, transparent 70%)',
          }}
        />
        <div className="container relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-start">
              <ScrollReveal direction={isRtl ? 'right' : 'left'}>
                <span
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest mb-5 px-3 py-1.5 rounded-full"
                  style={{ background: 'rgba(15,110,86,0.2)', color: '#1D9E75', border: '1px solid rgba(15,110,86,0.3)' }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1D9E75] animate-pulse" />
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
                  {t.hero.benefits.map(({ icon: Icon, text }) => (
                    <div key={text} className="flex items-center gap-2 text-sm text-[#C8CDD6]">
                      <Icon size={14} className="text-[#1D9E75]" />
                      {text}
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>
            <ScrollReveal direction={isRtl ? 'left' : 'right'} delay={200}>
              <DashboardMock
                title={locale === 'ar' ? 'نظام EMVIVE ERP — لوحة القيادة المالية' : 'EMVIVE ERP — Finance Dashboard'}
                accentColor="#0F6E56"
                kpis={kpis}
                chartBars={chartBars}
                rows={rows}
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── Impact Metrics ── */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {t.metrics.map((m, i) => (
              <ScrollReveal key={m.label} delay={i * 80}>
                <div className="text-center">
                  <div
                    className="text-4xl lg:text-5xl font-bold mb-2"
                    style={{ color: '#0F6E56' }}
                  >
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

      {/* ── Feature Deep-Dives ── */}
      <section className="section-py bg-[#F5F7FA]">
        <div className="container">
          <ScrollReveal>
            <div className="text-center mb-20">
              <span className="eyebrow">{locale === 'ar' ? 'الوحدات الأساسية' : 'Core Modules'}</span>
              <h2 className="mt-4 text-[#0D2B52] max-w-2xl mx-auto">
                {t.featuresTitle}
              </h2>
              <p className="mt-4 text-[#888780] max-w-xl mx-auto">
                {t.featuresSub}
              </p>
            </div>
          </ScrollReveal>

          <div className="flex flex-col gap-28">
            {t.features.map((feature, i) => (
              <FeatureSection key={feature.tag} feature={feature} index={i} locale={locale} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Who Uses It ── */}
      <section className="section-py bg-white">
        <div className="container">
          <ScrollReveal>
            <div className="text-center mb-10">
              <span className="eyebrow">{t.whoSub}</span>
              <h2 className="mt-4 text-[#0D2B52]">{t.whoTitle}</h2>
            </div>
          </ScrollReveal>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {t.personas.map((persona, i) => (
              <ScrollReveal key={persona.role} delay={i * 100}>
                <div className="card h-full flex flex-col text-start">
                  <div
                    className="text-xs font-bold uppercase tracking-wider mb-4 px-3 py-1.5 rounded-full self-start"
                    style={{ background: `${persona.color}12`, color: persona.color }}
                  >
                    {persona.role}
                  </div>
                  <div className="mb-4">
                    <div className="text-xs text-[#888780] uppercase tracking-wide mb-2 font-semibold">{locale === 'ar' ? 'قبل إمفايف' : 'Today'}</div>
                    <p className="text-sm text-[#374151] leading-relaxed">{persona.pain}</p>
                  </div>
                  <div className="mt-auto pt-4 border-t border-gray-100">
                    <div className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: persona.color }}>{locale === 'ar' ? 'مع إمفايف' : 'With EMVIVE'}</div>
                    <p className="text-sm text-[#374151] leading-relaxed">{persona.outcome}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Integrations ── */}
      <section className="section-py bg-[#F5F7FA]">
        <div className="container text-center">
          <ScrollReveal>
            <span className="eyebrow">{locale === 'ar' ? 'التكاملات' : 'Integrations'}</span>
            <h2 className="mt-4 mb-4 text-[#0D2B52]">{t.integrationsTitle}</h2>
            <p className="text-[#888780] mb-10 max-w-lg mx-auto">
              {t.integrationsSub}
            </p>
          </ScrollReveal>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'ZATCA Portal', 'Al Rajhi Bank', 'NCB / SNB', 'SABB', 'Riyad Bank',
              'Aramex', 'SMSA Express', 'Shopify', 'WooCommerce',
              'Power BI', 'Tableau', 'Excel / CSV', 'Mada Payment', 'STC Pay',
            ].map((tool) => (
              <ScrollReveal key={tool}>
                <div className="px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm font-medium text-[#374151] hover:border-[#0F6E56] hover:text-[#0F6E56] transition-colors cursor-default">
                  {tool}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonial ── */}
      <section className="section-py bg-[#0D2B52]">
        <div className="container max-w-3xl text-center">
          <ScrollReveal>
            <div className="text-5xl mb-6" style={{ color: '#0F6E56' }}>"</div>
            <p className="text-xl text-white leading-relaxed mb-8">
              {t.testimonialQuote}
            </p>
            <div className="flex items-center justify-center gap-3">
              <div className="w-12 h-12 rounded-full bg-[#0F6E56]/30 flex items-center justify-center text-white font-bold">{locale === 'ar' ? 'مر' : 'MR'}</div>
              <div className="text-start">
                <div className="text-white font-semibold">{t.testimonialAuthor}</div>
                <div className="text-[#C8CDD6] text-sm">{t.testimonialRole}</div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── FAQ ── */}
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

      {/* ── Inline Demo CTA ── */}
      <section className="section-py bg-[#F5F7FA]">
        <div className="container max-w-xl">
          <ScrollReveal>
            <div className="card border-[#0F6E56]/20 border-2 text-start">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#0F6E56]/10 flex items-center justify-center">
                  <TrendingUp size={20} className="text-[#0F6E56]" />
                </div>
                <div>
                  <h3 className="font-bold text-[#0D2B52] text-lg">{t.ctaHeading}</h3>
                  <p className="text-sm text-[#888780]">{t.ctaSub}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="form-label">{t.formFirst}</label>
                  <input className="form-input" placeholder={locale === 'ar' ? 'محمد' : 'Mohammed'} />
                </div>
                <div>
                  <label className="form-label">{t.formEmail}</label>
                  <input className="form-input" type="email" placeholder="m@company.com" />
                </div>
              </div>
              <div className="mb-5">
                <label className="form-label">{t.formCompany}</label>
                <input className="form-input" placeholder={locale === 'ar' ? 'مجموعة المدار التجارية' : 'Al Madar Trading Group'} />
              </div>
              <Link href={localePath('/demo')} className="btn btn-primary w-full justify-center">
                {t.ctaBtn} <ArrowRight size={16} className="rtl-flip" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
