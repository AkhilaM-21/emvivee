'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { ArrowRight, Mail, Phone, MapPin, CheckCircle, Clock, Send } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

const offices = [
  {
    id: 'riyadh',
    code: 'KSA',
    email: 'ksa@emvive.com',
    phone: '+966 11 482 1980',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3623.4735222030587!2d46.6668749!3d24.7449534!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2f03f7e1b69733%3A0x6b7a544b62db4ccf!2sKing%20Fahd%2C%20Riyadh%20Saudi%20Arabia!5e0!3m2!1sen!2s!4v1717012345678!5m2!1sen!2s',
  },
  {
    id: 'dubai',
    code: 'UAE',
    email: 'uae@emvive.com',
    phone: '+971 4 420 1890',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3610.1785222030587!2d55.272183!3d25.1849534!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43348a666cbd%3A0xcd7f185df1846bdf!2sBusiness%20Bay%20-%20Dubai%20-%20United%20Arab%20Emirates!5e0!3m2!1sen!2s!4v1717012345679!5m2!1sen!2s',
  },
  {
    id: 'bangalore',
    code: 'IND',
    email: 'india@emvive.com',
    phone: '+91 80 4921 8000',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.7515222030587!2d77.622183!3d12.9349534!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae144e8a666cbd%3A0xcd7f185df1846bdf!2sKoramangala%2C%20Bengaluru%2C%20Karnataka%2C%20India!5e0!3m2!1sen!2s!4v1717012345680!5m2!1sen!2s',
  },
];

