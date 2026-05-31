import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle, Shield, Zap, TrendingUp, Building2, BarChart3, RefreshCcw, Landmark, Truck } from 'lucide-react';
import { CTABanner } from '@/components/sections/CTABanner';
import { FAQAccordion } from '@/components/sections/FAQAccordion';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { DashboardMock } from '@/components/ui/DashboardMock';

export const metadata: Metadata = {
  title: 'ERP for Trading & Distribution Companies in Saudi & UAE | EMVIVE',
  description: 'Manage multi-warehouse inventory, automate 3-way PO matching, handle bulk ZATCA Phase 2 e-invoicing, and track real-time profitability across KSA and UAE.',
};

const kpis = [
  { label: 'Active Warehouses', value: '5 branches', change: 'Riyadh, Jeddah, Dubai...', positive: true },
  { label: 'Total SKU Count', value: '14,820 SKUs', change: 'Live inventory sync', positive: true },
  { label: 'Transfer Orders MTD', value: '184 transfers', change: 'Zero errors', positive: true },
  { label: 'Total Stock Value', value: 'SAR 18.4M', change: 'Updated real-time', positive: true },
];

const rows = [
  { label: 'Transfer: Riyadh HQ → Dammam (SKU-2481)', value: 'Transferred ✓', status: 'green' as const },
  { label: 'Low Stock Alert — SKU-4821 (12 left)', value: 'Auto PO Sent', status: 'blue' as const },
  { label: 'ZATCA Invoice Batch #249 — 280 items', value: 'Cleared ✓', status: 'green' as const },
  { label: 'Supplier A Invoice — 3-way check', value: 'Matched ✓', status: 'green' as const },
];

const metrics = [
  { to: 40, suffix: '%', label: 'Reduction in holding costs', sub: 'Automated reorder triggers' },
  { to: 99, suffix: '.8%', label: 'ZATCA clearance rate', sub: 'Phase 2 bulk e-invoicing' },
  { to: 15, suffix: ' min', label: 'Order-to-ship cycle', sub: 'Down from 3 hours' },
  { to: 35, suffix: '%', label: 'Cash flow improvement', sub: 'Faster billing and collections' },
];

const painPoints = [
  {
    pain: 'Blind Stock Levels',
    desc: 'Warehouse managers manual-count inventory. Head office makes sales calls based on outdated morning reports.',
    solution: 'Real-Time Multi-Warehouse Sync',
    outcome: 'Every sale, transfer, and receipt updates inventory levels across all branches and locations instantly.',
  },
  {
    pain: 'Billing Leakage',
    desc: 'Suppliers invoice for goods that were damaged or never received, leading to payment discrepancies.',
    solution: 'Automated 3-Way matching',
    outcome: 'EMVIVE automatically verifies Purchase Orders against Goods Received Notes and Supplier Invoices before payment.',
  },
  {
    pain: 'ZATCA Fine Risks',
    desc: 'Bulk sales teams delay sending invoices to ZATCA due to complex manual generation and portal errors.',
    solution: 'Direct API Bulk Invoicing',
    outcome: 'Thousands of invoices sign and clear through the FATOORA portal automatically in under 2 seconds per batch.',
  },
  {
    pain: 'FX Volatility',
    desc: 'Overseas purchases in USD or EUR cause accounting issues due to delayed manual exchange rate bookings.',
    solution: 'Multi-Currency Ledger',
    outcome: 'Automatic daily exchange rate updates and automatic realized/unrealized FX gain/loss journal entries.',
  },
];

