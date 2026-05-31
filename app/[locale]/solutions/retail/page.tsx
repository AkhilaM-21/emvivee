import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle, Shield, Zap, ShoppingBag, Store, Users, RefreshCw } from 'lucide-react';
import { CTABanner } from '@/components/sections/CTABanner';
import { FAQAccordion } from '@/components/sections/FAQAccordion';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { DashboardMock } from '@/components/ui/DashboardMock';

export const metadata: Metadata = {
  title: 'Omnichannel Retail & POS ERP Saudi & UAE | EMVIVE',
  description: 'Unify offline POS stores, e-commerce channels, centralized inventory, automated branch replenishments, and loyalty programs under one cloud ERP.',
};

const kpis = [
  { label: 'POS Terminals', value: '42 active', change: 'Across 12 branches', positive: true },
  { label: 'Live Sales Today', value: 'SAR 284,200', change: '+14% vs last Saturday', positive: true },
  { label: 'Loyalty Members', value: '24,800 active', change: '+320 today', positive: true },
  { label: 'Central Stock Sync', value: '99.8% accurate', change: 'Online & offline synced', positive: true },
];

const rows = [
  { label: 'POS Terminal 3 — Jeddah Branch', value: 'Active Online', status: 'green' as const },
  { label: 'E-commerce Sync — Order #8824', value: 'Processed ✓', status: 'green' as const },
  { label: 'Auto Transfer — Riyadh → Dammam', value: 'Shipped', status: 'blue' as const },
  { label: 'WhatsApp Loyalty reward sent', value: 'Sent ✓', status: 'green' as const },
];

const metrics = [
  { to: 99, suffix: '.9%', label: 'POS checkout uptime', sub: 'Runs offline during internet outages' },
  { to: 28, suffix: '%', label: 'Reduction in overstock', sub: 'Demand-driven branch allocations' },
  { to: 14, suffix: ' min', label: 'Replenishment order cycles', sub: 'Immediate stock allocations' },
  { to: 45, suffix: '%', label: 'Increase in customer repeat rate', sub: 'Driven by personalized WhatsApp loyalty' },
];

const painPoints = [
  {
    pain: 'Disconnected Sales Channels',
    desc: 'Physical branches run isolated POS systems. Online orders are processed separately, leading to manual accounting reconciliations.',
    solution: 'Unified Omnichannel Ledger',
    outcome: 'Every sale — whether offline POS or online Shopify checkout — streams straight to the central ERP ledger and updates VAT and inventory.',
  },
  {
    pain: 'Ghost Stock & Overselling',
    desc: 'Customers purchase products online that are actually out of stock, causing order cancellations and customer frustration.',
    solution: 'Single Central Inventory Engine',
    outcome: 'Online store and branch registers share a single inventory ledger. Stock allocations block overselling instantly.',
  },
  {
    pain: 'Slow Branch Replenishments',
    desc: 'HQ relies on weekly emails from branch managers to estimate transfer orders, leaving top items out of stock for days.',
    solution: 'Intelligent Auto-Replenishment',
    outcome: 'EMVIVE monitors daily run rates and automatically initiates warehouse-to-branch transfers before stock falls below safety levels.',
  },
  {
    pain: 'Ineffective Discount Promos',
    desc: 'Untargeted print coupons are distributed at cash registers, yielding low redemption rates and high printing costs.',
    solution: 'WhatsApp & SMS Loyalty Engine',
    outcome: 'Personalized reward alerts trigger automatically based on purchase history, directly sending vouchers to customer WhatsApp.',
  },
];

