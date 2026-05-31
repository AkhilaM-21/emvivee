'use client';

import { useTranslations } from 'next-intl';

const badges = [
  { icon: '⚡', label: 'ZATCA Phase 2 Ready', color: '#0F6E56' },
  { icon: '🌐', label: 'Arabic-First UI', color: '#378ADD' },
  { icon: '💱', label: 'SAR / AED / USD', color: '#EF9F27' },
  { icon: '🏦', label: 'WPS Payroll', color: '#D85A30' },
  { icon: '📋', label: 'VAT Compliant', color: '#0F6E56' },
  { icon: '🔒', label: 'ISO 27001 Ready', color: '#0D2B52' },
];

export function RegionalBadges() {
  const t = useTranslations('home');

  return (
    <section className="section-py bg-white">
      <div className="container">
        <div className="text-center mb-12">
          <span className="eyebrow">Regional Compliance</span>
          <h2 className="mt-4 text-[#0D2B52]">{t('regionalTitle')}</h2>
        </div>

        {/* Country map visual */}
        <div className="grid sm:grid-cols-3 gap-6 mb-12 max-w-2xl mx-auto">
          {[
            { flag: '🇸🇦', name: 'Saudi Arabia', desc: 'ZATCA e-invoicing, VAT, WPS, Vision 2030', color: '#0F6E56' },
            { flag: '🇦🇪', name: 'UAE / Dubai', desc: 'UAE VAT, AED, WPS, Free Zone support', color: '#378ADD' },
            { flag: '🇮🇳', name: 'India', desc: 'GST, INR, multi-branch operations', color: '#EF9F27' },
          ].map((c) => (
            <div key={c.name} className="card text-center">
              <div className="text-4xl mb-3">{c.flag}</div>
              <h3 className="font-semibold text-[#0D2B52] text-sm mb-1">{c.name}</h3>
              <p className="text-xs text-[#888780] leading-relaxed">{c.desc}</p>
              <div
                className="mt-3 h-0.5 rounded-full mx-auto w-12"
                style={{ background: c.color }}
              />
            </div>
          ))}
        </div>

        {/* Compliance badges */}
        <div className="flex flex-wrap justify-center gap-3">
          {badges.map((b) => (
            <div
              key={b.label}
              className="flex items-center gap-2 px-4 py-2.5 rounded-full border font-medium text-sm"
              style={{
                borderColor: `${b.color}30`,
                background: `${b.color}08`,
                color: b.color === '#0F6E56' ? '#0F6E56' : b.color,
              }}
            >
              <span>{b.icon}</span>
              {b.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