const features = [
  {
    icon: Truck,
    color: '#0F6E56',
    tag: 'Inventory Sync',
    title: '5 warehouses. 1 live dashboard.',
    body: `Stop wondering what is sitting on your shelves. EMVIVE syncs inventory levels across Riyadh, Jeddah, Dammam, Dubai, and Abu Dhabi. Track barcode scans, manage stock transfers, and configure automated alerts when stock drops near safety margins.`,
    bullets: [
      'Multi-warehouse, multi-location stock tracking',
      'Barcode and QR scanner integration for staff mobile devices',
      'Inter-branch transfer order approvals and workflow routing',
      'FIFO/LIFO/Average cost valuation updated automatically',
    ],
    mockData: {
      rows: [
        { label: 'Steel Tubes (Warehouse A)', value: '1,240 units', status: 'green' as const },
        { label: 'Aluminum Plates (Warehouse B)', value: '42 units ⚠', status: 'amber' as const },
        { label: 'Transfer Request — A to B', value: 'Pending L1', status: 'blue' as const },
        { label: 'Valuation (Average Cost)', value: 'SAR 4.2M', status: 'green' as const },
      ],
    },
  },
  {
    icon: RefreshCcw,
    color: '#EF9F27',
    tag: 'Purchasing Logic',
    title: '3-way PO matching that catches billing errors.',
    body: `Ensure you only pay for what was actually delivered. EMVIVE automatically cross-references your supplier's bill against the initial Purchase Order and the warehouse Goods Receipt Note (GRN). Any discrepancy in price or quantity blocks the ledger entry.`,
    bullets: [
      'Automated invoice-to-GRN-to-PO checks',
      'Supplier portal for RFQ submissions and document updates',
      'Purchase authorization workflow based on monetary limits',
      'Vendor performance metrics: lead time, pricing history',
    ],
    mockData: {
      kpis: [
        { label: 'Matched Invoices', value: '184 cleared' },
        { label: 'Quantity Discrepancies', value: '2 flagged' },
        { label: 'Price Discrepancies', value: '0 this week' },
        { label: 'Avg Matching Time', value: '< 1 min' },
      ],
    },
  },
  {
    icon: Building2,
    color: '#378ADD',
    tag: 'GCC Compliance',
    title: 'Certified ZATCA Phase 2 bulk e-invoicing.',
    body: `Run wholesale trading operations smoothly. EMVIVE handles direct API clearance for B2B tax invoices (XML generation, cryptographic stamping, and FATOORA portal submission) and reports simplified invoices with QR codes for retail branches.`,
    bullets: [
      '100% certified direct integration with KSA ZATCA',
      'UAE Corporate Tax and VAT filings auto-generated',
      'Bulk invoice clearance queue with automatic retries',
      'Bilingual Arabic-first invoices with QR codes',
    ],
    mockData: {
      rows: [
        { label: 'Bulk Invoice Batch #842', value: '280 Invoices', status: 'blue' as const },
        { label: 'ZATCA Clearance Gateway', value: 'Connected ✓', status: 'green' as const },
        { label: 'Crypto Signature Stamp', value: 'Verified ✓', status: 'green' as const },
        { label: 'FATOORA Archival Sync', value: '100%', status: 'green' as const },
      ],
    },
  },
  {
    icon: Landmark,
    color: '#D85A30',
    tag: 'Finance & FX',
    title: 'Consolidated cash status across bank feeds.',
    body: `For trading companies importing overseas, currency fluctuations impact margin. EMVIVE reconciles bank feeds from Saudi and UAE accounts, updates exchange rates daily, and posts localized ledger entries automatically.`,
    bullets: [
      'Multi-currency ledger supporting SAR, AED, USD, EUR, and INR',
      'Auto-calculation of realized and unrealized FX gain/loss',
      'Direct bank feeds from Al Rajhi, SNB, Riyad Bank, and others',
      'Consolidated group financials in a single corporate currency',
    ],
    mockData: {
      kpis: [
        { label: 'Riyadh Bank (SAR)', value: 'SAR 4.82M' },
        { label: 'Emirates NBD (AED)', value: 'AED 2.40M' },
        { label: 'FX Unrealized Gain/Loss', value: '+SAR 14,200', change: 'Profit', positive: true },
        { label: 'Reconciliation rate', value: '100% matched', change: 'All feeds active', positive: true },
      ],
    },
  },
];

const faqs = [
  {
    q: 'How does multi-warehouse inventory updates work?',
    a: 'Every sales invoice, stock transfer request, or receipt immediately updates inventory totals across all branches. Store managers, delivery drivers, and finance staff see the exact same numbers, preventing stock outs and double-allocation.',
  },
  {
    q: 'Can EMVIVE handle bulk import shipping costs?',
    a: 'Yes. EMVIVE supports landed cost calculations. You can allocate ocean freight, customs clearance, port duties, and domestic transport costs directly to item costs, giving you the true cost of goods sold (COGS) and accurate margins.',
  },
  {
    q: 'Does it support wholesale client pricing lists?',
    a: 'Yes. You can manage multiple custom pricing sheets for different distributors, wholesalers, or retail clients. Pricing sheets can include volume-based discounts and custom payment terms (e.g. Net 30, Net 60).',
  },
  {
    q: 'Is the system compliant with both Saudi VAT and UAE Corporate Tax?',
    a: 'Yes. EMVIVE natively generates VAT return files in the formats required by ZATCA (Saudi Arabia) and FTA (UAE). It is also structured to support corporate tax compliance reporting rules in both jurisdictions.',
  },
  {
    q: 'Can we connect barcode scanner hardware?',
    a: 'Yes. EMVIVE mobile apps run on standard smartphone cameras or dedicated hand-held enterprise barcode scanner devices, allowing staff to scan items during packing, transferring, and counts.',
  },
];

interface PageProps {
  params: Promise<{ locale: string }> | { locale: string };
}

