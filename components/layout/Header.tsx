'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { Menu, X, ChevronDown, Globe } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';

const products = [
  { key: 'erp', href: '/products/erp', icon: '📊' },
  { key: 'workflow', href: '/products/workflow-automation', icon: '⚡' },
  { key: 'reporting', href: '/products/reporting', icon: '📈' },
  { key: 'hrPayroll', href: '/products/hr-payroll', icon: '👥' },
  { key: 'appBuilder', href: '/products/app-builder', icon: '🔧' },
];

const solutions = [
  { label: 'Saudi Arabia', href: '/solutions/saudi-arabia', flag: 'KSA' },
  { label: 'UAE / Dubai', href: '/solutions/uae-dubai', flag: 'UAE' },
  { label: 'India', href: '/solutions/india', flag: 'IND' },
  { label: 'Trading & Distribution', href: '/solutions/trading-distribution', flag: '🏭' },
  { label: 'Healthcare & Pharma', href: '/solutions/healthcare', flag: '🏥' },
  { label: 'Manufacturing', href: '/solutions/manufacturing', flag: '🏭' },
  { label: 'Retail & E-Commerce', href: '/solutions/retail', flag: '🛍️' },
];

const compareLinks = [
  { label: 'EMVIVE vs Zoho', href: '/compare/emvive-vs-zoho' },
  { label: 'EMVIVE vs Odoo', href: '/compare/emvive-vs-odoo' },
];

