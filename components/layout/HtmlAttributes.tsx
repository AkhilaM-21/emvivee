'use client';

import { useEffect } from 'react';

/**
 * Sets `lang` and `dir` attributes on <html> based on the active locale.
 * Used inside the locale layout (which cannot contain <html> tag in Next.js 16).
 */
export function HtmlAttributes({ locale }: { locale: string }) {
  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute('lang', locale);
    html.setAttribute('dir', locale === 'ar' ? 'rtl' : 'ltr');
  }, [locale]);

  return null;
}
