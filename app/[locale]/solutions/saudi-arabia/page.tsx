import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { CTABanner } from '@/components/sections/CTABanner';
import { FAQAccordion } from '@/components/sections/FAQAccordion';

export const metadata: Metadata = {
  title: 'Cloud ERP for Saudi Arabia — ZATCA Compliant | EMVIVE',
  description: 'EMVIVE ERP is built for Saudi businesses. ZATCA Phase 2 certified, Arabic-first, WPS payroll, VAT compliant. Trusted by 70+ companies in the Kingdom.',
};

const faqs = [
  { q: 'Is EMVIVE certified for ZATCA Phase 2?', a: 'Yes. EMVIVE is fully certified for ZATCA Phase 2 e-invoicing including cryptographic stamping, QR codes, and direct API integration with the ZATCA portal. All invoices are automatically submitted.' },
  { q: 'Does EMVIVE support Saudi Labor Law?', a: 'Yes. HR & Payroll in EMVIVE is built around Saudi Labor Law — including end-of-service gratuity (EOSB), annual leave entitlements, probation rules, and GOSI contribution calculations.' },
  { q: 'Is the interface available in Arabic?', a: 'Yes — Arabic is the primary UI language in EMVIVE. The interface is RTL-native with Cairo font, not a translation overlay. All invoices, reports, and dashboards are available in Arabic.' },
];

interface PageProps {
  params: Promise<{ locale: string }> | { locale: string };
}

export default async function SaudiArabiaPage({ params }: PageProps) {
  const resolvedParams = typeof params === 'object' && 'then' in params ? await params : params;
  const locale = resolvedParams?.locale || 'en';
  const localePath = (href: string) => `/${locale}${href}`;

  return (
    <>
      {/* Hero */}
      <section
        className="page-hero"
        style={{ background: 'linear-gradient(135deg, #0D2B52 0%, #1a4a25 100%)' }}
      >
        <div className="container">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-5xl">🇸🇦</span>
              <span className="eyebrow">Saudi Arabia</span>
            </div>
            <h1 className="text-white">ERP built for the Kingdom of Saudi Arabia.</h1>
            <p className="mt-6 text-[#C8CDD6] text-lg leading-relaxed">
              ZATCA Phase 2 certified. Arabic-first interface. WPS payroll. VAT compliant. Vision 2030 ready.
              EMVIVE is trusted by 70+ companies across Riyadh, Jeddah, and the Eastern Province.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href={localePath('/demo')} className="btn btn-amber btn-lg">
                Book Saudi Demo <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Compliance features */}
      <section className="section-py bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <span className="eyebrow">KSA Compliance</span>
            <h2 className="mt-4 text-[#0D2B52]">Every Saudi compliance requirement, covered</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: '📋', title: 'ZATCA Phase 2', desc: 'Cryptographic invoice signing, QR codes, and direct ZATCA portal submission. Automatic, not manual.' },
              { icon: '🏦', title: 'WPS Payroll', desc: 'Generate WPS-compliant SIF files and submit payroll to Saudi banks with one click.' },
              { icon: '💰', title: 'VAT 15%', desc: 'Automatic VAT calculation, tax invoices, VAT return filing, and ZATCA reconciliation.' },
              { icon: '👥', title: 'Saudi Labor Law', desc: 'EOSB, GOSI, probation periods, Saudization quotas, and iqama tracking built in.' },
              { icon: '🌐', title: 'Arabic-First UI', desc: 'Native RTL Arabic interface with Cairo font. All reports, invoices, and dashboards in Arabic.' },
              { icon: '🏢', title: 'Vision 2030 Ready', desc: 'Support for multiple company types including joint ventures, holding companies, and government contracting.' },
            ].map((f) => (
              <div key={f.title} className="card flex gap-4 items-start">
                <div className="text-2xl">{f.icon}</div>
                <div>
                  <h3 className="font-semibold text-[#0D2B52] text-sm mb-1">{f.title}</h3>
                  <p className="text-xs text-[#888780] leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-py bg-[#F5F7FA]">
        <div className="container max-w-2xl">
          <h2 className="text-center text-[#0D2B52] mb-10">Saudi Arabia FAQ</h2>
          <FAQAccordion items={faqs} />
        </div>
      </section>

      <CTABanner />
    </>
  );
}
