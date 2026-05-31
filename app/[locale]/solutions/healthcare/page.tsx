import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle, Shield, Zap, Activity, Heart, Clipboard, PlusSquare, FileText, Database } from 'lucide-react';
import { CTABanner } from '@/components/sections/CTABanner';
import { FAQAccordion } from '@/components/sections/FAQAccordion';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { DashboardMock } from '@/components/ui/DashboardMock';

export const metadata: Metadata = {
  title: 'MOH & DHA Compliant ERP for Healthcare & Clinics | EMVIVE',
  description: 'Unify patient billing, clinical inventory, insurance claim submissions, and MOH compliance. Built for clinics, medical centers, and hospitals in Saudi & UAE.',
};

const kpis = [
  { label: 'Patient Records', value: '12,840 active', change: '+120 this week', positive: true },
  { label: 'Insurance Verifications', value: '100% Verified', change: 'Bupa, Tawuniya, Medgulf', positive: true },
  { label: 'Pharmacy Orders', value: '420 processed', change: 'Auto inventory match', positive: true },
  { label: 'MOH Compliance', value: 'Audit Ready ✓', change: 'KSA & UAE rules', positive: true },
];

const rows = [
  { label: 'Patient Check-in — Amna Al-Subaie', value: 'Checked In', status: 'green' as const },
  { label: 'Insurance claim — Bupa (SAR 1,200)', value: 'Approved ✓', status: 'green' as const },
  { label: 'Batch Reorder alert — Insulin SKU-88', value: 'Auto PO Sent', status: 'blue' as const },
  { label: 'MOH Regulatory report — May 2025', value: 'Submitted ✓', status: 'green' as const },
];

const metrics = [
  { to: 100, suffix: '%', label: 'Compliance with MOH & DHA', sub: 'KSA & UAE regulations built-in' },
  { to: 35, suffix: '%', label: 'Billing claim denials reduced', sub: 'Pre-submission rule validation' },
  { to: 12, suffix: ' min', label: 'Average patient wait time', sub: 'Unified clinical flow' },
  { to: 50, suffix: '%', label: 'Insurance processing time saved', sub: 'Direct insurance API verification' },
];

const painPoints = [
  {
    pain: 'Fragmented Patient Journeys',
    desc: 'Medical reception, doctor consulting, pharmacy, and cashier operate on disconnected software files.',
    solution: 'Unified Health Database',
    outcome: 'Every patient interaction — from check-in to clinical notes, pharmacy prescriptions, and final payment — updates a single record.',
  },
  {
    pain: 'High Claim Rejections',
    desc: 'Cashiers submit insurance claims with wrong codes (ICD-10-AM / CPT), leading to months of rejection loops.',
    solution: 'Smart Insurance Verification',
    outcome: 'EMVIVE verifies codes, eligibility criteria, and co-payment percentages before the invoice is finalized.',
  },
  {
    pain: 'Expired Medicine Losses',
    desc: 'Clinical pharmacy stocks expire on shelves due to lack of batch-number tracking and FIFO system.',
    solution: 'Batch & Expiry Inventory Engine',
    outcome: 'First-Expiry, First-Out (FEFO) stock logic dynamically alerts team members to utilize near-expiry batches first.',
  },
  {
    pain: 'Regulatory Audit Stress',
    desc: 'MOH or DHA audits require manual file hunting for provider licensing, patient consent logs, and narcotics files.',
    solution: 'Compliance Vault',
    outcome: 'Provider credentials, regulatory reports, and narcotics logs are stored in a tamper-proof digital format.',
  },
];

