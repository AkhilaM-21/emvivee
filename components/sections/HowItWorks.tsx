'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const steps = [
  {
    num: '01',
    title: 'Book a personalised demo',
    desc: 'A product specialist (based in Riyadh or Dubai) walks you through the modules relevant to your business. In Arabic or English.',
    icon: '📅',
    time: '30 minutes',
  },
  {
    num: '02',
    title: 'Configure your account',
    desc: 'Our onboarding team pre-configures your chart of accounts, company settings, and ZATCA credentials. You don\'t touch a spreadsheet.',
    icon: '⚙️',
    time: 'Day 1–3',
  },
  {
    num: '03',
    title: 'Migrate your data',
    desc: 'We import your existing customers, suppliers, products, and opening balances. Supported formats: Excel, CSV, and direct system exports.',
    icon: '📦',
    time: 'Day 3–10',
  },
  {
    num: '04',
    title: 'Train your team',
    desc: 'Role-based training for your finance, HR, and operations teams. Arabic and English training materials included.',
    icon: '🎓',
    time: 'Day 7–14',
  },
  {
    num: '05',
    title: 'Go live',
    desc: 'Your team starts using EMVIVE for real transactions. We\'re available 8/5 (Growth) or 24/7 (Enterprise) for support.',
    icon: '🚀',
    time: 'Week 2–4',
  },
];

export function HowItWorks() {
  return (
    <section className="section-py bg-white">
      <div className="container">
        <div className="text-center mb-14">
          <span className="eyebrow">Implementation</span>
          <h2 className="mt-4 text-[#0D2B52]">From signed to live in under 4 weeks</h2>
          <p className="mt-3 text-[#888780] max-w-lg mx-auto">
            No 12-month implementations. No hidden setup fees. No consultants you'll never see again.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Connector line */}
          <div className="hidden md:block absolute top-8 inset-x-0 h-0.5 bg-gradient-to-r from-[#0F6E56] to-[#EF9F27] opacity-20" />

          <div className="grid md:grid-cols-5 gap-6">
            {steps.map((step, i) => (
              <div key={step.num} className="flex flex-col items-center text-center md:relative">
                {/* Icon circle */}
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center text-2xl mb-4 relative z-10"
                  style={{
                    background: `linear-gradient(135deg, #0D2B5220, #0F6E5620)`,
                    border: '2px solid',
                    borderColor: i === 4 ? '#EF9F27' : '#0F6E56',
                  }}
                >
                  {step.icon}
                </div>
                <div
                  className="text-xs font-bold mb-1 uppercase tracking-wider"
                  style={{ color: i === 4 ? '#EF9F27' : '#0F6E56' }}
                >
                  Step {step.num}
                </div>
                <h3 className="font-bold text-[#0D2B52] text-sm mb-2 leading-tight">{step.title}</h3>
                <p className="text-xs text-[#888780] leading-relaxed mb-2">{step.desc}</p>
                <span
                  className="text-xs px-2.5 py-1 rounded-full font-medium"
                  style={{ background: '#F5F7FA', color: '#374151' }}
                >
                  {step.time}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
          <Link href="/demo" className="btn btn-primary btn-lg">
            Start Your Implementation <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
