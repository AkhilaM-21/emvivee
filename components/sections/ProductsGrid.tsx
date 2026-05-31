'use client';

import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const products = [
  {
    key: 'erp',
    href: '/products/erp',
    emoji: '📊',
    color: '#0F6E56',
    bg: 'rgba(15,110,86,0.08)',
    features: ['ZATCA e-invoicing', 'Multi-entity', 'AR/AP automation'],
  },
  {
    key: 'workflow',
    href: '/products/workflow-automation',
    emoji: '⚡',
    color: '#378ADD',
    bg: 'rgba(55,138,221,0.08)',
    features: ['Approval flows', 'Custom triggers', 'Auto notifications'],
  },
  {
    key: 'reporting',
    href: '/products/reporting',
    emoji: '📈',
    color: '#EF9F27',
    bg: 'rgba(239,159,39,0.08)',
    features: ['Live dashboards', 'Drill-down', 'Scheduled exports'],
  },
  {
    key: 'hrPayroll',
    href: '/products/hr-payroll',
    emoji: '👥',
    color: '#D85A30',
    bg: 'rgba(216,90,48,0.08)',
    features: ['WPS payroll', 'Attendance', 'Leave management'],
  },
  {
    key: 'appBuilder',
    href: '/products/app-builder',
    emoji: '🔧',
    color: '#0D2B52',
    bg: 'rgba(13,43,82,0.08)',
    features: ['No-code forms', 'Custom apps', 'ERP-embedded'],
  },
];

export function ProductsGrid() {
  const t = useTranslations();
  const locale = useLocale();
  const localePath = (href: string) => `/${locale}${href}`;

  return (
    <section className="section-py bg-[#F5F7FA]">
      <div className="container">
        <div className="text-center mb-14">
          <span className="eyebrow">Our Products</span>
          <h2 className="mt-4 text-[#0D2B52]">{t('home.productsTitle')}</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {products.map((p, i) => (
            <Link
              key={p.key}
              href={localePath(p.href)}
              className={`card group flex flex-col gap-4 cursor-pointer ${i === 4 ? 'lg:col-start-2' : ''}`}
            >
              <div
                className="product-icon"
                style={{ background: p.bg, color: p.color }}
              >
                <span className="text-2xl">{p.emoji}</span>
              </div>

              <div className="flex-1">
                <h3 className="font-semibold text-[#0D2B52] mb-1">{t(`products.${p.key}`)}</h3>
                <p className="text-sm text-[#888780] leading-snug mb-3">{t(`products.${p.key}Desc`)}</p>

                <ul className="flex flex-col gap-1.5">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-xs text-[#374151]">
                      <span
                        className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ background: p.color }}
                      />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className="flex items-center gap-1 text-sm font-semibold transition-all group-hover:gap-2"
                style={{ color: p.color }}
              >
                {t('nav.learnMore')}
                <ArrowRight size={14} />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
