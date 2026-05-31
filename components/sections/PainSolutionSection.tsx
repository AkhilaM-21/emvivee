'use client';

import { useTranslations } from 'next-intl';
import { AlertCircle, TrendingDown, EyeOff, CheckCircle } from 'lucide-react';

export function PainSolutionSection() {
  const t = useTranslations('home');

  const pains = [
    {
      icon: AlertCircle,
      titleKey: 'pain1Title',
      descKey: 'pain1Desc',
      color: '#D85A30',
      bg: 'rgba(216,90,48,0.08)',
    },
    {
      icon: TrendingDown,
      titleKey: 'pain2Title',
      descKey: 'pain2Desc',
      color: '#EF9F27',
      bg: 'rgba(239,159,39,0.08)',
    },
    {
      icon: EyeOff,
      titleKey: 'pain3Title',
      descKey: 'pain3Desc',
      color: '#888780',
      bg: 'rgba(136,135,128,0.08)',
    },
  ];

  return (
    <section className="section-py bg-white">
      <div className="container">
        <div className="text-center mb-16">
          <span className="eyebrow">The Problem</span>
          <h2 className="mt-4 text-[#0D2B52]">{t('problemTitle')}</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {pains.map(({ icon: Icon, titleKey, descKey, color, bg }) => (
            <div
              key={titleKey}
              className="rounded-2xl p-6 border"
              style={{ background: bg, borderColor: `${color}20` }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                style={{ background: `${color}15` }}
              >
                <Icon size={20} style={{ color }} />
              </div>
              <h3 className="font-semibold text-[#0D2B52] mb-2">{t(titleKey as any)}</h3>
              <p className="text-sm text-[#888780] leading-relaxed">{t(descKey as any)}</p>
            </div>
          ))}
        </div>

        {/* Solution bridge */}
        <div
          className="rounded-2xl p-8 md:p-12 text-center text-white"
          style={{ background: 'linear-gradient(135deg, #0D2B52 0%, #0F6E56 100%)' }}
        >
          <div className="flex items-center justify-center gap-2 mb-3">
            <CheckCircle size={20} className="text-[#1D9E75]" />
            <span className="eyebrow text-[#1D9E75]">{t('solutionLabel')}</span>
          </div>
          <p className="text-xl md:text-2xl font-semibold max-w-2xl mx-auto leading-relaxed">
            {t('solutionText')}
          </p>
        </div>
      </div>
    </section>
  );
}
