'use client';

import { useTranslations } from 'next-intl';

const testimonials = [
  {
    quote: "EMVIVE transformed how we manage our 3 warehouses across Saudi Arabia. The ZATCA integration alone saved us weeks of manual work every month.",
    name: "Mohammed Al-Rashidi",
    title: "Operations Director",
    company: "Al Madar Trading Group",
    country: "🇸🇦 Saudi Arabia",
    initials: "MR",
    color: '#0F6E56',
  },
  {
    quote: "We moved from 5 disconnected systems to EMVIVE in 3 weeks. The Arabic interface meant our team adopted it immediately — no training headaches.",
    name: "Fatima Al-Zaabi",
    title: "CFO",
    company: "Gulf Retail Solutions",
    country: "🇦🇪 UAE",
    initials: "FZ",
    color: '#378ADD',
  },
  {
    quote: "Payroll used to take 3 days. Now it runs in 2 hours, WPS-compliant, with automatic payslip distribution. Game-changing for our HR team.",
    name: "Ravi Krishnamurthy",
    title: "HR Manager",
    company: "Emirates Pharma Distributors",
    country: "🇦🇪 UAE",
    initials: "RK",
    color: '#EF9F27',
  },
];

export function TestimonialsSection() {
  const t = useTranslations('home');

  return (
    <section
      className="section-py"
      style={{ background: 'linear-gradient(135deg, #0D2B52 0%, #091e3d 100%)' }}
    >
      <div className="container">
        <div className="text-center mb-14">
          <span className="eyebrow">Customer Stories</span>
          <h2 className="mt-4 text-white">{t('testimonialTitle')}</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="testimonial-card flex flex-col gap-5">
              {/* Stars */}
              <div className="flex gap-1">
                {[...Array(5)].map((_, s) => (
                  <span key={s} className="text-[#EF9F27] text-sm">★</span>
                ))}
              </div>

              <p className="text-[#C8CDD6] text-sm leading-relaxed flex-1">
                &ldquo;{t.quote}&rdquo;
              </p>

              <div className="flex items-center gap-3 pt-2 border-t border-white/10">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                  style={{ background: t.color }}
                >
                  {t.initials}
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">{t.name}</div>
                  <div className="text-[#888780] text-xs">{t.title}, {t.company}</div>
                  <div className="text-xs mt-0.5">{t.country}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
