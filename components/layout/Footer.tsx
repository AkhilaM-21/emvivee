'use client';

import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';

const footerLinks = {
  products: [
    { key: 'products.erp', href: '/products/erp' },
    { key: 'products.workflow', href: '/products/workflow-automation' },
    { key: 'products.reporting', href: '/products/reporting' },
    { key: 'products.hrPayroll', href: '/products/hr-payroll' },
    { key: 'products.appBuilder', href: '/products/app-builder' },
  ],
  solutions: [
    { key: 'footer.saudi', href: '/solutions/saudi-arabia' },
    { key: 'footer.uae', href: '/solutions/uae-dubai' },
    { key: 'footer.trading', href: '/solutions/trading-distribution' },
    { key: 'nav.pricing', href: '/pricing' },
  ],
  company: [
    { key: 'footer.about', href: '/about' },
    { key: 'footer.blog', href: '/blog' },
    { key: 'footer.careers', href: '/careers' },
    { key: 'footer.contact', href: '/contact' },
  ],
  legal: [
    { key: 'footer.privacy', href: '/privacy' },
    { key: 'footer.terms', href: '/terms' },
    { key: 'footer.cookies', href: '/cookies' },
  ],
};

const regions = [
  { name: 'Saudi Arabia', code: 'KSA' },
  { name: 'UAE', code: 'UAE' },
  { name: 'India', code: 'IND' },
  { name: 'USA', code: 'USA' },
];

export function Footer() {
  const t = useTranslations();
  const locale = useLocale();
  const localePath = (href: string) => `/${locale}${href}`;

  return (
    <footer className="bg-navy text-white">
      <div className="container section-py">
        {/* Top grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-16">
          {/* Brand column */}
          <div className="lg:col-span-2">
            {/* Logo */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex flex-col gap-0.5 w-5 h-4 justify-between">
                <div className="h-1 bg-[#0F6E56] rounded-sm w-full" />
                <div className="h-1 bg-[#0F6E56] rounded-sm w-3/4" />
                <div className="h-1 bg-[#0F6E56] rounded-sm w-full" />
              </div>
              <span className="font-bold text-xl" style={{ fontFamily: 'var(--font-display)' }}>MVIVE</span>
            </div>
            <p className="text-[#C8CDD6] text-sm leading-relaxed mb-6 max-w-xs">
              {t('footer.tagline')}
            </p>
            {/* Region badges */}
            <div className="flex flex-wrap gap-2">
              {regions.map((r) => (
                <span key={r.name} className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs text-[#C8CDD6] border border-white/10 bg-white/5">
                  <span className="text-[9px] font-bold px-1 py-0.5 rounded bg-white/10 text-white leading-none">{r.code}</span>
                  {r.name}
                </span>
              ))}
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#888780] mb-4">
              {t('footer.products')}
            </h4>
            <ul className="flex flex-col gap-2.5">
              {footerLinks.products.map((l) => (
                <li key={l.href}>
                  <Link
                    href={localePath(l.href)}
                    className="text-sm text-[#C8CDD6] hover:text-white transition-colors"
                  >
                    {t(l.key as any)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#888780] mb-4">
              {t('footer.solutions')}
            </h4>
            <ul className="flex flex-col gap-2.5">
              {footerLinks.solutions.map((l) => (
                <li key={l.href}>
                  <Link
                    href={localePath(l.href)}
                    className="text-sm text-[#C8CDD6] hover:text-white transition-colors"
                  >
                    {t(l.key as any)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company + Legal */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#888780] mb-4">
              {t('footer.company')}
            </h4>
            <ul className="flex flex-col gap-2.5 mb-6">
              {footerLinks.company.map((l) => (
                <li key={l.href}>
                  <Link
                    href={localePath(l.href)}
                    className="text-sm text-[#C8CDD6] hover:text-white transition-colors"
                  >
                    {t(l.key as any)}
                  </Link>
                </li>
              ))}
            </ul>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#888780] mb-4">
              {t('footer.legal')}
            </h4>
            <ul className="flex flex-col gap-2.5">
              {footerLinks.legal.map((l) => (
                <li key={l.href}>
                  <Link
                    href={localePath(l.href)}
                    className="text-sm text-[#C8CDD6] hover:text-white transition-colors"
                  >
                    {t(l.key as any)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#888780]">
            © {new Date().getFullYear()} EMVIVE Technologies. {t('footer.rights')}
          </p>
          <p className="text-xs text-[#888780] flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#0F6E56] inline-block animate-pulse" />
            {t('footer.madeIn')}
          </p>
        </div>
      </div>
    </footer>
  );
}
