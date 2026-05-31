import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle, Shield, Zap, Settings, BarChart, HardHat, Cpu } from 'lucide-react';
import { CTABanner } from '@/components/sections/CTABanner';
import { FAQAccordion } from '@/components/sections/FAQAccordion';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { DashboardMock } from '@/components/ui/DashboardMock';

export const metadata: Metadata = {
  title: 'MRP & Manufacturing ERP Software KSA & UAE | EMVIVE',
  description: 'Unify material requirements planning (MRP), visual production scheduling, detailed Bill of Materials (BOM) costing, and machine maintenance. Built for factories.',
};

const kpis = [
  { label: 'Active Work Orders', value: '14 orders', change: 'On shop floor', positive: true },
  { label: 'Machine Utilization', value: '88% OEE', change: '+4.2% this month', positive: true },
  { label: 'Defect / Scrap Rate', value: '0.4%', change: 'Target: < 1.0%', positive: true },
  { label: 'MRP Run Status', value: 'Completed ✓', change: 'Next run in 12h', positive: true },
];

const rows = [
  { label: 'Work Order #8821 — 100t Steel Tubes', value: 'In Production', status: 'green' as const },
  { label: 'Preventive Maintenance — Machine B', value: 'Completed ✓', status: 'green' as const },
  { label: 'QC inspection — Batch #24', value: 'Passed ✓', status: 'green' as const },
  { label: 'MRP Purchase recommendation', value: 'PO-849 Sent', status: 'blue' as const },
];

const metrics = [
  { to: 22, suffix: '%', label: 'OEE increase', sub: 'Minimizing machine idle times' },
  { to: 30, suffix: '%', label: 'Material waste reduced', sub: 'Optimized cutting and batching' },
  { to: 100, suffix: '%', label: 'Batch-to-source traceability', sub: 'Raw material to finished goods log' },
  { to: 18, suffix: '%', label: 'Shop floor efficiency gain', sub: 'Digital job card confirmations' },
];

const painPoints = [
  {
    pain: 'Inaccurate BOM Costing',
    desc: 'Finance estimates finished goods margins on old spreadsheets, ignoring weekly commodity price shifts.',
    solution: 'Dynamic Multi-Level BOM Costing',
    outcome: 'Material costs automatically recalculate when raw material purchase orders clear, giving you precise, real-time product margins.',
  },
  {
    pain: 'Machine Bottlenecks',
    desc: 'Shop floor managers schedule work orders on whiteboards, leading to idle machines and missed shipment dates.',
    solution: 'Visual Gantt Capacity Planner',
    outcome: 'Drag-and-drop scheduling calculates machine availability, labor shifts, and maintenance down-times dynamically.',
  },
  {
    pain: 'Late Quality Inspections',
    desc: 'Defects are only caught at final packaging, meaning entire batch runs must be scrapped or reworked.',
    solution: 'Routing-Stage QC Checkpoints',
    outcome: 'Digital job cards require operators to record measurements and scan approvals at each stage before moving production.',
  },
  {
    pain: 'Raw Material Shortages',
    desc: 'Work stops mid-run because essential chemicals or fittings are missing, prompting expensive rush deliveries.',
    solution: 'Demand-Driven MRP Engine',
    outcome: 'EMVIVE analyzes open sales orders and production schedules to automatically issue purchase recommendations for raw inputs.',
  },
];

