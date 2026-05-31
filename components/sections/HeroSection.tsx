'use client';

import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { ArrowRight, Play } from 'lucide-react';

export function HeroSection() {
  const t = useTranslations('home');
  const locale = useLocale();
  const localePath = (href: string) => `/${locale}${href}`;

  return (
    <section
      className="relative min-h-screen flex items-center overflow-x-hidden"
      style={{ background: 'linear-gradient(135deg, #0D2B52 0%, #0a3d6b 40%, #0d5a45 100%)' }}
    >
      {/* Background grid pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Gradient orbs */}
      <div
        className="absolute top-1/4 -start-40 w-96 h-96 rounded-full opacity-20"
        style={{ background: 'radial-gradient(circle, #0F6E56, transparent 70%)' }}
      />
      <div
        className="absolute bottom-1/4 -end-40 w-96 h-96 rounded-full opacity-15"
        style={{ background: 'radial-gradient(circle, #EF9F27, transparent 70%)' }}
      />

      <div className="container relative z-10 py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <div>
            <span className="eyebrow animate-fade-up">{t('eyebrow')}</span>

            <h1 className="mt-5 text-white animate-fade-up delay-100">
              <span className="block">{t('h1Line1')}</span>
              <span className="block text-gradient">{t('h1Line2')}</span>
              <span className="block">{t('h1Line3')}</span>
            </h1>

            <p className="mt-6 text-[#C8CDD6] text-lg leading-relaxed max-w-lg animate-fade-up delay-200">
              {t('subHeadline')}
            </p>

            <div className="mt-10 flex flex-wrap gap-4 animate-fade-up delay-300">
              <Link href={localePath('/demo')} className="btn btn-amber btn-lg">
                {t('ctaPrimary')}
                <ArrowRight size={18} />
              </Link>
              <button className="btn btn-ghost btn-lg flex items-center gap-2">
                <div className="w-8 h-8 rounded-full border-2 border-white/40 flex items-center justify-center flex-shrink-0">
                  <Play size={12} className="ms-0.5" />
                </div>
                {t('ctaSecondary')}
              </button>
            </div>

            {/* Trust signal */}
            <div className="mt-10 flex items-center gap-3 animate-fade-up delay-400">
              <div className="flex -space-x-2">
                {['🇸🇦', '🇦🇪', '🇮🇳'].map((flag, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border-2 border-[#0D2B52] bg-white/10 flex items-center justify-center text-sm"
                  >
                    {flag}
                  </div>
                ))}
              </div>
              <p className="text-[#C8CDD6] text-sm">{t('trustedBy')}</p>
            </div>
          </div>

          {/* Right: Dashboard mock */}
          <div className="animate-slide-right delay-300 hidden lg:block">
            <div className="dashboard-mock">
              {/* Header bar */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400/40" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400/40" />
                  <div className="w-3 h-3 rounded-full bg-green-400/40" />
                </div>
                <div className="text-xs text-white/40 font-mono">EMVIVE Dashboard</div>
              </div>

              {/* Stat cards row */}
              <div className="grid grid-cols-3 gap-3 mb-4">
                {[
                  { label: 'Revenue', value: 'SAR 2.4M', change: '+18%', color: '#0F6E56' },
                  { label: 'Open POs', value: '142', change: '+3', color: '#378ADD' },
                  { label: 'Payroll', value: 'On Track', change: 'WPS ✓', color: '#EF9F27' },
                ].map((stat) => (
                  <div key={stat.label} className="dashboard-mock mock-card">
                    <div className="text-white/40 text-xs mb-1">{stat.label}</div>
                    <div className="text-white font-bold text-sm">{stat.value}</div>
                    <div className="text-xs mt-0.5" style={{ color: stat.color }}>{stat.change}</div>
                  </div>
                ))}
              </div>

              {/* Chart bars */}
              <div className="dashboard-mock mock-card mb-3">
                <div className="text-white/40 text-xs mb-3">Monthly Revenue — 2025</div>
                <div className="flex items-end gap-2 h-16">
                  {[40, 65, 50, 80, 70, 90, 75, 95, 85, 100, 88, 72].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t-sm transition-all"
                      style={{
                        height: `${h}%`,
                        background: i === 9 ? '#0F6E56' : 'rgba(255,255,255,0.1)',
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Activity feed */}
              <div className="flex flex-col gap-2">
                {[
                  { icon: '✅', text: 'Invoice #INV-2847 — ZATCA submitted', time: '2m ago' },
                  { icon: '👥', text: 'Payroll processed — 48 employees', time: '1h ago' },
                  { icon: '📦', text: 'PO approved — Al Madar Trading', time: '2h ago' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-white/50">
                    <span>{item.icon}</span>
                    <span className="flex-1 text-white/70">{item.text}</span>
                    <span className="text-white/30 whitespace-nowrap">{item.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 inset-x-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0,60 C360,0 1080,60 1440,20 L1440,60 Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