export function ContactForm() {
  const t = useTranslations('contact');
  const locale = useLocale();
  const localePath = (href: string) => `/${locale}${href}`;

  const [activeOfficeId, setActiveOfficeId] = useState('riyadh');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    location: 'riyadh',
    type: 'sales',
    message: '',
    consent: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const activeOffice = offices.find((o) => o.id === activeOfficeId) || offices[0];

  const handleOfficeChange = (officeId: string) => {
    setActiveOfficeId(officeId);
    setFormData((prev) => ({ ...prev, location: officeId }));
  };

  const handleFormLocationChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selected = e.target.value;
    setFormData((prev) => ({ ...prev, location: selected }));
    setActiveOfficeId(selected);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1500);
  };

  if (submitted) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-[#F5F7FA]">
        <div className="text-center max-w-lg mx-auto p-8 card bg-white shadow-xl rounded-3xl border border-gray-100">
          <div className="w-20 h-20 bg-[#0F6E56]/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={40} className="text-[#0F6E56]" />
          </div>
          <h2 className="text-[#0D2B52] mb-3 font-bold">{t('successTitle')}</h2>
          <p className="text-[#888780] leading-relaxed mb-6">
            {t('successText', {
              name: formData.name,
              office: t(`offices.${activeOffice.id}`),
              email: formData.email
            })}
          </p>
          <button
            onClick={() => {
              setSubmitted(false);
              setFormData({
                name: '',
                email: '',
                phone: '',
                company: '',
                location: 'riyadh',
                type: 'sales',
                message: '',
                consent: false,
              });
            }}
            className="btn btn-primary"
          >
            {t('sendAnother')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid lg:grid-cols-12 gap-8 items-stretch max-w-6xl mx-auto">
      {/* Left Column: Form */}
      <div className="lg:col-span-6 flex flex-col">
        <ScrollReveal direction="left" className="flex-1 flex flex-col">
          <div className="card bg-white p-8 md:p-10 shadow-lg rounded-3xl border border-gray-100 flex-1 flex flex-col justify-between">
            <div className="text-start">
              <h2 className="font-bold text-[#0D2B52] mb-2 text-2xl">{t('formHeader')}</h2>
              <p className="text-[#888780] text-sm mb-8">
                {t('formSub')}
              </p>

              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wide text-[#0D2B52] mb-2">{t('nameLabel')}</label>
                    <input
                      className="w-full bg-white border border-gray-200 focus:border-[#0F6E56] rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors"
                      type="text"
                      required
                      placeholder={t('namePlaceholder')}
                      value={formData.name}
                      onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wide text-[#0D2B52] mb-2">{t('emailLabel')}</label>
                    <input
                      className="w-full bg-white border border-gray-200 focus:border-[#0F6E56] rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors"
                      type="email"
                      required
                      placeholder={t('emailPlaceholder')}
                      value={formData.email}
                      onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wide text-[#0D2B52] mb-2">{t('phoneLabel')}</label>
                    <input
                      className="w-full bg-white border border-gray-200 focus:border-[#0F6E56] rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors"
                      type="tel"
                      required
                      placeholder={t('phonePlaceholder')}
                      value={formData.phone}
                      onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wide text-[#0D2B52] mb-2">{t('companyLabel')}</label>
                    <input
                      className="w-full bg-white border border-gray-200 focus:border-[#0F6E56] rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors"
                      type="text"
                      required
                      placeholder={t('companyPlaceholder')}
                      value={formData.company}
                      onChange={(e) => setFormData((prev) => ({ ...prev, company: e.target.value }))}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wide text-[#0D2B52] mb-2">{t('officeLabel')}</label>
                    <select
                      className="w-full bg-white border border-gray-200 focus:border-[#0F6E56] rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors cursor-pointer appearance-none"
                      style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 24 24\' stroke=\'%230D2B52\'%3E%3Cpath stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'2\' d=\'M19 9l-7 7-7-7\'%3E%3C/path%3E%3C/svg%3E")', backgroundPosition: locale === 'ar' ? '16px center' : 'calc(100% - 16px) center', backgroundSize: '16px', backgroundRepeat: 'no-repeat' }}
                      value={formData.location}
                      onChange={handleFormLocationChange}
                    >
                      <option value="riyadh">{t('offices.riyadh')}</option>
                      <option value="dubai">{t('offices.dubai')}</option>
                      <option value="bangalore">{t('offices.bangalore')}</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wide text-[#0D2B52] mb-2">{t('queryLabel')}</label>
                    <select
                      className="w-full bg-white border border-gray-200 focus:border-[#0F6E56] rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors cursor-pointer appearance-none"
                      style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 24 24\' stroke=\'%230D2B52\'%3E%3Cpath stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'2\' d=\'M19 9l-7 7-7-7\'%3E%3C/path%3E%3C/svg%3E")', backgroundPosition: locale === 'ar' ? '16px center' : 'calc(100% - 16px) center', backgroundSize: '16px', backgroundRepeat: 'no-repeat' }}
                      value={formData.type}
                      onChange={(e) => setFormData((prev) => ({ ...prev, type: e.target.value }))}
                    >
                      <option value="sales">{t('queryTypes.sales')}</option>
                      <option value="support">{t('queryTypes.support')}</option>
                      <option value="partnership">{t('queryTypes.partnership')}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wide text-[#0D2B52] mb-2">{t('messageLabel')}</label>
                  <textarea
                    className="w-full bg-white border border-gray-200 focus:border-[#0F6E56] rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors resize-none"
                    rows={4}
                    required
                    placeholder={t('messagePlaceholder')}
                    value={formData.message}
                    onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                  />
                </div>

                <div className="flex items-start gap-3 mt-1 text-start">
                  <input
                    id="consent"
                    type="checkbox"
                    className="mt-1 cursor-pointer w-4 h-4 accent-[#0F6E56]"
                    required
                    checked={formData.consent}
                    onChange={(e) => setFormData((prev) => ({ ...prev, consent: e.target.checked }))}
                  />
                  <label htmlFor="consent" className="text-xs text-[#888780] leading-relaxed cursor-pointer select-none">
                    {t('consentLabel')}
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-primary justify-center w-full py-3.5 mt-2 transition-all hover:gap-3 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>{t('submitting')}</>
                  ) : (
                    <>
                      {t('submitBtn')}
                      <Send size={16} className="rtl-flip" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* Right Column: Maps & Location details */}
      <div className="lg:col-span-6 flex flex-col gap-6">
        <ScrollReveal direction="right" delay={150} className="flex-1 flex flex-col gap-6">
          {/* Map Viewer Card */}
          <div className="card bg-white shadow-lg rounded-3xl border border-gray-100 p-6 flex flex-col flex-1">
            {/* Location selector tabs */}
            <div className="flex bg-[#F5F7FA] p-1 rounded-xl mb-6">
              {offices.map((o) => (
                <button
                  key={o.id}
                  onClick={() => handleOfficeChange(o.id)}
                  className={`flex-1 py-2.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    activeOfficeId === o.id
                      ? 'bg-[#0D2B52] text-white shadow-sm'
                      : 'text-[#888780] hover:text-[#0D2B52]'
                  }`}
                >
                  <span className="text-[9px] px-1 py-0.5 rounded bg-white/10 text-white font-mono leading-none">{o.code}</span>
                  {t(`offices.${o.id}`).split(' ')[0]}
                </button>
              ))}
            </div>

            {/* Dynamic map viewport */}
            <div className="relative rounded-2xl overflow-hidden bg-gray-100 border border-gray-200 flex-1 min-h-[300px]">
              <iframe
                src={activeOffice.mapUrl}
                className="absolute inset-0 w-full h-full border-0"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`EMVIVE Office Location Map — ${activeOffice.id}`}
              />
            </div>

            {/* Active location contact details */}
            <div className="mt-6 border-t border-gray-100 pt-6 text-start">
              <h3 className="text-lg font-bold text-[#0D2B52] mb-4 flex items-center gap-2">
                <span className="text-[9px] px-1.5 py-0.5 rounded bg-navy/15 text-navy font-bold leading-none">{activeOffice.code}</span>
                {t('hqTitle', { city: t(`offices.${activeOffice.id}`) })}
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-3">
                  <div className="flex items-start gap-3 text-sm text-[#888780]">
                    <MapPin size={16} className="text-[#0F6E56] shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{t(`addresses.${activeOffice.id}`)}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-[#888780]">
                    <Clock size={16} className="text-[#0F6E56] shrink-0" />
                    <span>{t(`hours.${activeOffice.id}`)}</span>
                  </div>
                </div>
                <div className="flex flex-col gap-3">
                  <a
                    href={`tel:${activeOffice.phone.replace(/\s+/g, '')}`}
                    className="flex items-center gap-3 text-sm text-[#888780] hover:text-[#0F6E56] transition-colors"
                  >
                    <Phone size={16} className="text-[#0F6E56] shrink-0" />
                    <span>{activeOffice.phone}</span>
                  </a>
                  <a
                    href={`mailto:${activeOffice.email}`}
                    className="flex items-center gap-3 text-sm text-[#888780] hover:text-[#0F6E56] transition-colors"
                  >
                    <Mail size={16} className="text-[#0F6E56] shrink-0" />
                    <span>{activeOffice.email}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Direct Demo Booking Callout */}
          <div
            className="rounded-3xl p-6 text-center relative overflow-hidden shadow-md flex flex-col justify-center items-center"
            style={{ background: 'linear-gradient(135deg, #0a3d6b 0%, #0F6E56 100%)' }}
          >
            <p className="text-white font-semibold mb-1">{t('calloutTitle')}</p>
            <p className="text-[#C8CDD6] text-xs mb-4">{t('calloutSub')}</p>
            <Link href={localePath('/demo')} className="btn btn-amber py-2 px-6 rounded-xl text-xs">
              {t('calloutBtn')}
              <ArrowRight size={14} className="rtl-flip" />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
