import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { CTABanner } from '@/components/sections/CTABanner';
import { FAQAccordion } from '@/components/sections/FAQAccordion';

export const metadata: Metadata = {
  title: 'Cloud ERP for UAE & Dubai — WPS & VAT Compliant | EMVIVE',
  description: 'EMVIVE ERP for UAE businesses. UAE VAT 5%, WPS-compliant payroll, AED multi-currency, Free Zone support. Trusted by companies in Dubai, Abu Dhabi, and Sharjah.',
};

const faqs = [
  { q: 'Does EMVIVE handle UAE VAT at 5%?', a: 'Yes. EMVIVE calculates UAE VAT at 5%, generates tax invoices, and produces the quarterly VAT return in the format required by the Federal Tax Authority (FTA).' },
  { q: 'Is WPS (Wage Protection System) supported for UAE?', a: 'Yes. EMVIVE generates SIF files for WPS submission, tracks payroll cycles, and flags any employees due for payment. Integrated with all major UAE banks.' },
  { q: 'Does it support Free Zone companies?', a: 'Yes. EMVIVE handles the specific accounting and payroll needs of JAFZA, DMCC, and other UAE Free Zone entities including separate entity management and consolidated reporting.' },
];

interface PageProps {
  params: Promise<{ locale: string }> | { locale: string };
}

export default async function UAEDubaiPage({ params }: PageProps) {
  const resolvedParams = typeof params === 'object' && 'then' in params ? await params : params;
  const locale = resolvedParams?.locale || 'en';
  const localePath = (href: string) => `/${locale}${href}`;

  return (
    <>
      <section
        className="page-hero"
        style={{ background: 'linear-gradient(135deg, #0D2B52 0%, #1a3a6e 100%)' }}
      >
        <div className="container">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-5xl">🇦🇪</span>
              <span className="eyebrow">UAE / Dubai</span>
            </div>
            <h1 className="text-white">ERP built for the UAE and Dubai market.</h1>
            <p className="mt-6 text-[#C8CDD6] text-lg leading-relaxed">
              UAE VAT at 5%, WPS-compliant payroll, AED multi-currency, and Free Zone support.
              EMVIVE powers operations for companies across Dubai, Abu Dhabi, and Sharjah.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href={localePath('/demo')} className="btn btn-amber btn-lg">
                Book UAE Demo <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-py bg-white">
        <div className="container">
          <h2 className="text-center text-[#0D2B52] mb-12">UAE compliance, fully automated</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: '💰', title: 'UAE VAT 5%', desc: 'FTA-compliant VAT calculation, tax invoice generation, and quarterly return preparation.' },
              { icon: '🏦', title: 'WPS Integration', desc: 'SIF file generation for all major UAE banks. Track payroll deadlines and avoid FTA penalties.' },
              { icon: '🏙️', title: 'Free Zone Support', desc: 'JAFZA, DMCC, ADGM — all Free Zone entities with separate accounting and consolidated reports.' },
              { icon: '💱', title: 'AED + Multi-Currency', desc: 'Transact in AED, USD, SAR, EUR with live exchange rates and multi-currency reconciliation.' },
              { icon: '🌐', title: 'Arabic + English', desc: 'Bilingual interface and documents. Arabic for internal teams, English for international customers.' },
              { icon: '📊', title: 'End-of-Service Gratuity', desc: 'EOSB calculation for all employee types — limited and unlimited contracts — under UAE Labour Law.' },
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

      <section className="section-py bg-[#F5F7FA]">
        <div className="container max-w-2xl">
          <h2 className="text-center text-[#0D2B52] mb-10">UAE FAQ</h2>
          <FAQAccordion items={faqs} />
        </div>
      </section>

      <CTABanner />
    </>
  );
}
