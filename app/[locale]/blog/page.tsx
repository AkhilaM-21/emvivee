import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Clock, Calendar } from 'lucide-react';

export const metadata: Metadata = {
  title: 'ERP & HR Insights for Middle East Businesses — EMVIVE Blog',
  description: 'Expert guides on ERP, payroll, ZATCA compliance, and workflow automation for Saudi Arabia and UAE businesses.',
};

const articles = [
  {
    slug: 'best-erp-software-saudi-smes-2025',
    title: 'Best ERP Software for Saudi SMEs in 2025',
    excerpt: 'A comprehensive guide to choosing cloud ERP for Saudi businesses — covering ZATCA compliance, Arabic UI, and total cost of ownership.',
    category: 'ERP',
    readTime: 8,
    date: 'May 15, 2025',
    emoji: '📊',
    color: '#0F6E56',
  },
  {
    slug: 'zatca-e-invoicing-compliance-guide',
    title: 'ZATCA E-Invoicing Compliance: What Every Saudi Business Needs to Know',
    excerpt: 'Phase 2 of ZATCA e-invoicing is live. This guide explains what you need, common mistakes, and how your ERP should handle it automatically.',
    category: 'Compliance',
    readTime: 10,
    date: 'May 8, 2025',
    emoji: '📋',
    color: '#D85A30',
  },
  {
    slug: 'hr-payroll-software-uae',
    title: 'How to Choose HR and Payroll Software in the UAE',
    excerpt: 'WPS compliance, multi-nationality payroll, and end-of-service gratuity — what UAE businesses must check before buying HR software.',
    category: 'HR & Payroll',
    readTime: 7,
    date: 'April 28, 2025',
    emoji: '👥',
    color: '#378ADD',
  },
  {
    slug: 'erp-vs-spreadsheets',
    title: 'ERP vs Spreadsheets: When to Make the Switch',
    excerpt: 'Still running your business on Excel? Here are the 7 signs your business has outgrown spreadsheets and needs a proper ERP system.',
    category: 'Strategy',
    readTime: 6,
    date: 'April 15, 2025',
    emoji: '📈',
    color: '#EF9F27',
  },
  {
    slug: 'workflow-automation-trading-dubai',
    title: 'Workflow Automation for Trading Companies in Dubai',
    excerpt: 'How UAE trading businesses are automating PO approvals, warehouse transfers, and customer follow-ups to scale without adding headcount.',
    category: 'Workflow',
    readTime: 9,
    date: 'April 5, 2025',
    emoji: '⚡',
    color: '#0D2B52',
  },
  {
    slug: 'what-is-reporting-dashboard',
    title: 'What is a Reporting Dashboard and Why Your GM Needs One',
    excerpt: 'A business reporting dashboard brings all your KPIs into one screen. Here\'s why every operations manager should have one — and what to look for.',
    category: 'Reporting',
    readTime: 5,
    date: 'March 25, 2025',
    emoji: '🔍',
    color: '#888780',
  },
];

export default function BlogPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="page-hero text-center"
        style={{ background: 'linear-gradient(135deg, #0D2B52 0%, #0F6E56 100%)' }}
      >
        <div className="container">
          <span className="eyebrow text-[#1D9E75]">Knowledge Base</span>
          <h1 className="mt-4 text-white">Insights & Resources</h1>
          <p className="mt-4 text-[#C8CDD6] text-lg max-w-lg mx-auto">
            Expert guidance on ERP, HR, compliance, and automation for Middle East businesses.
          </p>
        </div>
      </section>

      {/* Featured article */}
      <section className="section-py bg-white">
        <div className="container">
          <div className="text-center mb-4">
            <span className="badge badge-amber">Featured Article</span>
          </div>
          <div className="card max-w-3xl mx-auto group hover:border-[#0F6E56]/30 transition-colors">
            <div className="flex items-start gap-5">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0"
                style={{ background: `${articles[0].color}10` }}
              >
                {articles[0].emoji}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <span className="badge badge-teal text-xs">{articles[0].category}</span>
                  <span className="text-[#888780] text-xs flex items-center gap-1">
                    <Clock size={12} /> {articles[0].readTime} min read
                  </span>
                </div>
                <h2 className="text-[#0D2B52] text-xl mb-2">{articles[0].title}</h2>
                <p className="text-[#888780] text-sm leading-relaxed mb-4">{articles[0].excerpt}</p>
                <Link
                  href={`/blog/${articles[0].slug}`}
                  className="flex items-center gap-1 text-sm font-semibold text-[#0F6E56] group-hover:gap-2 transition-all"
                >
                  Read Article <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>

          {/* Article grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
            {articles.slice(1).map((article) => (
              <Link
                key={article.slug}
                href={`/blog/${article.slug}`}
                className="card group flex flex-col gap-4 cursor-pointer"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                  style={{ background: `${article.color}10` }}
                >
                  {article.emoji}
                </div>

                <div className="flex items-center gap-2">
                  <span className="badge badge-navy text-xs">{article.category}</span>
                  <span className="text-[#888780] text-xs flex items-center gap-1">
                    <Clock size={10} /> {article.readTime} min
                  </span>
                </div>

                <div className="flex-1">
                  <h3 className="font-semibold text-[#0D2B52] mb-2 leading-snug">{article.title}</h3>
                  <p className="text-sm text-[#888780] leading-relaxed line-clamp-3">{article.excerpt}</p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                  <span className="text-xs text-[#888780] flex items-center gap-1">
                    <Calendar size={10} /> {article.date}
                  </span>
                  <span className="text-xs font-semibold text-[#0F6E56] flex items-center gap-0.5 group-hover:gap-1 transition-all">
                    Read <ArrowRight size={10} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-[#F5F7FA]">
        <div className="container max-w-lg text-center">
          <h3 className="text-[#0D2B52] font-bold text-xl mb-2">Get ERP insights in your inbox</h3>
          <p className="text-[#888780] text-sm mb-6">Monthly digest of compliance updates, product news, and best practices for Middle East businesses.</p>
          <div className="flex gap-2">
            <input className="form-input flex-1" type="email" placeholder="your@company.com" />
            <button className="btn btn-primary whitespace-nowrap">Subscribe</button>
          </div>
        </div>
      </section>
    </>
  );
}
