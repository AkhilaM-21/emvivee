import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://emvive.com';
  const locales = ['en', 'ar'];

  const pages = [
    { path: '', priority: 1.0, changeFrequency: 'weekly' as const },
    { path: '/products/erp', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/products/hr-payroll', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/products/workflow-automation', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/products/reporting', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/products/app-builder', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/pricing', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/demo', priority: 1.0, changeFrequency: 'monthly' as const },
    { path: '/about', priority: 0.7, changeFrequency: 'monthly' as const },
    { path: '/contact', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/blog', priority: 0.8, changeFrequency: 'daily' as const },
    { path: '/careers', priority: 0.6, changeFrequency: 'weekly' as const },
    { path: '/solutions/saudi-arabia', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/solutions/uae-dubai', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/solutions/trading-distribution', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/solutions/healthcare', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/solutions/manufacturing', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/solutions/retail', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/compare/emvive-vs-zoho', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/compare/emvive-vs-odoo', priority: 0.8, changeFrequency: 'monthly' as const },
    // Blog articles
    { path: '/blog/best-erp-software-saudi-smes-2025', priority: 0.7, changeFrequency: 'monthly' as const },
    { path: '/blog/zatca-e-invoicing-compliance-guide', priority: 0.7, changeFrequency: 'monthly' as const },
    { path: '/blog/hr-payroll-software-uae', priority: 0.7, changeFrequency: 'monthly' as const },
    { path: '/blog/erp-vs-spreadsheets', priority: 0.7, changeFrequency: 'monthly' as const },
    { path: '/blog/workflow-automation-trading-dubai', priority: 0.7, changeFrequency: 'monthly' as const },
    { path: '/blog/what-is-reporting-dashboard', priority: 0.7, changeFrequency: 'monthly' as const },
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const page of pages) {
      entries.push({
        url: `${baseUrl}/${locale}${page.path}`,
        lastModified: new Date(),
        changeFrequency: page.changeFrequency,
        priority: page.priority,
        alternates: {
          languages: {
            en: `${baseUrl}/en${page.path}`,
            ar: `${baseUrl}/ar${page.path}`,
          },
        },
      });
    }
  }

  return entries;
}
