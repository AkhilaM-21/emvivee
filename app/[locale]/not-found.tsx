import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '404 — Page Not Found | EMVIVE',
};

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F5F7FA]">
      <div className="text-center max-w-lg mx-auto px-6">
        {/* Large 404 display */}
        <div
          className="text-9xl font-bold mb-4"
          style={{
            fontFamily: "'Syne', sans-serif",
            background: 'linear-gradient(135deg, #0D2B52, #0F6E56)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          404
        </div>
        <h1 className="text-[#0D2B52] text-2xl font-bold mb-3">Page not found</h1>
        <p className="text-[#888780] mb-8 leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or has been moved. Let&apos;s get you back on track.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link href="/" className="btn btn-primary">
            Back to Home
          </Link>
          <Link href="/products/erp" className="btn btn-ghost-dark">
            Explore ERP
          </Link>
          <Link href="/demo" className="btn btn-amber">
            Book a Demo
          </Link>
        </div>

        {/* Quick links */}
        <div className="mt-10 grid grid-cols-2 gap-3 text-sm text-[#0F6E56]">
          {[
            { label: 'ERP Software', href: '/products/erp' },
            { label: 'HR & Payroll', href: '/products/hr-payroll' },
            { label: 'Pricing', href: '/pricing' },
            { label: 'Blog', href: '/blog' },
            { label: 'Saudi Arabia', href: '/solutions/saudi-arabia' },
            { label: 'Contact', href: '/contact' },
          ].map((l) => (
            <Link key={l.href} href={l.href} className="hover:underline text-center py-2">
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
