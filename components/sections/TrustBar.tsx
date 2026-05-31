'use client';

import { Shield, Award, Globe, Lock } from 'lucide-react';

const trustItems = [
  {
    icon: Shield,
    title: 'ZATCA Phase 2',
    subtitle: 'Certified & compliant',
    color: '#0F6E56',
  },
  {
    icon: Award,
    title: 'ISO 27001',
    subtitle: 'Security standard ready',
    color: '#378ADD',
  },
  {
    icon: Globe,
    title: 'PDPL Compliant',
    subtitle: 'Saudi & UAE data law',
    color: '#EF9F27',
  },
  {
    icon: Lock,
    title: '99.9% Uptime SLA',
    subtitle: 'Enterprise-grade reliability',
    color: '#0D2B52',
  },
];

export function TrustBar() {
  return (
    <section className="py-8 bg-white border-b border-gray-100">
      <div className="container">
        <div className="flex flex-wrap items-center justify-center gap-6 lg:gap-12">
          {trustItems.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-center gap-2.5">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: `${item.color}12` }}
                >
                  <Icon size={16} style={{ color: item.color }} />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#0D2B52] leading-tight">{item.title}</div>
                  <div className="text-xs text-[#888780]">{item.subtitle}</div>
                </div>
              </div>
            );
          })}
          <div className="hidden lg:block w-px h-8 bg-gray-200" />
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              {['#0F6E56', '#378ADD', '#EF9F27', '#D85A30'].map((c, i) => (
                <div
                  key={i}
                  className="w-7 h-7 rounded-full border-2 border-white flex items-center justify-center text-xs text-white font-bold"
                  style={{ background: c, zIndex: 4 - i }}
                >
                  {['MR', 'FA', 'RK', 'AH'][i]}
                </div>
              ))}
            </div>
            <div>
              <div className="text-xs font-bold text-[#0D2B52]">100+ companies</div>
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-[#EF9F27] text-xs">★</span>
                ))}
                <span className="text-xs text-[#888780] ml-1">4.8/5</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
