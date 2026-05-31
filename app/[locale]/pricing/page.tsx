'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { Check, ArrowRight } from 'lucide-react';
import { FAQAccordion } from '@/components/sections/FAQAccordion';
import { CTABanner } from '@/components/sections/CTABanner';

type Currency = 'SAR' | 'AED' | 'USD';
type Period = 'monthly' | 'annual';

const prices: Record<string, Record<Currency, Record<Period, string>>> = {
  starter: {
    SAR: { monthly: '299', annual: '239' },
    AED: { monthly: '299', annual: '239' },
    USD: { monthly: '79', annual: '63' },
  },
  growth: {
    SAR: { monthly: '799', annual: '639' },
    AED: { monthly: '799', annual: '639' },
    USD: { monthly: '214', annual: '171' },
  },
};

const starterFeatures = [
  'Up to 25 users',
  'ERP (Finance + Inventory)',
  'Basic Workflow Builder',
  'Standard Reporting',
  'Arabic + English UI',
  'ZATCA e-invoicing',
  'Email support',
  '5GB storage',
];

const growthFeatures = [
  'Up to 100 users',
  'Full ERP suite',
  'Advanced Workflow Automation',
  'Live Dashboards + BI Connect',
  'HR & Payroll (WPS)',
  'App Builder',
  'Arabic + English UI',
  'ZATCA Phase 2',
  'Priority support (8/5)',
  '50GB storage',
  'API access',
];

const enterpriseFeatures = [
  'Unlimited users',
  'All Growth features',
  'Custom integrations',
  'Dedicated onboarding team',
  'SLA 99.9% uptime',
  '24/7 Arabic & English support',
  'On-premise option available',
  'Custom contracts',
  'Multi-entity consolidation',
  'Unlimited storage',
];

const faqs = [
  { q: 'Is there a free trial?', a: 'Yes — we offer a 14-day free trial on the Growth plan, no credit card required. You get full access to all features with sample data to explore.' },
  { q: 'Can I add modules later?', a: 'Yes. EMVIVE is modular. You can start with ERP and add HR, Workflow, or App Builder as your business grows — no re-implementation needed.' },
  { q: 'Is pricing in SAR?', a: 'Yes. All plans are billed in SAR, AED, or USD depending on your preference. VAT is added at checkout based on your registered country.' },
  { q: 'What happens after the free trial?', a: 'Your data is preserved. You choose a plan and billing starts. If you don\'t choose, your account enters read-only mode for 30 days.' },
  { q: 'Do you offer discounts for annual billing?', a: 'Yes — 20% discount on all plans when billed annually. Enterprise customers can negotiate multi-year contracts with additional savings.' },
  { q: 'How does user counting work?', a: 'Users are named accounts (not concurrent). Admins, finance users, and HR managers each count as one user. Read-only viewer accounts are free.' },
];

