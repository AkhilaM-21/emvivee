'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { ArrowRight, CheckCircle } from 'lucide-react';
import type { Metadata } from 'next';

const roles = ['CEO / General Manager', 'CFO / Finance Director', 'HR Manager', 'Operations Manager', 'IT Manager', 'Procurement Manager', 'Other'];
const countries = ['Saudi Arabia', 'UAE / Dubai', 'India', 'USA / Other'];
const teamSizes = ['1–10', '11–50', '51–200', '201–500', '500+'];
const interests = ['ERP', 'HR & Payroll', 'Workflow Automation', 'Reporting & Analytics', 'App Builder'];

export default function DemoPage() {
  const t = useTranslations('demo');
  const locale = useLocale();
  const [submitted, setSubmitted] = useState(false);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);

  const toggleInterest = (interest: string) => {
    setSelectedInterests((prev) =>
      prev.includes(interest) ? prev.filter((i) => i !== interest) : [...prev, interest]
    );
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F7FA]">
        <div className="text-center max-w-lg mx-auto p-8">
          <div className="w-20 h-20 rounded-full bg-[#0F6E56]/10 flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={40} className="text-[#0F6E56]" />
          </div>
          <h2 className="text-[#0D2B52] mb-3">{t('thankYouTitle')}</h2>
          <p className="text-[#888780] mb-8">{t('thankYouSub')}</p>
          <Link href={locale === 'ar' ? '/ar' : '/'} className="btn btn-primary">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Hero */}
      <section className="page-hero" style={{ background: 'linear-gradient(135deg, #0D2B52, #0F6E56)' }}>
        <div className="container text-center text-white">
          <span className="eyebrow text-[#1D9E75]">Free Demo</span>
          <h1 className="mt-4">{t('title')}</h1>
          <p className="mt-4 text-[#C8CDD6] text-lg max-w-lg mx-auto">{t('subtitle')}</p>
        </div>
      </section>

      {/* Form section */}
      <section className="section-py bg-[#F5F7FA]">
        <div className="container">
          <div className="grid lg:grid-cols-5 gap-10 max-w-5xl mx-auto">
            {/* Form */}
            <div className="lg:col-span-3">
              <div className="card">
                <h3 className="font-bold text-[#0D2B52] text-xl mb-6">Your details</h3>
                <form
                  onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
                  className="flex flex-col gap-4"
                >
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="form-label">{t('firstName')} *</label>
                      <input className="form-input" required placeholder="Mohammed" />
                    </div>
                    <div>
                      <label className="form-label">{t('lastName')} *</label>
                      <input className="form-input" required placeholder="Al-Rashidi" />
                    </div>
                  </div>

                  <div>
                    <label className="form-label">{t('workEmail')} *</label>
                    <input className="form-input" type="email" required placeholder="you@company.com" />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="form-label">{t('company')} *</label>
                      <input className="form-input" required placeholder="Your Company" />
                    </div>
                    <div>
                      <label className="form-label">{t('phone')}</label>
                      <input className="form-input" type="tel" placeholder="+966 5x xxx xxxx" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="form-label">{t('role')} *</label>
                      <select className="form-select" required>
                        <option value="">Select role</option>
                        {roles.map((r) => <option key={r}>{r}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="form-label">{t('country')} *</label>
                      <select className="form-select" required>
                        <option value="">Select country</option>
                        {countries.map((c) => <option key={c}>{c}</option>)}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="form-label">{t('teamSize')}</label>
                    <select className="form-select">
                      <option value="">Select team size</option>
                      {teamSizes.map((s) => <option key={s}>{s} employees</option>)}
                    </select>
                  </div>

                  <div>
                    <label className="form-label">{t('interest')}</label>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {interests.map((item) => (
                        <button
                          key={item}
                          type="button"
                          onClick={() => toggleInterest(item)}
                          className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-all ${
                            selectedInterests.includes(item)
                              ? 'bg-[#0F6E56] text-white border-[#0F6E56]'
                              : 'bg-white text-[#374151] border-gray-200 hover:border-[#0F6E56]'
                          }`}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button type="submit" className="btn btn-primary btn-lg justify-center mt-2">
                    {t('submit')} <ArrowRight size={18} />
                  </button>

                  <p className="text-xs text-center text-[#888780]">
                    By submitting, you agree to our Privacy Policy. No spam — ever.
                  </p>
                </form>
              </div>
            </div>

            {/* Right sidebar */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              {/* What happens next */}
              <div className="card">
                <h4 className="font-bold text-[#0D2B52] mb-4">{t('whatNext')}</h4>
                <div className="flex flex-col gap-4">
                  {[
                    { step: '1', text: t('step1'), icon: '📧' },
                    { step: '2', text: t('step2'), icon: '📅' },
                    { step: '3', text: t('step3'), icon: '🖥️' },
                  ].map((s) => (
                    <div key={s.step} className="flex gap-3 items-start">
                      <div className="w-8 h-8 rounded-full bg-[#0F6E56]/10 flex items-center justify-center text-[#0F6E56] font-bold text-sm flex-shrink-0">
                        {s.step}
                      </div>
                      <p className="text-sm text-[#888780] pt-1">{s.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Who you'll talk to */}
              <div className="card">
                <h4 className="font-bold text-[#0D2B52] mb-4">Who you&apos;ll speak with</h4>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[#0D2B52] flex items-center justify-center text-white font-bold">
                    AH
                  </div>
                  <div>
                    <div className="font-semibold text-[#0D2B52] text-sm">Ahmed Hassan</div>
                    <div className="text-xs text-[#888780]">Product Specialist — KSA & UAE</div>
                    <div className="text-xs text-[#0F6E56] mt-0.5">🇸🇦 Arabic & English</div>
                  </div>
                </div>
              </div>

              {/* Quote */}
              <div
                className="rounded-2xl p-5"
                style={{ background: 'linear-gradient(135deg, #0D2B52, #0F6E56)' }}
              >
                <p className="text-[#C8CDD6] text-sm italic leading-relaxed">
                  &ldquo;We went from booking a demo to going live in 18 days. The EMVIVE team spoke our language — literally.&rdquo;
                </p>
                <div className="mt-3 text-xs text-[#888780]">— Operations Manager, Al Madar Group 🇸🇦</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
