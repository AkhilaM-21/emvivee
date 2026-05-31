'use client';

import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function CTABanner() {
  const t = useTranslations('home');
  const locale = useLocale();
  const localePath = (href: string) => `/${locale}${href}`;

  return (
    <section className="section-py bg-navy">
      <div className="container">
        <div
          className="rounded-3xl p-10 md:p-16 text-center relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #0a3d6b 0%, #0F6E56 100%)' }}
        >
          {/* Decorative circles */}
          <div className="absolute top-0 end-0 w-64 h-64 rounded-full opacity-10"
            style={{ background: 'radial-gradient(circle, white, transparent 70%)', transform: 'translate(30%, -30%)' }}
          />
          <div className="absolute bottom-0 start-0 w-64 h-64 rounded-full opacity-10"
            style={{ background: 'radial-gradient(circle, #EF9F27, transparent 70%)', transform: 'translate(-30%, 30%)' }}
          />

          <div className="relative z-10">
            <span className="eyebrow text-[#1D9E75]">Get Started Today</span>
            <h2 className="mt-4 text-white text-3xl md:text-4xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
              {t('ctaBannerTitle')}
            </h2>
            <p className="mt-4 text-[#C8CDD6] text-lg max-w-xl mx-auto">
              {t('ctaBannerSub')}
            </p>
            <div className="mt-8 flex flex-wrap gap-4 justify-center">
              <Link href={localePath('/demo')} className="btn btn-amber btn-lg">
                {t('ctaBannerBtn')}
                <ArrowRight size={18} />
              </Link>
              <Link href={localePath('/pricing')} className="btn btn-ghost btn-lg">
                View Pricing
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