export default function PricingPage() {
  const t = useTranslations('pricing');
  const locale = useLocale();
  const localePath = (href: string) => locale === 'ar' ? `/ar${href}` : href;
  const [period, setPeriod] = useState<Period>('monthly');
  const [currency, setCurrency] = useState<Currency>('SAR');

  const currencySymbols: Record<Currency, string> = { SAR: 'SAR', AED: 'AED', USD: '$' };

  return (
    <>
      {/* Hero */}
      <section className="page-hero text-center bg-[#F5F7FA]">
        <div className="container">
          <span className="eyebrow">Pricing</span>
          <h1 className="mt-4 text-[#0D2B52]">{t('title')}</h1>
          <p className="mt-4 text-[#888780] text-lg max-w-xl mx-auto">{t('subtitle')}</p>

          {/* Period toggle */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <div className="flex bg-white rounded-xl border border-gray-200 p-1">
              <button
                className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all ${period === 'monthly' ? 'bg-[#0D2B52] text-white' : 'text-[#888780] hover:text-[#0D2B52]'}`}
                onClick={() => setPeriod('monthly')}
              >
                {t('monthly')}
              </button>
              <button
                className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-2 ${period === 'annual' ? 'bg-[#0D2B52] text-white' : 'text-[#888780] hover:text-[#0D2B52]'}`}
                onClick={() => setPeriod('annual')}
              >
                {t('annual')}
                <span className="text-xs px-2 py-0.5 rounded-full bg-[#0F6E56] text-white">{t('annualSave')}</span>
              </button>
            </div>

            {/* Currency switcher */}
            <div className="flex bg-white rounded-xl border border-gray-200 p-1">
              {(['SAR', 'AED', 'USD'] as Currency[]).map((c) => (
                <button
                  key={c}
                  className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all ${currency === c ? 'bg-[#EF9F27] text-white' : 'text-[#888780] hover:text-[#0D2B52]'}`}
                  onClick={() => setCurrency(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Plan cards */}
      <section className="section-py bg-[#F5F7FA]">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {/* Starter */}
            <div className="pricing-card">
              <div className="eyebrow mb-2">{t('starter')}</div>
              <div className="flex items-end gap-1 my-4">
                <span className="text-4xl font-bold text-[#0D2B52]" style={{ fontFamily: "'Syne', sans-serif" }}>
                  {currencySymbols[currency]} {prices.starter[currency][period]}
                </span>
                <span className="text-[#888780] mb-1 text-sm">{t('perMonth')}</span>
              </div>
              <p className="text-[#888780] text-sm mb-6">{t('starterDesc')}</p>
              <Link href={localePath('/demo')} className="btn btn-ghost-dark w-full justify-center mb-6">
                {t('getStarted')}
              </Link>
              <ul className="flex flex-col gap-3">
                {starterFeatures.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-[#374151]">
                    <Check size={14} className="text-[#0F6E56] flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* Growth — featured */}
            <div className="pricing-card featured">
              <div className="absolute top-0 inset-x-0 flex justify-center" style={{ transform: 'translateY(-50%)' }}>
                <span className="badge badge-amber text-xs px-4 py-1.5 shadow-sm">{t('popular')}</span>
              </div>
              <div className="eyebrow mb-2" style={{ color: '#EF9F27' }}>{t('growth')}</div>
              <div className="flex items-end gap-1 my-4">
                <span className="text-4xl font-bold text-[#0D2B52]" style={{ fontFamily: "'Syne', sans-serif" }}>
                  {currencySymbols[currency]} {prices.growth[currency][period]}
                </span>
                <span className="text-[#888780] mb-1 text-sm">{t('perMonth')}</span>
              </div>
              <p className="text-[#888780] text-sm mb-6">{t('growthDesc')}</p>
              <Link href={localePath('/demo')} className="btn btn-primary w-full justify-center mb-6">
                {t('getStarted')} <ArrowRight size={14} />
              </Link>
              <ul className="flex flex-col gap-3">
                {growthFeatures.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-[#374151]">
                    <Check size={14} className="text-[#0F6E56] flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* Enterprise */}
            <div className="pricing-card" style={{ background: '#0D2B52', borderColor: '#0D2B52', color: 'white' }}>
              <div className="eyebrow mb-2" style={{ color: '#C8CDD6' }}>{t('enterprise')}</div>
              <div className="text-4xl font-bold text-white my-4" style={{ fontFamily: "'Syne', sans-serif" }}>
                {t('enterprisePrice')}
              </div>
              <p className="text-[#C8CDD6] text-sm mb-6">{t('enterpriseDesc')}</p>
              <Link href={localePath('/contact')} className="btn btn-amber w-full justify-center mb-6">
                {t('contactSales')} <ArrowRight size={14} />
              </Link>
              <ul className="flex flex-col gap-3">
                {enterpriseFeatures.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-[#C8CDD6]">
                    <Check size={14} className="text-[#1D9E75] flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Enterprise banner */}
      <section className="py-16 bg-white">
        <div className="container max-w-3xl">
          <div
            className="rounded-2xl p-8 md:p-12 text-center"
            style={{ background: 'linear-gradient(135deg, #0D2B52 0%, #0F6E56 100%)' }}
          >
            <h3 className="text-white text-xl font-bold mb-2">{t('enterpriseCTA')}</h3>
            <p className="text-[#C8CDD6] mb-6">{t('enterpriseCTASub')}</p>
            <Link href={localePath('/contact')} className="btn btn-amber">
              {t('contactSales')} <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-py bg-[#F5F7FA]">
        <div className="container max-w-2xl">
          <h2 className="text-center text-[#0D2B52] mb-10">{t('faqTitle')}</h2>
          <FAQAccordion items={faqs} />
        </div>
      </section>

      <CTABanner />
    </>
  );
}
