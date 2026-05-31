import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { ContactForm } from '@/components/sections/ContactForm';

interface PageProps {
  params: Promise<{ locale: string }> | { locale: string };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = typeof params === 'object' && 'then' in params ? await params : params;
  const locale = resolvedParams?.locale || 'en';
  const t = await getTranslations({ locale, namespace: 'contact' });
  return {
    title: t('metadata.title'),
    description: t('metadata.description'),
  };
}

export default async function ContactPage({ params }: PageProps) {
  const resolvedParams = typeof params === 'object' && 'then' in params ? await params : params;
  const locale = resolvedParams?.locale || 'en';
  const t = await getTranslations({ locale, namespace: 'contact' });

  return (
    <>
      {/* Header */}
      <section
        className="relative page-hero overflow-x-hidden"
        style={{ background: 'linear-gradient(135deg, #0D2B52 0%, #0c203b 50%, #05162a 100%)' }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 60% 50% at 70% 50%, rgba(15,110,86,0.15) 0%, transparent 70%)' }}
        />
        <div className="container relative z-10 text-center max-w-3xl">
          <ScrollReveal direction="none">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest mb-5 px-3 py-1.5 rounded-full" style={{ background: 'rgba(15,110,86,0.2)', color: '#1D9E75', border: '1px solid rgba(15,110,86,0.3)' }}>
              <span className="w-1.5 h-1.5 rounded-full bg-[#1D9E75] animate-pulse" />
              {t('tag')}
            </span>
            <h1 className="text-white mt-2 mb-6 font-bold leading-tight">
              {t('title')}
            </h1>
            <p className="text-[#C8CDD6] text-xl leading-relaxed">
              {t('subtitle')}
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Main Content Column Layout */}
      <section className="section-py bg-[#F5F7FA]">
        <div className="container">
          <ContactForm />
        </div>
      </section>
    </>
  );
}
