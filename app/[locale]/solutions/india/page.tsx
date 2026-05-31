import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { CTABanner } from '@/components/sections/CTABanner';

export const metadata: Metadata = {
  title: 'Cloud ERP for India — GST Compliant | EMVIVE',
  description: 'EMVIVE ERP for Indian businesses. GST-compliant, multi-branch, INR-first with full accounting, HR, and workflow automation. Trusted in Bangalore, Mumbai, and Delhi.',
};

const features = [
  { icon: '🇮🇳', title: 'GST Ready', desc: 'GSTIN-linked invoicing, HSN/SAC codes, GST return preparation (GSTR-1, GSTR-3B), and e-way bill generation.' },
  { icon: '💰', title: 'INR + Multi-Currency', desc: 'Invoice and report in INR. Handle international transactions in USD, AED, SAR with automatic forex reconciliation.' },
  { icon: '🏢', title: 'Multi-Branch Operations', desc: 'Manage all offices, warehouses, and branches from one dashboard. Consolidated P&L and branch-level reporting.' },
  { icon: '👥', title: 'Indian Payroll', desc: 'PF, ESI, TDS, and professional tax calculations. Salary slips and IT-compliant payroll register.' },
  { icon: '📦', title: 'Inventory Across States', desc: 'Track inter-state stock movements with correct GST treatment. Branch transfers and inward/outward consignments.' },
  { icon: '🔗', title: 'Tally Migration', desc: 'Move from Tally or legacy systems with our dedicated data migration team. Typical migration in 5–7 days.' },
];

interface PageProps {
  params: Promise<{ locale: string }> | { locale: string };
}

export default async function IndiaPage({ params }: PageProps) {
  const resolvedParams = typeof params === 'object' && 'then' in params ? await params : params;
  const locale = resolvedParams?.locale || 'en';
  const localePath = (href: string) => `/${locale}${href}`;

  return (
    <>
      <section
        className="page-hero"
        style={{ background: 'linear-gradient(135deg, #0D2B52 0%, #1a3060 100%)' }}
      >
        <div className="container">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-5xl">🇮🇳</span>
              <span className="eyebrow">India</span>
            </div>
            <h1 className="text-white">Cloud ERP for Indian businesses.</h1>
            <p className="mt-6 text-[#C8CDD6] text-lg leading-relaxed">
              GST-compliant, INR-first, with PF/ESI payroll and multi-branch support.
              Trusted by businesses in Bangalore, Mumbai, Delhi, and across India.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href={localePath('/demo')} className="btn btn-amber btn-lg">
                Book a Demo <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-py bg-[#F5F7FA]">
        <div className="container">
          <h2 className="text-center text-[#0D2B52] mb-12">Built for how Indian businesses actually operate</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f) => (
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

      <CTABanner />
    </>
  );
}