const features = [
  {
    icon: Activity,
    color: '#0F6E56',
    tag: 'Clinical Flows',
    title: 'Streamlined clinical workflow from reception to pharmacy.',
    body: `Unify patient operations. Patient registration automatically pulls Saudi Yakeen or UAE Emirates ID details. Doctors enter clinical findings using fast templates, which automatically feed electronic prescriptions directly to the clinic pharmacy and checkout desk.`,
    bullets: [
      'Emirates ID and Saudi Yakeen national database integration',
      'Electronic Health Records (EHR) with secure ICD-10 medical coding',
      'Unified queue management with digital status screens',
      'Clinic pharmacy prescription auto-dispensation check',
    ],
    mockData: {
      rows: [
        { label: 'Patient Queue — Riyadh Clinic', value: '4 waiting', status: 'blue' as const },
        { label: 'Consultation Room 3 (Active)', value: 'Dr. Fatima', status: 'green' as const },
        { label: 'E-Prescription — EHR-4821', value: 'Dispensed', status: 'green' as const },
        { label: 'Total Consultations Today', value: '142 patients', status: 'green' as const },
      ],
    },
  },
  {
    icon: Heart,
    color: '#378ADD',
    tag: 'Insurance & Billing',
    title: 'Claim pre-scrubbing that guarantees faster payouts.',
    body: `Stop bleeding money to insurance claims. EMVIVE contains pre-integration rule check engines for major insurers (Bupa, Tawuniya, Medgulf, Nujoom, Daman). The billing system scans invoices to confirm required supporting documents are attached before upload.`,
    bullets: [
      'Real-time insurance eligibility checks and co-pay calculation',
      'ICD-10-AM and CPT clinical coding checks to minimize errors',
      'E-claims file batch generation in standard XML formats',
      'Direct integration with Waseel and NPHIES portals in Saudi Arabia',
    ],
    mockData: {
      kpis: [
        { label: 'Total Claims MTD', value: 'SAR 1.2M' },
        { label: 'NPHIES Sync latency', value: '< 1s' },
        { label: 'Rejection Rate MTD', value: '1.2%', change: 'Low', positive: true },
        { label: 'Payout Cycle', value: '14 days', change: 'Optimal', positive: true },
      ],
    },
  },
  {
    icon: Clipboard,
    color: '#EF9F27',
    tag: 'Pharmacy Inventory',
    title: 'Strict control over narcotics and batch expiries.',
    body: `Healthcare inventory requires absolute precision. EMVIVE tracks pharmaceutical inventory down to the batch level. Set alerts for expiry dates, automatically isolate near-expiry materials, and log narcotics dispensation in compliance with ministry rules.`,
    bullets: [
      'FEFO (First-Expiry-First-Out) dispensing rules',
      'Narcotics log tracking with dual-signature approval',
      'Auto-consignment replenishment for medical consumables',
      'MOH pharmacy licensing records validation',
    ],
    mockData: {
      rows: [
        { label: 'Narcotics Cabinet Log #824', value: 'Dual Signed', status: 'green' as const },
        { label: 'Near Expiry Alert — SKU-2481', value: 'Isolated ⚠', status: 'red' as const },
        { label: 'Auto PO — Standard Consumables', value: 'Triggered', status: 'blue' as const },
        { label: 'Pharmacy Valuations', value: 'SAR 2.4M', status: 'green' as const },
      ],
    },
  },
  {
    icon: Shield,
    color: '#D85A30',
    tag: 'Regulatory Vault',
    title: 'MOH & DHA audits resolved without panic.',
    body: `Keep operations secure and compliant. EMVIVE maps your administrative records to regulatory requirements of KSA Ministry of Health and UAE DHA/HAAD. Generate mandated reports on clinic activity, infectious disease notices, and provider ratios in one tap.`,
    bullets: [
      'MOH clinic licensing status monitoring dashboard',
      'Infectious disease reporting templates (KSA HESN format)',
      'Provider license expiration auto-reminders (MOH / DHA)',
      'Tamper-proof system audit logs for medical malpractice reviews',
    ],
    mockData: {
      kpis: [
        { label: 'Malpractice Insurance', value: '100% active' },
        { label: 'Provider Licenses', value: 'All valid' },
        { label: 'HESN Sync Gateway', value: 'Active' },
        { label: 'Audit Compliance', value: 'Grade A' },
      ],
    },
  },
];

const faqs = [
  {
    q: 'Is EMVIVE compliant with Saudi Arabia\'s NPHIES platform?',
    a: 'Yes. EMVIVE ERP is fully integrated with Saudi Arabia\'s National Platform for Health and Insurance Services (NPHIES) via Waseel. Claims, approvals, and eligibility queries route instantly through the national network.',
  },
  {
    q: 'Can we manage doctor shifts and room allocations?',
    a: 'Yes. The clinic calendar module allows scheduling doctor rosters, managing leaves, and assigning clinical consultation rooms. Patient appointments link directly to the assigned doctor\'s schedule.',
  },
  {
    q: 'How does the system track medication batches?',
    a: 'Every medicine batch entered into the pharmacy inventory is tagged with its manufacturer details, barcode, batch number, and expiry date. The dispensing terminal automatically selects the earliest-expiry batch.',
  },
  {
    q: 'Does it support corporate tax and regional health VAT rules?',
    a: 'Yes. VAT calculations for health services (including complex zero-rating rules for Saudi nationals in private healthcare) are fully supported and automatically structured into reports.',
  },
  {
    q: 'Can the clinical notes module be customized for our specialty?',
    a: 'Yes. Doctors can design custom EMR templates for pediatric, dental, orthopedic, aesthetic, or general practice checkups, ensuring patient data fields are structured specifically for their requirements.',
  },
];