export default async function TradingDistributionPage({ params }: PageProps) {
  const resolvedParams = typeof params === 'object' && 'then' in params ? await params : params;
  const locale = resolvedParams?.locale || 'en';
  const localePath = (href: string) => `/${locale}${href}`;

  return (
    <>
      {/* Hero */}
      <section
        className="relative page-hero overflow-x-hidden"
        style={{ background: 'linear-gradient(135deg, #0D2B52 0%, #102d1f 50%, #1a202d 100%)' }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 60% 50% at 70% 50%, rgba(15,110,86,0.18) 0%, transparent 70%)' }}
        />
        <div className="container relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <ScrollReveal direction="left">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest mb-5 px-3 py-1.5 rounded-full" style={{ background: 'rgba(15,110,86,0.2)', color: '#1D9E75', border: '1px solid rgba(15,110,86,0.3)' }}>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1D9E75] animate-pulse" />
                  Trading & Logistics Solution
                </span>
                <h1 className="text-white mt-2 mb-6">
                  One ERP for your entire trading operation.
                </h1>
                <p className="text-[#C8CDD6] text-xl leading-relaxed mb-8">
                  Natively integrate five warehouses, automate three-way invoice matching, execute bulk ZATCA Phase 2 tax invoicing, and track import margins. Built specifically for distribution groups in KSA and UAE.
                </p>
                <div className="flex flex-wrap gap-4 mb-10">
                  <Link href={localePath('/demo')} className="btn btn-amber btn-lg">Book a Demo <ArrowRight size={18} /></Link>
                  <Link href={localePath('/pricing')} className="btn btn-ghost btn-lg">View Pricing</Link>
                </div>
                <div className="flex flex-wrap gap-4">
                  {[{ icon: Shield, text: 'ZATCA Phase 2 Direct API' }, { icon: Zap, text: 'Multi-warehouse stock sync' }, { icon: Truck, text: 'Landed cost allocation' }].map(({ icon: I, text }) => (
                    <div key={text} className="flex items-center gap-2 text-sm text-[#C8CDD6]">
                      <I size={14} className="text-[#1D9E75]" />{text}
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>
            <ScrollReveal direction="right" delay={200}>
              <DashboardMock title="EMVIVE Trading — Inventory Management" accentColor="#0F6E56" kpis={kpis} rows={rows} />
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
                  <div className="text-4xl lg:text-5xl font-bold mb-2" style={{ fontFamily: "'Syne', sans-serif", color: '#0F6E56' }}>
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
              <span className="eyebrow">The Operational Shift</span>
              <h2 className="mt-4 text-[#0D2B52] max-w-2xl mx-auto">Rebuild your trading efficiency.</h2>
              <p className="mt-4 text-[#888780] max-w-xl mx-auto">See how EMVIVE transforms legacy distribution bottlenecks into automated outcomes.</p>
            </div>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 gap-8">
            {painPoints.map((item, index) => (
              <ScrollReveal key={item.pain} delay={index * 100}>
                <div className="border border-gray-100 rounded-2xl p-8 hover:shadow-md transition-all h-full flex flex-col justify-between" style={{ borderLeft: '4px solid #0F6E56' }}>
                  <div>
                    <div className="text-red-500 font-bold text-xs uppercase tracking-wider mb-2">Before EMVIVE (The Pain)</div>
                    <h3 className="text-[#0D2B52] font-bold text-lg mb-2">{item.pain}</h3>
                    <p className="text-sm text-[#888780] mb-6 leading-relaxed">{item.desc}</p>
                  </div>
                  <div className="border-t border-gray-100 pt-6">
                    <div className="text-[#1D9E75] font-bold text-xs uppercase tracking-wider mb-2">With EMVIVE (The Solution)</div>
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
              <span className="eyebrow">Enterprise Capabilities</span>
              <h2 className="mt-4 text-[#0D2B52] max-w-2xl mx-auto">Built for the trading business model.</h2>
              <p className="mt-4 text-[#888780] max-w-xl mx-auto">Manage procurement, handle logistics, and track compliance rules in a single united platform.</p>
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
                      title={`EMVIVE Trading — ${f.tag}`}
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
            <div className="text-5xl mb-6" style={{ color: '#0F6E56' }}>"</div>
            <p className="text-xl text-white leading-relaxed mb-8">
              Before EMVIVE, we had inventory discrepancies every single week. Now we run 5 warehouses in Saudi and UAE with real-time stock sync and automated reordering. We saved 1.2 million SAR in holding costs in our first year.
            </p>
            <div className="flex items-center justify-center gap-3">
              <div className="w-12 h-12 rounded-full bg-[#0F6E56]/30 flex items-center justify-center text-white font-bold">FM</div>
              <div className="text-start">
                <div className="text-white font-semibold">Fahad Al-Mutairi</div>
                <div className="text-[#888780] text-sm">COO, Al Arabia Logistics Co.</div>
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
              <h2 className="mt-4 text-[#0D2B52]">Common questions about Trading ERP</h2>
            </div>
          </ScrollReveal>
          <FAQAccordion items={faqs} />
        </div>
      </section>

      <CTABanner />
    </>
  );
}