const features = [
  {
    icon: Settings,
    color: '#0F6E56',
    tag: 'MRP & Planning',
    title: 'Demand-driven Material Requirements Planning (MRP).',
    body: `Stop guessing when to order raw materials. EMVIVE calculates lead times, stock levels, safety cushions, and open orders to generate purchase suggestions. Sync your procurement timelines to match your factory scheduling perfectly.`,
    bullets: [
      'Automatic procurement recommendations based on manufacturing schedules',
      'Lead-time modeling for overseas suppliers to avoid raw stockouts',
      'Sales-forecast integration for seasonal inventory planning',
      'Inventory reservations for high-priority client orders',
    ],
    mockData: {
      rows: [
        { label: 'Demand: order SO-8842', value: '400 units', status: 'blue' as const },
        { label: 'Raw Stock (Available)', value: '180 units', status: 'amber' as const },
        { label: 'Purchase Suggestion', value: 'Buy 220 units', status: 'blue' as const },
        { label: 'Suggested Vendor', value: 'Saudi Copper Co.', status: 'green' as const },
      ],
    },
  },
  {
    icon: Cpu,
    color: '#EF9F27',
    tag: 'BOM Costing',
    title: 'Multi-level Bill of Materials (BOM) with live cost tracking.',
    body: `Manage complex assemblies with ease. Design sub-assembly BOMs, input scrap factors, account for machine energy overheads, and allocate direct labor rates. When raw material costs shift, your finished goods valuation updates dynamically.`,
    bullets: [
      'Infinite sub-assembly BOM nesting levels',
      'Dynamic costing updates linked to recent PO prices',
      'Configurable scrap and yield factors by item and machine routing',
      'Direct and indirect production overhead allocations',
    ],
    mockData: {
      kpis: [
        { label: 'BOM Layers', value: '4 levels' },
        { label: 'Raw material cost', value: 'SAR 142.00', change: '82%', positive: true },
        { label: 'Overhead + Labor cost', value: 'SAR 31.20', change: '18%', positive: true },
        { label: 'Total Standard Cost', value: 'SAR 173.20', change: 'Per unit', positive: true },
      ],
    },
  },
  {
    icon: HardHat,
    color: '#378ADD',
    tag: 'Shop Floor Control',
    title: 'Visual production routing and machine loading schedules.',
    body: `Schedule production orders across specific work centers. Track Overall Equipment Effectiveness (OEE), plan preventative maintenance intervals, and capture live digital job card updates from mobile tablets on the shop floor.`,
    bullets: [
      'Drag-and-drop scheduling calendars for machine routes',
      'Tablet-optimized job card logs for operators',
      'Machine uptime tracking and predictive maintenance calendars',
      'Work center capacities and employee shift allocations',
    ],
    mockData: {
      rows: [
        { label: 'Work Center: Extrusion Line 1', value: 'Running (88%)', status: 'green' as const },
        { label: 'Operator Log — Khalid A.', value: '140 units logged', status: 'green' as const },
        { label: 'Down-time event — Extruder 1', value: 'Resolved (12m)', status: 'green' as const },
        { label: 'Active labor assignments', value: '3 operators', status: 'blue' as const },
      ],
    },
  },
  {
    icon: BarChart,
    color: '#D85A30',
    tag: 'Quality & Traceability',
    title: 'Track batches from raw vendor to finished shipment.',
    body: `Guarantee compliance and ISO standards. Capture test parameters at production checkpoints, print batch barcodes during final packing, and trace finished goods back to the specific batch of raw materials used.`,
    bullets: [
      'Production routing-stage quality audits and measurements',
      'Automated batch and serial number printing at packaging',
      'Recall tracking: trace finished customer order to raw supplier batch',
      'ISO compliance documentation vault',
    ],
    mockData: {
      kpis: [
        { label: 'QC Passes Today', value: '1,240 batches' },
        { label: 'Defect Quarantine', value: '1 batch', change: 'Locked', positive: true },
        { label: 'Traceability Index', value: '100% mapped', change: 'Secure', positive: true },
        { label: 'ISO audit rating', value: 'Grade A', change: 'Compliant', positive: true },
      ],
    },
  },
];

const faqs = [
  {
    q: 'Does EMVIVE support sub-assemblies in the BOM?',
    a: 'Yes. You can build multi-level Bill of Materials (BOM) with nested sub-assemblies. The system rolls up material costs, labor, and machine overhead from the lowest sub-component to the final SKU.',
  },
  {
    q: 'Can shop floor operators update status on mobile devices?',
    a: 'Yes. EMVIVE has a tablet-optimized Shop Floor interface. Operators can select their machine, view active work orders, log production quantities, record scrap items, and view quality check guidelines on any tablet.',
  },
  {
    q: 'How does the MRP engine determine order recommendations?',
    a: 'The MRP engine runs in the background. It analyzes sales orders, production schedules, safety stock parameters, and current inventory. It then generates purchase recommendations, accounting for supplier lead times.',
  },
  {
    q: 'Is it possible to track machine maintenance cycles?',
    a: 'Yes. You can define preventive maintenance schedules for each work center by run hours or calendar dates. The scheduler automatically flags scheduled down-times when planning work orders.',
  },
  {
    q: 'Can we trace defective items back to raw materials?',
    a: 'Yes. With full batch and serial number tracking, you can trace a defective finished product shipped to a client back to the work order, the specific machine and operator, and the exact supplier batch of raw ingredients.',
  },
];

interface PageProps {
  params: Promise<{ locale: string }> | { locale: string };
}

