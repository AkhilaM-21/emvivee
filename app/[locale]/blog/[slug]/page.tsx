import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Clock, Calendar, Share2 } from 'lucide-react';

// Mock article data — in production this would come from MDX/CMS
const articles: Record<string, {
  title: string;
  excerpt: string;
  category: string;
  readTime: number;
  date: string;
  author: string;
  content: string;
}> = {
  'best-erp-software-saudi-smes-2025': {
    title: 'Best ERP Software for Saudi SMEs in 2025',
    excerpt: 'A comprehensive guide to choosing cloud ERP for Saudi businesses.',
    category: 'ERP',
    readTime: 8,
    date: 'May 15, 2025',
    author: 'Ahmed Hassan',
    content: `
Cloud ERP adoption in Saudi Arabia is accelerating. With ZATCA Phase 2 now mandatory for most businesses and Vision 2030 pushing digital transformation, SMEs can no longer afford to run on spreadsheets and disconnected systems.

## What Makes a Good ERP for Saudi Arabia?

When evaluating ERP software for a Saudi business, there are 5 non-negotiables:

**1. ZATCA Phase 2 Compliance**
Any ERP you choose in 2025 must be certified for ZATCA Phase 2 e-invoicing. This means cryptographic stamping, QR codes on invoices, and direct API integration with the ZATCA portal. Ask your vendor for their ZATCA certification number.

**2. Arabic-First Interface**
Your finance team, warehouse staff, and HR managers likely work primarily in Arabic. An ERP with Arabic as a secondary, poorly translated afterthought will face adoption problems. Look for RTL-native design, not just an Arabic overlay.

**3. Multi-Currency and VAT**
Saudi businesses often transact in SAR, USD, and AED. Your ERP should handle multi-currency transactions, automatic VAT calculation (15%), and VAT return reporting natively.

**4. Local Support**
Time zones matter. When your payroll run fails at 9pm on a Wednesday before a long weekend, you need someone who picks up the phone in Riyadh or Dubai — not someone 8 time zones away.

**5. Fast Implementation**
Saudi SMEs can't afford 12-month ERP implementations. Look for vendors that offer pre-configured templates for Saudi businesses and promise go-live in under 6 weeks.

## Top 5 ERP Options for Saudi SMEs

| ERP | ZATCA Certified | Arabic-Native | Saudi Support | Avg. Implementation |
|-----|----------------|---------------|---------------|---------------------|
| EMVIVE | ✅ Phase 2 | ✅ Native | ✅ Riyadh/Dubai | 2–4 weeks |
| Odoo | ⚠️ Partner-dependent | ⚠️ Limited | ❌ Global only | 8–16 weeks |
| Zoho Books | ⚠️ Module required | ⚠️ Partial | ❌ Global only | 4–8 weeks |
| SAP B1 | ✅ Yes | ✅ Yes | ✅ Local partners | 16–24 weeks |
| Microsoft BC | ✅ Partner-dependent | ⚠️ Limited | ⚠️ Partner-dependent | 12–20 weeks |

## Conclusion

For Saudi SMEs that need to be ZATCA Phase 2 compliant, have an Arabic-first team, and want to avoid lengthy implementations, a purpose-built Middle East ERP is the right choice. Generic global ERP vendors can work, but they require significant customisation and local partner involvement that adds cost and time.

The best ERP for your business is one your team will actually use — in the language they work in, with the compliance features built in from day one.
    `,
  },
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string; locale: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = articles[slug];
  if (!article) return { title: 'Article Not Found' };
  return {
    title: `${article.title} — EMVIVE Blog`,
    description: article.excerpt,
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string; locale: string }> }) {
  const { slug, locale } = await params;
  const article = articles[slug] || articles['best-erp-software-saudi-smes-2025'];
  const localePath = (href: string) => locale === 'ar' ? `/ar${href}` : href;

  return (
    <>
      {/* Hero */}
      <section
        className="page-hero"
        style={{ background: 'linear-gradient(135deg, #0D2B52 0%, #0a3d6b 100%)' }}
      >
        <div className="container max-w-3xl">
          <Link href={localePath('/blog')} className="flex items-center gap-1 text-[#C8CDD6] text-sm mb-8 hover:text-white transition-colors">
            <ArrowLeft size={14} /> Back to Blog
          </Link>
          <span className="badge badge-teal mb-4">{article.category}</span>
          <h1 className="text-white">{article.title}</h1>
          <div className="flex items-center gap-4 mt-6 text-[#888780] text-sm">
            <span className="flex items-center gap-1"><Calendar size={12} /> {article.date}</span>
            <span className="flex items-center gap-1"><Clock size={12} /> {article.readTime} min read</span>
            <span>By {article.author}</span>
          </div>
        </div>
      </section>

      {/* Article body */}
      <section className="section-py bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-4 gap-12 max-w-5xl mx-auto">
            <div className="lg:col-span-3">
              <div
                className="prose-emvive"
                dangerouslySetInnerHTML={{
                  __html: article.content
                    .replace(/^## (.+)$/gm, '<h2>$1</h2>')
                    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
                    .replace(/^\*\*(.+)\*\*$/gm, '<strong>$1</strong>')
                    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
                    .replace(/\n\n/g, '</p><p>')
                    .replace(/^(<h[23]>)/, '$1')
                    .replace(/^(?!<h[23]>|<\/p>|<p>)(.+)$/gm, '<p>$1</p>')
                }}
              />

              {/* CTA inline */}
              <div
                className="mt-10 rounded-2xl p-8 text-white"
                style={{ background: 'linear-gradient(135deg, #0D2B52, #0F6E56)' }}
              >
                <h3 className="font-bold mb-2">Ready to switch to a ZATCA-ready ERP?</h3>
                <p className="text-[#C8CDD6] text-sm mb-4">See EMVIVE in a 30-minute personalised demo — no commitment required.</p>
                <Link href={localePath('/demo')} className="btn btn-amber">
                  Book a Free Demo
                </Link>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 flex flex-col gap-6">
                <div className="card">
                  <h4 className="font-bold text-[#0D2B52] text-sm mb-3">Share this article</h4>
                  <div className="flex gap-2">
                    {['LinkedIn', 'Twitter', 'Email'].map((s) => (
                      <button key={s} className="text-xs px-3 py-1.5 border border-gray-200 rounded-lg hover:border-[#0F6E56] hover:text-[#0F6E56] transition-colors">
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="card">
                  <h4 className="font-bold text-[#0D2B52] text-sm mb-3">Related Articles</h4>
                  <div className="flex flex-col gap-3">
                    <Link href={localePath('/blog/zatca-e-invoicing-compliance-guide')} className="text-sm text-[#0F6E56] hover:underline leading-snug">
                      ZATCA E-Invoicing Compliance Guide
                    </Link>
                    <Link href={localePath('/blog/erp-vs-spreadsheets')} className="text-sm text-[#0F6E56] hover:underline leading-snug">
                      ERP vs Spreadsheets: When to Switch
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