const features = [
  {
    icon: Store,
    color: '#0F6E56',
    tag: 'POS & Branch Sync',
    title: 'Keep checkouts running. Online or offline.',
    body: `Never let network issues stop a sale. The EMVIVE Point of Sale (POS) system handles checkouts offline, updating local cache records. When the connection resumes, transactions sync back to the cloud ledger, adjusting stock levels and billing entries.`,
    bullets: [
      'Offline checkout mode with local client database',
      'Unified payment gateway integration (Mada, Apple Pay, Visa/MC)',
      'Digital receipt delivery via WhatsApp or SMS',
      'Cash drawer and shift reconciliation approvals',
    ],
    mockData: {
      rows: [
        { label: 'Jeddah POS Register 1', value: 'Sync Completed ✓', status: 'green' as const },
        { label: 'Dammam POS Register 2', value: 'Sync Completed ✓', status: 'green' as const },
        { label: 'Riyadh POS Register 3', value: 'Offline (Saving local)', status: 'amber' as const },
        { label: 'Mada Payment Gateway', value: 'Connected', status: 'green' as const },
      ],
    },
  },
  {
    icon: ShoppingBag,
    color: '#EF9F27',
    tag: 'Omnichannel Sync',
    title: 'Bridge the gap between physical retail and e-commerce.',
    body: `Consolidate e-commerce orders (Shopify, Magento, WooCommerce, or Salla) with your physical store sales. EMVIVE acts as your single source of truth for stock availability, product pricing, and order fulfillment.`,
    bullets: [
      'Two-way API integration for Shopify, Salla, and custom platforms',
      'Unified catalog manager: edit details once, publish everywhere',
      'Click-and-collect order routing (Buy Online, Pick Up in Store)',
      'Consolidated shipping and fulfillment partner integrations',
    ],
    mockData: {
      kpis: [
        { label: 'Shopify Orders Today', value: '184 orders' },
        { label: 'Salla Orders Today', value: '42 orders' },
        { label: 'Inventory Sync delay', value: '< 2s' },
        { label: 'Fulfillment queue', value: '0 pending' },
      ],
    },
  },
  {
    icon: RefreshCw,
    color: '#378ADD',
    tag: 'Replenishments',
    title: 'Auto-replenishment that matches store velocity.',
    body: `Ensure your best-selling items are always on shelf. EMVIVE calculates branch sales run rates and triggers automatic transfer requests from central distribution warehouses. Never miss a weekend sales rush due to stocking delays.`,
    bullets: [
      'Min-Max stock level configurations per branch and category',
      'Visual transit tracking for internal warehouse transfers',
      'Automated replenishment triggers based on sales velocity',
      'Stocktake adjustments with tablet-optimized scanner apps',
    ],
    mockData: {
      rows: [
        { label: 'Riyadh Hub → Dammam Store', value: '400 units sent', status: 'blue' as const },
        { label: 'Jeddah Warehouse → Mecca Store', value: '200 units sent', status: 'blue' as const },
        { label: 'Low stock warnings resolved', value: '18 alerts', status: 'green' as const },
        { label: 'Replenishment efficiency', value: '99.2%', status: 'green' as const },
      ],
    },
  },
  {
    icon: Users,
    color: '#D85A30',
    tag: 'Customer Loyalty',
    title: 'Customer loyalty engine direct to WhatsApp.',
    body: `Turn one-time shoppers into repeat clients. EMVIVE tracks client purchases, assigns reward tiers, and auto-sends custom WhatsApp messages containing personalized discount codes on birthdays or after qualifying purchases.`,
    bullets: [
      'WhatsApp Business API integration for transactional rewards',
      'Custom customer segmentation based on recency, frequency, and value (RFM)',
      'Point-redemption module integrated directly at POS terminal checkouts',
      'GDPR & GCC-compliant communication consent managers',
    ],
    mockData: {
      kpis: [
        { label: 'Loyalty Sign-ups MTD', value: '4,820 members' },
        { label: 'Active Promotions', value: '3 campaigns' },
        { label: 'WhatsApp Open Rate', value: '92.4%', change: 'High', positive: true },
        { label: 'Promo Redemptions', value: '18.2%', change: '+4.2%', positive: true },
      ],
    },
  },
];

const faqs = [
  {
    q: 'Does the POS function when the internet is disconnected?',
    a: 'Yes. The EMVIVE POS system is built offline-first. Registers can scan barcodes, calculate VAT, print tickets, and complete cash checkouts without an internet connection. Once the connection is re-established, the database updates automatically.',
  },
  {
    q: 'Can we integrate EMVIVE with our Shopify store?',
    a: 'Yes. EMVIVE includes direct connectors for Shopify and local platforms like Salla. Product titles, descriptions, pricing, and stock levels are synced. Online orders flow directly to the ERP sales ledger.',
  },
  {
    q: 'How does auto-replenishment prevent overstocking?',
    a: 'The system uses replenishment algorithms based on minimum-maximum stock parameters and historical sales velocity. Rather than dumping bulk stock, it recommends transfer values that match your branches\' actual sales patterns.',
  },
  {
    q: 'How is the loyalty program managed?',
    a: 'The loyalty module is built into the core ERP. Customers sign up at checkout with their phone number. Points accrue on every transaction (both offline and online) and can be redeemed directly at the POS register.',
  },
  {
    q: 'Does the POS support mada and Apple Pay?',
    a: 'Yes. EMVIVE POS terminals integrate with local card terminal providers in KSA and UAE to process mada, Apple Pay, Visa, and Mastercard transactions directly, updating register logs without manual typing.',
  },
];

interface PageProps {
  params: Promise<{ locale: string }> | { locale: string };
}

