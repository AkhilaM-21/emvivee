import type { Metadata } from 'next';
import Link from 'next/link';
import { Check, X, ArrowRight } from 'lucide-react';
import { CTABanner } from '@/components/sections/CTABanner';
import { FAQAccordion } from '@/components/sections/FAQAccordion';

export const metadata: Metadata = {
  title: 'EMVIVE vs Zoho Books — Which is Better for Saudi Arabia? (2025)',
  description: 'Detailed comparison of EMVIVE and Zoho Books for Saudi and UAE businesses. ZATCA compliance, Arabic support, WPS payroll, implementation time, and pricing compared.',
};

const rows = [
  { feature: 'ZATCA Phase 2 e-invoicing', emvive: true, zoho: 'partial', note: 'Zoho requires third-party connector' },
  { feature: 'Native Arabic (RTL) UI', emvive: true, zoho: 'partial', note: 'Zoho has partial Arabic; not RTL-native' },
  { feature: 'WPS Payroll (Saudi & UAE)', emvive: true, zoho: false, note: 'Zoho Payroll is not available in KSA/UAE' },
  { feature: 'GOSI automation', emvive: true, zoho: false, note: '' },
  { feature: 'Multi-entity management', emvive: true, zoho: 'partial', note: 'Zoho requires separate subscriptions per org' },
  { feature: 'End-of-service gratuity (EOSB)', emvive: true, zoho: false, note: '' },
  { feature: 'Workflow automation (no-code)', emvive: true, zoho: false, note: 'Zoho has Zoho Flow — separate paid product' },
  { feature: 'Average setup time', emvive: '2–4 weeks', zoho: '6–12 weeks', note: '' },
  { feature: 'Local support (Arabic)', emvive: true, zoho: false, note: 'Zoho support is global, English-primary' },
  { feature: 'Pricing (starts at)', emvive: 'SAR 299/mo', zoho: '~SAR 120/mo*', note: '*Zoho Books only; add-ons extra' },
];

const faqs = [
  { q: 'Is Zoho Books ZATCA Phase 2 certified?', a: 'Zoho Books supports ZATCA e-invoicing through a third-party connector (Zoho + ZATCA partner integration). It is not natively certified as a FATOORA-ready system. EMVIVE is directly ZATCA Phase 2 certified with built-in API integration to the ZATCA portal.' },
  { q: 'Does Zoho have Arabic interface support?', a: 'Zoho has a partial Arabic interface on some products, but it was not built Arabic-first. The UI layout is not RTL-native across all modules. EMVIVE was built RTL-first from day one, with Cairo font and Arabic as the primary language.' },
  { q: 'Can Zoho handle Saudi payroll?', a: 'Zoho Payroll is not yet available in Saudi Arabia or UAE as a standalone product. EMVIVE includes full WPS-compliant payroll with GOSI, EOSB, and Saudization tracking built in.' },
  { q: 'Is EMVIVE more expensive than Zoho?', a: 'EMVIVE starts at SAR 299/month versus Zoho Books starting at around SAR 120/month. However, Zoho Books is accounting-only. To match EMVIVE\'s feature set (HR, payroll, workflow, inventory, reporting), you would need Zoho One at ~SAR 600–800/user/month, making EMVIVE significantly more cost-effective for most Saudi businesses.' },
];

function ComparisonRow({ feature, emvive, zoho, note }: {
  feature: string;
  emvive: boolean | string;
  zoho: boolean | string | 'partial';
  note?: string;
}) {
  const renderCell = (val: boolean | string) => {
    if (val === true) return <Check size={18} className="text-[#0F6E56] mx-auto" />;
    if (val === false) return <X size={18} className="text-red-400 mx-auto" />;
    if (val === 'partial') return <span className="text-[#EF9F27] text-xs font-medium">Partial</span>;
    return <span className="text-[#374151] text-sm font-medium">{val}</span>;
  };

  return (
    <tr className="border-b border-gray-50 hover:bg-[#F5F7FA] transition-colors">
      <td className="p-4 text-sm text-[#374151]">
        {feature}
        {note && <div className="text-xs text-[#888780] mt-0.5">{note}</div>}
      </td>
      <td className="p-4 text-center bg-[#0F6E56]/5">{renderCell(emvive)}</td>
      <td className="p-4 text-center">{renderCell(zoho)}</td>
    </tr>
  );
}

export default function EMVIVEvsZohoPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="page-hero"
        style={{ background: 'linear-gradient(135deg, #0D2B52 0%, #0a3d6b 100%)' }}
      >
        <div className="container text-center max-w-3xl">
          <span className="eyebrow">Comparison</span>
          <h1 className="mt-4 text-white">EMVIVE vs Zoho — Which is right for Saudi Arabia?</h1>
          <p className="mt-6 text-[#C8CDD6] text-lg">
            A detailed feature-by-feature comparison for Saudi Arabia and UAE businesses evaluating ERP software in 2025.
          </p>
          <div className="mt-8 flex flex-wrap gap-4 justify-center">
            <Link href="/demo" className="btn btn-amber btn-lg">
              Try EMVIVE Free <ArrowRight size={18} />
            </Link>
            <Link href="/pricing" className="btn btn-ghost btn-lg">
              View Pricing
            </Link>
          </div>
        </div>
      </section>

      {/* Summary verdict */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="container max-w-4xl">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="card border-[#0F6E56]/30 border-2">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">🏆</span>
                <h3 className="font-bold text-[#0D2B52]">Choose EMVIVE if…</h3>
              </div>
              <ul className="flex flex-col gap-2 text-sm text-[#374151]">
                {['You need ZATCA Phase 2 (built-in, no connectors)', 'Your team works in Arabic', 'You need Saudi/UAE payroll + WPS', 'You want to go live in under 4 weeks', 'You manage multiple entities or branches'].map((i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check size={14} className="text-[#0F6E56] mt-0.5 flex-shrink-0" /> {i}
                  </li>
                ))}
              </ul>
            </div>
            <div className="card">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">💡</span>
                <h3 className="font-bold text-[#0D2B52]">Choose Zoho if…</h3>
              </div>
              <ul className="flex flex-col gap-2 text-sm text-[#374151]">
                {['You only need basic bookkeeping', 'Your team works in English only', 'You are a solo entrepreneur', 'You have in-house IT to configure integrations', 'Budget is the only consideration'].map((i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-[#888780] mt-0.5 flex-shrink-0">›</span> {i}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison table */}
      <section className="section-py bg-[#F5F7FA]">
        <div className="container max-w-4xl">
          <h2 className="text-center text-[#0D2B52] mb-10">Feature-by-feature comparison</h2>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-100">
                  <th className="p-4 text-start text-sm font-semibold text-[#888780] w-1/2">Feature</th>
                  <th className="p-4 text-center bg-[#0F6E56]/5 text-sm font-bold text-[#0F6E56] w-1/4">EMVIVE</th>
                  <th className="p-4 text-center text-sm font-semibold text-[#888780] w-1/4">Zoho</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <ComparisonRow key={row.feature} {...row} />
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-center text-[#888780] mt-4">
            Comparison based on publicly available features as of May 2025. Verify with vendors before purchasing.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-py bg-white">
        <div className="container max-w-2xl">
          <h2 className="text-center text-[#0D2B52] mb-10">Frequently asked comparison questions</h2>
          <FAQAccordion items={faqs} />
        </div>
      </section>

      <CTABanner />
    </>
  );
}
