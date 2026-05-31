import type { Metadata } from 'next';
import Link from 'next/link';
import { CTABanner } from '@/components/sections/CTABanner';

export const metadata: Metadata = {
  title: 'About EMVIVE — Cloud ERP Built for the Middle East',
  description: 'EMVIVE is a cloud ERP company purpose-built for Saudi Arabia, UAE, and India. Our mission is to give every Middle East business access to enterprise-grade software.',
};

const timeline = [
  { year: '2020', event: 'EMVIVE founded in Riyadh by a team of ERP veterans and Arabic-first software engineers.' },
  { year: '2021', event: 'Launched ERP + HR core modules. First 10 Saudi customers onboarded.' },
  { year: '2022', event: 'Expanded to UAE. Launched Workflow Automation module. 50+ customers.' },
  { year: '2023', event: 'ZATCA Phase 1 certification achieved. Launched Reporting & App Builder.' },
  { year: '2024', event: 'ZATCA Phase 2 certified. Expanded to India. 100+ customers across 4 countries.' },
  { year: '2025', event: 'Series A funding. New offices in Dubai and Bangalore. 200+ customers target.' },
];

const values = [
  { icon: '🌍', title: 'Arabic-First, Always', desc: 'We built Arabic into the architecture from day one — not as a translation, but as the primary design language.' },
  { icon: '⚡', title: 'Speed to Value', desc: 'Setup in weeks, not months. We believe every day without the right software costs your business real money.' },
  { icon: '🔒', title: 'Compliance as a Feature', desc: 'ZATCA, VAT, WPS — compliance should be automatic, not a checklist your team manages manually.' },
  { icon: '🤝', title: 'Partnership Over Sales', desc: 'Our success is measured by your business outcomes, not contract renewals. We succeed when you succeed.' },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="page-hero"
        style={{ background: 'linear-gradient(135deg, #0D2B52 0%, #0a3d6b 100%)' }}
      >
        <div className="container max-w-3xl text-center">
          <span className="eyebrow">Our Story</span>
          <h1 className="mt-4 text-white">Built for the Middle East. By people who know it.</h1>
          <p className="mt-6 text-[#C8CDD6] text-lg leading-relaxed">
            We started EMVIVE because we kept seeing the same problem: Middle East businesses using global ERP software that didn't speak Arabic, wasn't ZATCA-aware, and needed 6-month implementations. We built the alternative.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { n: '100+', l: 'Customers' },
              { n: '4', l: 'Countries' },
              { n: '3 wks', l: 'Avg. Setup' },
              { n: '5+', l: 'Years Building' },
            ].map((s) => (
              <div key={s.l}>
                <div className="text-3xl font-bold text-[#0D2B52]" style={{ fontFamily: "'Syne', sans-serif" }}>{s.n}</div>
                <div className="text-[#888780] text-sm mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-py bg-[#F5F7FA]">
        <div className="container">
          <div className="text-center mb-12">
            <span className="eyebrow">Our Values</span>
            <h2 className="mt-4 text-[#0D2B52]">What drives everything we build</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            {values.map((v) => (
              <div key={v.title} className="card flex gap-4 items-start">
                <div className="text-3xl">{v.icon}</div>
                <div>
                  <h3 className="font-semibold text-[#0D2B52] mb-1">{v.title}</h3>
                  <p className="text-sm text-[#888780] leading-relaxed">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-py bg-white">
        <div className="container max-w-2xl">
          <div className="text-center mb-12">
            <span className="eyebrow">Our Journey</span>
            <h2 className="mt-4 text-[#0D2B52]">From Riyadh startup to regional platform</h2>
          </div>
          <div className="relative">
            <div className="absolute inset-y-0 start-8 w-0.5 bg-gray-100" />
            <div className="flex flex-col gap-8">
              {timeline.map((t) => (
                <div key={t.year} className="flex gap-6 items-start">
                  <div className="w-16 h-16 rounded-full bg-[#0D2B52] flex items-center justify-center text-white font-bold text-sm flex-shrink-0 relative z-10">
                    {t.year}
                  </div>
                  <div className="pt-4">
                    <p className="text-[#374151] leading-relaxed">{t.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team CTA */}
      <section className="py-16 bg-[#F5F7FA] text-center">
        <div className="container max-w-lg">
          <h3 className="text-[#0D2B52] font-bold text-xl mb-2">We&apos;re hiring across Saudi, UAE & India</h3>
          <p className="text-[#888780] text-sm mb-6">Join a team that&apos;s building the future of business software for the Middle East.</p>
          <Link href="/careers" className="btn btn-primary">View Open Roles</Link>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