interface PageProps {
  params: Promise<{ locale: string }> | { locale: string };
}

export default async function HealthcarePage({ params }: PageProps) {
  const resolvedParams = typeof params === 'object' && 'then' in params ? await params : params;
  const locale = resolvedParams?.locale || 'en';
  const localePath = (href: string) => `/${locale}${href}`;

  return (
    <>
      {/* Hero */}
      <section
        className="relative page-hero overflow-x-hidden"
        style={{ background: 'linear-gradient(135deg, #0D2B52 0%, #152030 50%, #0d2c38 100%)' }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 60% 50% at 70% 50%, rgba(55,221,138,0.12) 0%, transparent 70%)' }}
        />
        <div className="container relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <ScrollReveal direction="left">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest mb-5 px-3 py-1.5 rounded-full" style={{ background: 'rgba(55,221,138,0.2)', color: '#1D9E75', border: '1px solid rgba(55,221,138,0.3)' }}>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1D9E75] animate-pulse" />
                  MOH & DHA Certified Healthcare ERP
                </span>
                <h1 className="text-white mt-2 mb-6">
                  Fully integrated clinic operations and billing.
                </h1>
                <p className="text-[#C8CDD6] text-xl leading-relaxed mb-8">
                  Unify patient queues, electronic health records, insurance pre-clearance (NPHIES/Waseel), clinical pharmacy stocks, and financial ledger compliance under one audit-ready medical ERP.
                </p>
                <div className="flex flex-wrap gap-4 mb-10">
                  <Link href={localePath('/demo')} className="btn btn-amber btn-lg">Book a Demo <ArrowRight size={18} /></Link>
                  <Link href={localePath('/pricing')} className="btn btn-ghost btn-lg">View Pricing</Link>
                </div>
                <div className="flex flex-wrap gap-4">
                  {[{ icon: Shield, text: 'NPHIES / Waseel integrated' }, { icon: Zap, text: 'Clinical pharmacy FEFO logic' }, { icon: Heart, text: 'MOH & DHA audit ready' }].map(({ icon: I, text }) => (
                    <div key={text} className="flex items-center gap-2 text-sm text-[#C8CDD6]">
                      <I size={14} className="text-[#1D9E75]" />{text}
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>
            <ScrollReveal direction="right" delay={200}>
              <DashboardMock title="EMVIVE Clinic — Patient Records Overview" accentColor="#0F6E56" kpis={kpis} rows={rows} />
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
              <span className="eyebrow">Medical Operational Shifts</span>
              <h2 className="mt-4 text-[#0D2B52] max-w-2xl mx-auto">Optimize your clinical workflows.</h2>
              <p className="mt-4 text-[#888780] max-w-xl mx-auto">See how private clinics and healthcare groups resolve operational errors with EMVIVE.</p>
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
              <span className="eyebrow">Clinic Operations</span>
              <h2 className="mt-4 text-[#0D2B52] max-w-2xl mx-auto">Engineered for private healthcare operators.</h2>
              <p className="mt-4 text-[#888780] max-w-xl mx-auto">Manage clinical entries, optimize billing cycles, control pharmacy assets, and sync compliance rules.</p>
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
                      title={`EMVIVE Clinical — ${f.tag}`}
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
              Implementing EMVIVE Healthcare resolved our billing and inventory mismatches. Insurance claims are verified instantly, and our clinic compliance metrics are always audit-ready. MOH audits are no longer stressful.
            </p>
            <div className="flex items-center justify-center gap-3">
              <div className="w-12 h-12 rounded-full bg-[#0F6E56]/30 flex items-center justify-center text-white font-bold">HQ</div>
              <div className="text-start">
                <div className="text-white font-semibold">Dr. Huda Al-Qahtani</div>
                <div className="text-[#888780] text-sm">Clinical Director, Al Safa Medical Group</div>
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
              <h2 className="mt-4 text-[#0D2B52]">Common questions about Healthcare Solutions</h2>
            </div>
          </ScrollReveal>
          <FAQAccordion items={faqs} />
        </div>
      </section>

      <CTABanner />
    </>
  );
}
