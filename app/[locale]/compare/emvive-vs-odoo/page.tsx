import type { Metadata } from 'next';
import Link from 'next/link';
import { Check, X, ArrowRight } from 'lucide-react';
import { CTABanner } from '@/components/sections/CTABanner';
import { FAQAccordion } from '@/components/sections/FAQAccordion';

export const metadata: Metadata = {
  title: 'EMVIVE vs Odoo — Which is Better for Saudi Arabia? (2025)',
  description: 'EMVIVE vs Odoo comparison for Saudi Arabia and UAE businesses. ZATCA certification, Arabic support, implementation cost, local partners, and total cost of ownership.',
};

const rows = [
  { feature: 'ZATCA Phase 2 — direct certification', emvive: true, odoo: 'partial', note: 'Odoo requires localisation module + partner setup' },
  { feature: 'Arabic RTL — native design', emvive: true, odoo: 'partial', note: 'Odoo has Arabic translation but not RTL-native design' },
  { feature: 'WPS payroll (Saudi + UAE)', emvive: true, odoo: 'partial', note: 'Odoo payroll needs KSA/UAE localisation module' },
  { feature: 'GOSI + EOSB automation', emvive: true, odoo: 'partial', note: 'Available via localisation partners at extra cost' },
  { feature: 'Average implementation time', emvive: '2–4 weeks', odoo: '12–24 weeks', note: 'Odoo typically requires partner-led implementation' },
  { feature: 'Open source option', emvive: false, odoo: true, note: 'Odoo Community is free but requires self-hosting' },
  { feature: 'Implementation cost (typical SME)', emvive: 'SAR 15,000–30,000', odoo: 'SAR 80,000–200,000', note: 'Odoo requires partner fees + customisation' },
  { feature: 'No-code workflow builder', emvive: true, odoo: 'partial', note: 'Odoo Studio — paid add-on on Enterprise' },
  { feature: 'Local Arabic support', emvive: true, odoo: false, note: 'Odoo support is via partners; quality varies' },
  { feature: 'Pre-configured for KSA', emvive: true, odoo: false, note: 'Odoo requires per-country localisation setup' },
];

const faqs = [
  { q: 'Is Odoo a good choice for Saudi Arabia?', a: 'Odoo can work in Saudi Arabia but requires significant localisation effort. You\'ll need an Odoo Gold Partner to configure ZATCA Phase 2, Saudi labor law, GOSI, and WPS — adding 3–6 months and SAR 80,000–200,000+ to your implementation cost. EMVIVE comes pre-configured for Saudi requirements out of the box.' },
  { q: 'What is the total cost of Odoo vs EMVIVE for a 50-person company?', a: 'Odoo Enterprise for 50 users costs ~$42,000/year in license fees. Add partner implementation (~SAR 120,000), annual support, and ZATCA connector costs, and the 3-year TCO exceeds SAR 400,000. EMVIVE Growth for 50 users costs SAR 799/month (~SAR 60,000 over 3 years) including implementation support and ZATCA.' },
  { q: 'Is Odoo Community free?', a: 'Odoo Community is open source and free to download. But you\'ll need to self-host it, manage updates, and pay a developer to configure and maintain it. For Saudi businesses without an internal IT team, this approach is risky and expensive in practice.' },
  { q: 'Can Odoo generate ZATCA Phase 2 invoices?', a: 'Odoo can generate ZATCA invoices through a localisation module. However, the certification sits with the Odoo partner, not Odoo itself, so coverage and reliability depends on which partner you use. EMVIVE\'s ZATCA integration is direct, in-house, and certified.' },
];

function ComparisonRow({ feature, emvive, odoo, note }: {
  feature: string;
  emvive: boolean | string;
  odoo: boolean | string | 'partial';
  note?: string;
}) {
  const renderCell = (val: boolean | string) => {
    if (val === true) return <Check size={18} className="text-[#0F6E56] mx-auto" />;
    if (val === false) return <X size={18} className="text-red-400 mx-auto" />;
    if (val === 'partial') return <span className="text-[#EF9F27] text-xs font-medium">Partial / Extra Cost</span>;
    return <span className="text-[#374151] text-sm font-medium">{val}</span>;
  };

  return (
    <tr className="border-b border-gray-50 hover:bg-[#F5F7FA] transition-colors">
      <td className="p-4 text-sm text-[#374151]">
        {feature}
        {note && <div className="text-xs text-[#888780] mt-0.5">{note}</div>}
      </td>
      <td className="p-4 text-center bg-[#0F6E56]/5">{renderCell(emvive)}</td>
      <td className="p-4 text-center">{renderCell(odoo)}</td>
    </tr>
  );
}

export default function EMVIVEvsOdooPage() {
  return (
    <>
      <section
        className="page-hero"
        style={{ background: 'linear-gradient(135deg, #0D2B52 0%, #0a3d6b 100%)' }}
      >
        <div className="container text-center max-w-3xl">
          <span className="eyebrow">Comparison</span>
          <h1 className="mt-4 text-white">EMVIVE vs Odoo — The real cost for Saudi businesses.</h1>
          <p className="mt-6 text-[#C8CDD6] text-lg">
            Odoo looks cheap at first glance. Here's the full picture: ZATCA certification, implementation cost, local support, and Saudi compliance — compared.
          </p>
          <div className="mt-8 flex flex-wrap gap-4 justify-center">
            <Link href="/demo" className="btn btn-amber btn-lg">
              Try EMVIVE Free <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white border-b border-gray-100">
        <div className="container max-w-4xl">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="card border-[#0F6E56]/30 border-2">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">🏆</span>
                <h3 className="font-bold text-[#0D2B52]">Choose EMVIVE if…</h3>
              </div>
              <ul className="flex flex-col gap-2 text-sm text-[#374151]">
                {[
                  'You want to go live in weeks, not months',
                  'You need a fixed, predictable implementation cost',
                  'Your team needs Arabic-first support',
                  'You don\'t have an in-house IT team',
                  'ZATCA certification must be direct, not partner-dependent',
                ].map((i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check size={14} className="text-[#0F6E56] mt-0.5 flex-shrink-0" /> {i}
                  </li>
                ))}
              </ul>
            </div>
            <div className="card">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">💡</span>
                <h3 className="font-bold text-[#0D2B52]">Consider Odoo if…</h3>
              </div>
              <ul className="flex flex-col gap-2 text-sm text-[#374151]">
                {[
                  'You have a dedicated in-house IT team',
                  'You need heavy customisation',
                  'You operate globally (not KSA/UAE focused)',
                  'Open source is a strategic requirement',
                  'You have 6+ months before you need to go live',
                ].map((i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-[#888780] mt-0.5 flex-shrink-0">›</span> {i}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section-py bg-[#F5F7FA]">
        <div className="container max-w-4xl">
          <h2 className="text-center text-[#0D2B52] mb-10">Feature-by-feature comparison</h2>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-100">
                  <th className="p-4 text-start text-sm font-semibold text-[#888780] w-1/2">Feature</th>
                  <th className="p-4 text-center bg-[#0F6E56]/5 text-sm font-bold text-[#0F6E56] w-1/4">EMVIVE</th>
                  <th className="p-4 text-center text-sm font-semibold text-[#888780] w-1/4">Odoo</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <ComparisonRow key={row.feature} {...row} />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section-py bg-white">
        <div className="container max-w-2xl">
          <h2 className="text-center text-[#0D2B52] mb-10">Frequently asked questions</h2>
          <FAQAccordion items={faqs} />
        </div>
      </section>

      <CTABanner />
    </>
  );
}