export function Header() {
  const t = useTranslations();
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState<string | null>(null);
  const isRtl = locale === 'ar';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleLocale = () => {
    const newLocale = locale === 'en' ? 'ar' : 'en';
    const segments = pathname.split('/').filter(Boolean); // remove empty strings
    // segments[0] is always the locale ('en' or 'ar')
    if (segments[0] === 'en' || segments[0] === 'ar') {
      segments[0] = newLocale;
    } else {
      segments.unshift(newLocale);
    }
    const newPath = '/' + segments.join('/');
    router.push(newPath);
  };

  // Always use /locale/path format to keep URLs consistent
  const localePath = (href: string) => `/${locale}${href}`;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-[#0D2B52]/95 backdrop-blur-md shadow-lg' : 'bg-[#0D2B52]'
        }`}
      >
        <nav className="container flex items-center gap-6 h-16 md:h-20">
          {/* Logo */}
          <Link href={localePath('/')} className="flex items-center gap-2.5 shrink-0">
            <div className="flex items-center gap-1">
              {/* E icon: 3-bar grid */}
              <div className="flex flex-col gap-0.5 w-5 h-4 justify-between">
                <div className="h-1 bg-[#0F6E56] rounded-sm w-full" />
                <div className="h-1 bg-[#0F6E56] rounded-sm w-3/4" />
                <div className="h-1 bg-[#0F6E56] rounded-sm w-full" />
              </div>
              <span
                className="text-white font-bold text-xl tracking-tight"
                style={{ fontFamily: 'var(--font-display)', letterSpacing: '-0.02em' }}
              >
                MVIVE
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1 flex-1">
            {/* Products mega */}
            <div
              className="relative group"
              onMouseEnter={() => setMegaOpen('products')}
              onMouseLeave={() => setMegaOpen(null)}
            >
              <button className="nav-link flex items-center gap-1 px-3 py-2 text-sm">
                {t('nav.products')}
                <ChevronDown size={14} className={`transition-transform ${megaOpen === 'products' ? 'rotate-180' : ''}`} />
              </button>
              <div className={`mega-menu ${megaOpen === 'products' ? 'open' : ''}`} style={{ minWidth: '600px' }}>
                <div className="grid grid-cols-2 gap-2">
                  {products.map((p) => (
                    <Link
                      key={p.key}
                      href={localePath(p.href)}
                      className="flex items-start gap-3 p-3 rounded-lg hover:bg-[#F5F7FA] transition-colors group/item"
                    >
                      <span className="text-2xl mt-0.5">{p.icon}</span>
                      <div>
                        <div className="font-semibold text-[#0D2B52] text-sm">{t(`products.${p.key}`)}</div>
                        <div className="text-xs text-[#888780] mt-0.5 leading-snug">{t(`products.${p.key}Desc`)}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Solutions */}
            <div
              className="relative group"
              onMouseEnter={() => setMegaOpen('solutions')}
              onMouseLeave={() => setMegaOpen(null)}
            >
              <button className="nav-link flex items-center gap-1 px-3 py-2 text-sm">
                {t('nav.solutions')}
                <ChevronDown size={14} className={`transition-transform ${megaOpen === 'solutions' ? 'rotate-180' : ''}`} />
              </button>
              <div className={`mega-menu ${megaOpen === 'solutions' ? 'open' : ''}`} style={{ minWidth: '320px' }}>
                <div className="flex flex-col gap-1">
                  {solutions.map((s) => {
                    const isCode = /^[A-Z]{3,4}$/.test(s.flag);
                    return (
                      <Link
                        key={s.href}
                        href={localePath(s.href)}
                        className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-[#F5F7FA] transition-colors"
                      >
                        {isCode ? (
                          <span className="text-[9px] font-bold px-1 py-0.5 rounded bg-navy/15 text-navy leading-none w-8 text-center shrink-0">
                            {s.flag}
                          </span>
                        ) : (
                          <span className="text-lg w-8 text-center shrink-0 flex items-center justify-center">
                            {s.flag}
                          </span>
                        )}
                        <span className="font-semibold text-[#0D2B52] text-sm">{s.label}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>

            <Link href={localePath('/pricing')} className="nav-link px-3 py-2 text-sm">{t('nav.pricing')}</Link>
            <Link href={localePath('/blog')} className="nav-link px-3 py-2 text-sm">{t('nav.resources')}</Link>
            {/* Company dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => setMegaOpen('company')}
              onMouseLeave={() => setMegaOpen(null)}
            >
              <button className="nav-link flex items-center gap-1 px-3 py-2 text-sm">
                {t('nav.company')}
                <ChevronDown size={14} className={`transition-transform ${megaOpen === 'company' ? 'rotate-180' : ''}`} />
              </button>
              <div className={`mega-menu ${megaOpen === 'company' ? 'open' : ''}`} style={{ minWidth: '280px' }}>
                <div className="flex flex-col gap-1">
                  {[{label:'About',href:'/about'},{label:'Blog',href:'/blog'},{label:'Careers',href:'/careers'},{label:'Contact',href:'/contact'}].map((l) => (
                    <Link key={l.href} href={localePath(l.href)} className="p-3 rounded-lg hover:bg-[#F5F7FA] text-[#0D2B52] font-medium text-sm transition-colors">
                      {l.label}
                    </Link>
                  ))}
                  <div className="border-t border-gray-100 my-1" />
                  <div className="text-xs text-[#888780] px-3 py-1 font-semibold uppercase tracking-wide">Compare</div>
                  {compareLinks.map((l) => (
                    <Link key={l.href} href={localePath(l.href)} className="p-3 rounded-lg hover:bg-[#F5F7FA] text-[#0D2B52] text-sm transition-colors">
                      {l.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right actions */}
          <div className="hidden lg:flex items-center gap-3 ms-auto">
            {/* Language switcher */}
            <div className="lang-switcher">
              <button
                className={`lang-btn ${locale === 'en' ? 'active' : ''}`}
                onClick={() => locale !== 'en' && toggleLocale()}
              >
                EN
              </button>
              <button
                className={`lang-btn ${locale === 'ar' ? 'active' : ''}`}
                onClick={() => locale !== 'ar' && toggleLocale()}
              >
                AR
              </button>
            </div>
            <Link href={localePath('/demo')} className="btn btn-amber btn-lg text-sm px-5 py-2.5">
              {t('nav.bookDemo')}
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden ms-auto text-white p-2"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
        </nav>
      </header>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer ${mobileOpen ? 'open' : ''}`}>
        <div className="mobile-drawer-overlay" onClick={() => setMobileOpen(false)} />
        <div className="mobile-drawer-panel">
          <div className="flex items-center justify-between mb-6">
            <span className="font-bold text-lg text-[#0D2B52]" style={{ fontFamily: 'var(--font-display)' }}>
              EMVIVE
            </span>
            <button onClick={() => setMobileOpen(false)} className="text-[#888780]">
              <X size={24} />
            </button>
          </div>

          <nav className="flex flex-col gap-1">
            {products.map((p) => (
              <Link
                key={p.key}
                href={localePath(p.href)}
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-[#F5F7FA] text-[#0D2B52] font-medium"
                onClick={() => setMobileOpen(false)}
              >
                <span>{p.icon}</span>
                {t(`products.${p.key}`)}
              </Link>
            ))}
            <div className="border-t border-gray-100 my-2" />
            <Link href={localePath('/pricing')} className="p-3 text-[#0D2B52] font-medium" onClick={() => setMobileOpen(false)}>
              {t('nav.pricing')}
            </Link>
            <Link href={localePath('/blog')} className="p-3 text-[#0D2B52] font-medium" onClick={() => setMobileOpen(false)}>
              {t('nav.resources')}
            </Link>
            <Link href={localePath('/about')} className="p-3 text-[#0D2B52] font-medium" onClick={() => setMobileOpen(false)}>
              {t('nav.company')}
            </Link>
          </nav>

          <div className="mt-6 flex flex-col gap-3">
            <button
              className="flex items-center gap-2 text-[#888780] font-medium"
              onClick={() => { toggleLocale(); setMobileOpen(false); }}
            >
              <Globe size={16} />
              {locale === 'en' ? 'العربية' : 'English'}
            </button>
            <Link href={localePath('/demo')} className="btn btn-amber w-full justify-center" onClick={() => setMobileOpen(false)}>
              {t('nav.bookDemo')}
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