export default async function RetailPage({ params }: PageProps) {
  const resolvedParams = typeof params === 'object' && 'then' in params ? await params : params;
  const locale = resolvedParams?.locale || 'en';
  const localePath = (href: string) => `/${locale}${href}`;

  return (
    <>
      {/* Hero */}
      <section
        className="relative page-hero overflow-x-hidden"
        style={{ background: 'linear-gradient(135deg, #0D2B52 0%, #1e1f2d 50%, #102d20 100%)' }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 60% 50% at 70% 50%, rgba(216,90,48,0.12) 0%, transparent 70%)' }}
        />
        <div className="container relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <ScrollReveal direction="left">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest mb-5 px-3 py-1.5 rounded-full" style={{ background: 'rgba(216,90,48,0.2)', color: '#D85A30', border: '1px solid rgba(216,90,48,0.3)' }}>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D85A30] animate-pulse" />
                  Omnichannel Retail Solution
                </span>
                <h1 className="text-white mt-2 mb-6">
                  Multi-branch retail management, POS sync, and loyalty.
                </h1>
                <p className="text-[#C8CDD6] text-xl leading-relaxed mb-8">
                  Unify your physical stores and e-commerce websites (Shopify, Salla) with a single central stock engine. Automate branch replenishment transfers and send automated WhatsApp loyalty codes.
                </p>
                <div className="flex flex-wrap gap-4 mb-10">
                  <Link href={localePath('/demo')} className="btn btn-amber btn-lg">Book a Demo <ArrowRight size={18} /></Link>
                  <Link href={localePath('/pricing')} className="btn btn-ghost btn-lg">View Pricing</Link>
                </div>
                <div className="flex flex-wrap gap-4">
                  {[{ icon: Shield, text: 'Offline-first POS checkout' }, { icon: Zap, text: 'Real-time e-commerce integrations' }, { icon: ShoppingBag, text: 'Auto branch replenishment' }].map(({ icon: I, text }) => (
                    <div key={text} className="flex items-center gap-2 text-sm text-[#C8CDD6]">
                      <I size={14} className="text-[#D85A30]" />{text}
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>
            <ScrollReveal direction="right" delay={200}>
              <DashboardMock title="EMVIVE Omnichannel — POS Summary" accentColor="#D85A30" kpis={kpis} rows={rows} />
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
                  <div className="text-4xl lg:text-5xl font-bold mb-2" style={{ fontFamily: "'Syne', sans-serif", color: '#D85A30' }}>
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
              <span className="eyebrow">Retail Transformation</span>
              <h2 className="mt-4 text-[#0D2B52] max-w-2xl mx-auto">Re-engineer retail operations.</h2>
              <p className="mt-4 text-[#888780] max-w-xl mx-auto">How EMVIVE solves POS sync lag, inventory discrepancies, and generic promotions.</p>
            </div>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 gap-8">
            {painPoints.map((item, index) => (
              <ScrollReveal key={item.pain} delay={index * 100}>
                <div className="border border-gray-100 rounded-2xl p-8 hover:shadow-md transition-all h-full flex flex-col justify-between" style={{ borderLeft: '4px solid #D85A30' }}>
                  <div>
                    <div className="text-red-500 font-bold text-xs uppercase tracking-wider mb-2">Before EMVIVE (The Pain)</div>
                    <h3 className="text-[#0D2B52] font-bold text-lg mb-2">{item.pain}</h3>
                    <p className="text-sm text-[#888780] mb-6 leading-relaxed">{item.desc}</p>
                  </div>
                  <div className="border-t border-gray-100 pt-6">
                    <div className="text-[#D85A30] font-bold text-xs uppercase tracking-wider mb-2">With EMVIVE (The Solution)</div>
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
              <span className="eyebrow">Capabilities</span>
              <h2 className="mt-4 text-[#0D2B52] max-w-2xl mx-auto">Engineered for modern retail groups.</h2>
              <p className="mt-4 text-[#888780] max-w-xl mx-auto">Manage registers offline, sync online checkouts, control stock flows, and reward repeat customers.</p>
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
                      title={`EMVIVE Retail — ${f.tag}`}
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
              EMVIVE unified our e-commerce site and 12 retail stores in KSA and UAE. POS sales reflect immediately in our accounting, and stock levels are completely accurate. Reordering takes minutes instead of days.
            </p>
            <div className="flex items-center justify-center gap-3">
              <div className="w-12 h-12 rounded-full bg-[#D85A30]/30 flex items-center justify-center text-white font-bold">TM</div>
              <div className="text-start">
                <div className="text-white font-semibold">Tariq Al-Mansoor</div>
                <div className="text-[#888780] text-sm">Retail Director, Landmark Fashion Group</div>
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
              <h2 className="mt-4 text-[#0D2B52]">Common questions about Retail Solutions</h2>
            </div>
          </ScrollReveal>
          <FAQAccordion items={faqs} />
        </div>
      </section>

      <CTABanner />
    </>
  );
}