export default async function ManufacturingPage({ params }: PageProps) {
  const resolvedParams = typeof params === 'object' && 'then' in params ? await params : params;
  const locale = resolvedParams?.locale || 'en';
  const localePath = (href: string) => `/${locale}${href}`;

  return (
    <>
      {/* Hero */}
      <section
        className="relative page-hero overflow-x-hidden"
        style={{ background: 'linear-gradient(135deg, #0D2B52 0%, #1e1e2d 50%, #201a0d 100%)' }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 60% 50% at 70% 50%, rgba(239,159,39,0.12) 0%, transparent 70%)' }}
        />
        <div className="container relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <ScrollReveal direction="left">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest mb-5 px-3 py-1.5 rounded-full" style={{ background: 'rgba(239,159,39,0.2)', color: '#EF9F27', border: '1px solid rgba(239,159,39,0.3)' }}>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#EF9F27] animate-pulse" />
                  MRP & Manufacturing Suite
                </span>
                <h1 className="text-white mt-2 mb-6">
                  Predictive planning, shop floor control, and ERP.
                </h1>
                <p className="text-[#C8CDD6] text-xl leading-relaxed mb-8">
                  Streamline Material Requirements Planning (MRP), calculate multi-level standard BOM costs dynamically, schedule machines visually, and automate batch-to-source quality checks.
                </p>
                <div className="flex flex-wrap gap-4 mb-10">
                  <Link href={localePath('/demo')} className="btn btn-amber btn-lg">Book a Demo <ArrowRight size={18} /></Link>
                  <Link href={localePath('/pricing')} className="btn btn-ghost btn-lg">View Pricing</Link>
                </div>
                <div className="flex flex-wrap gap-4">
                  {[{ icon: Shield, text: 'Batch-to-source trace' }, { icon: Zap, text: 'OEE & machine scheduler' }, { icon: Settings, text: 'Demand-driven MRP runs' }].map(({ icon: I, text }) => (
                    <div key={text} className="flex items-center gap-2 text-sm text-[#C8CDD6]">
                      <I size={14} className="text-[#EF9F27]" />{text}
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>
            <ScrollReveal direction="right" delay={200}>
              <DashboardMock title="EMVIVE MRP — Shop Floor Schedule" accentColor="#EF9F27" kpis={kpis} rows={rows} />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {metrics.map((m, i) => (
              <ScrollReveal key={m.label} delay={i * 80}>
                <div className="text-center">
                  <div className="text-4xl lg:text-5xl font-bold mb-2" style={{ fontFamily: "'Syne', sans-serif", color: '#EF9F27' }}>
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

      {/* Pain vs Solution Matrix */}
      <section className="section-py bg-white">
        <div className="container">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="eyebrow">Manufacturing Transformation</span>
              <h2 className="mt-4 text-[#0D2B52] max-w-2xl mx-auto">Re-engineer factory operations.</h2>
              <p className="mt-4 text-[#888780] max-w-xl mx-auto">How EMVIVE resolves standard raw material costing, scheduling bottlenecks, and quality issues on the shop floor.</p>
            </div>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 gap-8">
            {painPoints.map((item, index) => (
              <ScrollReveal key={item.pain} delay={index * 100}>
                <div className="border border-gray-100 rounded-2xl p-8 hover:shadow-md transition-all h-full flex flex-col justify-between" style={{ borderLeft: '4px solid #EF9F27' }}>
                  <div>
                    <div className="text-red-500 font-bold text-xs uppercase tracking-wider mb-2">Before EMVIVE (The Pain)</div>
                    <h3 className="text-[#0D2B52] font-bold text-lg mb-2">{item.pain}</h3>
                    <p className="text-sm text-[#888780] mb-6 leading-relaxed">{item.desc}</p>
                  </div>
                  <div className="border-t border-gray-100 pt-6">
                    <div className="text-[#EF9F27] font-bold text-xs uppercase tracking-wider mb-2">With EMVIVE (The Solution)</div>
                    <h4 className="text-[#0D2B52] font-semibold text-md mb-1">{item.solution}</h4>
                    <p className="text-sm text-[#374151] leading-relaxed">{item.outcome}</p>
                  </div>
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
              <span className="eyebrow">Suite Capabilities</span>
              <h2 className="mt-4 text-[#0D2B52] max-w-2xl mx-auto">A unified ERP for factory operations.</h2>
              <p className="mt-4 text-[#888780] max-w-xl mx-auto">Manage raw materials, execute schedule flows, check standard costs, and track batch outputs.</p>
            </div>
          </ScrollReveal>
          <div className="flex flex-col gap-28">
            {features.map((f, i) => {
              const Icon = f.icon;
              const isEven = i % 2 === 0;
              return (
                <div key={f.tag} className="grid lg:grid-cols-2 gap-14 items-center">
                  <ScrollReveal
                    direction={isEven ? 'left' : 'right'}
                    className={isEven ? 'lg:order-1' : 'lg:order-2'}
                  >
                    <div>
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
                      title={`EMVIVE MRP — ${f.tag}`}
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
              EMVIVE MRP transformed our manufacturing plant. We now have dynamic costing of finished goods based on live steel and energy prices. Our waste dropped by 30% and machine idle times are fully resolved.
            </p>
            <div className="flex items-center justify-center gap-3">
              <div className="w-12 h-12 rounded-full bg-[#EF9F27]/30 flex items-center justify-center text-white font-bold">YG</div>
              <div className="text-start">
                <div className="text-white font-semibold">Yousef Al-Ghamdi</div>
                <div className="text-[#888780] text-sm">Plant Manager, National Steel & Pipe Factory</div>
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
              <span className="eyebrow">FAQ</span>
              <h2 className="mt-4 text-[#0D2B52]">Common questions about Manufacturing Solutions</h2>
            </div>
          </ScrollReveal>
          <FAQAccordion items={faqs} />
        </div>
      </section>

      <CTABanner />
    </>
  );
}
