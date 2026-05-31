'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const personas = [
  {
    key: 'persona1',
    role: 'persona1',
    painKey: 'persona1Pain',
    outcomeKey: 'persona1Outcome',
    product: 'Reporting + ERP',
    icon: '🎯',
    color: '#0F6E56',
  },
  {
    key: 'persona2',
    role: 'persona2',
    painKey: 'persona2Pain',
    outcomeKey: 'persona2Outcome',
    product: 'ERP + Workflow',
    icon: '💰',
    color: '#378ADD',
  },
  {
    key: 'persona3',
    role: 'persona3',
    painKey: 'persona3Pain',
    outcomeKey: 'persona3Outcome',
    product: 'HR & Payroll',
    icon: '👥',
    color: '#EF9F27',
  },
];

export function PersonaTabs() {
  const t = useTranslations('home');
  const locale = useLocale();
  const [active, setActive] = useState(0);
  const localePath = (href: string) => `/${locale}${href}`;

  const current = personas[active];

  return (
    <section className="section-py bg-[#F5F7FA]">
      <div className="container">
        <div className="text-center mb-12">
          <span className="eyebrow">Who it&apos;s For</span>
          <h2 className="mt-4 text-[#0D2B52]">{t('whoTitle')}</h2>
        </div>

        {/* Tab buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {personas.map((p, i) => (
            <button
              key={p.key}
              onClick={() => setActive(i)}
              className={`px-6 py-3 rounded-full font-semibold text-sm transition-all ${
                active === i
                  ? 'text-white shadow-md'
                  : 'bg-white text-[#888780] hover:text-[#0D2B52] border border-gray-200'
              }`}
              style={active === i ? { background: current.color } : {}}
            >
              <span className="me-2">{p.icon}</span>
              {t(p.role as any)}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div
          key={active}
          className="max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg"
          style={{ animation: 'fadeUp 0.4s ease forwards' }}
        >
          <div className="p-8 md:p-12" style={{ background: `linear-gradient(135deg, ${current.color}10, ${current.color}05)` }}>
            <div className="grid md:grid-cols-2 gap-8">
              {/* Pain */}
              <div className="rounded-xl p-6 bg-white border border-gray-100">
                <div className="text-xs font-bold uppercase tracking-wider text-[#D85A30] mb-3">
                  ❌ The Pain
                </div>
                <p className="text-[#374151] leading-relaxed">{t(current.painKey as any)}</p>
              </div>

              {/* Outcome */}
              <div
                className="rounded-xl p-6 text-white"
                style={{ background: current.color }}
              >
                <div className="text-xs font-bold uppercase tracking-wider text-white/60 mb-3">
                  ✅ With EMVIVE
                </div>
                <p className="leading-relaxed">{t(current.outcomeKey as any)}</p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between">
              <div className="badge badge-teal">{current.product}</div>
              <Link
                href={localePath('/demo')}
                className="flex items-center gap-1 text-sm font-semibold"
                style={{ color: current.color }}
              >
                Talk to us <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
