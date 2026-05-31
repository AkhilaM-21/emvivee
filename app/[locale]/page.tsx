import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import { HeroSection } from '@/components/sections/HeroSection';
import { LogoStrip } from '@/components/sections/LogoStrip';
import { ProductsGrid } from '@/components/sections/ProductsGrid';
import { PersonaTabs } from '@/components/sections/PersonaTabs';
import { StatCounter } from '@/components/sections/StatCounter';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { CTABanner } from '@/components/sections/CTABanner';
import { PainSolutionSection } from '@/components/sections/PainSolutionSection';
import { RegionalBadges } from '@/components/sections/RegionalBadges';
import { ProductTour } from '@/components/sections/ProductTour';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { TrustBar } from '@/components/sections/TrustBar';
import { JsonLd, schemas } from '@/components/seo/JsonLd';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  await getTranslations({ locale, namespace: 'home' });
  return {
    title: 'Cloud ERP for Saudi Arabia & UAE | EMVIVE',
    description: 'ERP, HR, workflows, reporting and app building in one Arabic-ready cloud. ZATCA-compliant. Trusted by 100+ companies in Saudi Arabia, UAE & India.',
    alternates: {
      canonical: locale === 'ar' ? 'https://emvive.com/ar' : 'https://emvive.com',
      languages: {
        'en': 'https://emvive.com',
        'ar': 'https://emvive.com/ar',
      },
    },
  };
}

export default function HomePage() {
  return (
    <>
      {/* Organization structured data */}
      <JsonLd data={schemas.organization} />
      <JsonLd data={schemas.softwareProduct(
        'EMVIVE Cloud ERP',
        'Cloud ERP for Saudi Arabia and UAE — ZATCA Phase 2 certified, Arabic-first.',
        'BusinessApplication'
      )} />

      <HeroSection />
      <TrustBar />
      <LogoStrip />
      <PainSolutionSection />
      <ProductsGrid />
      <ProductTour />
      <StatCounter />
      <HowItWorks />
      <PersonaTabs />
      <RegionalBadges />
      <TestimonialsSection />
      <CTABanner />
    </>
  );
}
