import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, MapPin, Clock } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Careers at EMVIVE — Join the ERP Team for the Middle East',
  description: 'Work at EMVIVE — the cloud ERP platform built for Saudi Arabia and UAE. Open roles in engineering, product, sales, and customer success.',
};

const roles = [
  {
    title: 'Senior Full-Stack Engineer',
    type: 'Full-time',
    location: 'Riyadh or Remote (MENA)',
    team: '⚙️ Engineering',
    desc: 'Build and maintain core ERP modules. Next.js, Node.js, PostgreSQL, and AWS. Arabic language support experience a plus.',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'AWS'],
  },
  {
    title: 'Product Manager — ERP',
    type: 'Full-time',
    location: 'Riyadh, Saudi Arabia',
    team: '🎯 Product',
    desc: 'Own the ERP product roadmap. Work with customers in KSA and UAE to prioritise features, write PRDs, and drive delivery.',
    tags: ['ERP', 'B2B SaaS', 'Arabic market'],
  },
  {
    title: 'Enterprise Sales Manager — KSA',
    type: 'Full-time',
    location: 'Riyadh, Saudi Arabia',
    team: '💼 Sales',
    desc: 'Own the enterprise pipeline in Saudi Arabia. Manage complex sales cycles with CFOs and operations directors.',
    tags: ['B2B SaaS', 'ERP sales', 'Arabic'],
  },
  {
    title: 'Customer Success Manager — UAE',
    type: 'Full-time',
    location: 'Dubai, UAE',
    team: '🤝 Customer Success',
    desc: 'Drive adoption and expansion among UAE customers. Own NPS, upsells, and quarterly business reviews.',
    tags: ['Customer Success', 'SaaS', 'Arabic + English'],
  },
  {
    title: 'Frontend Engineer (React)',
    type: 'Full-time',
    location: 'Remote (MENA)',
    team: '⚙️ Engineering',
    desc: 'Build beautiful, RTL-ready React components for the EMVIVE dashboard. Strong attention to detail and Arabic UI experience.',
    tags: ['React', 'TypeScript', 'Tailwind', 'RTL'],
  },
  {
    title: 'Arabic Content & SEO Writer',
    type: 'Part-time / Freelance',
    location: 'Remote',
    team: '📝 Marketing',
    desc: 'Write SEO-optimised Arabic content for the EMVIVE blog and website. Deep knowledge of ERP, accounting, or HR topics preferred.',
    tags: ['Arabic writing', 'SEO', 'ERP content'],
  },
];

const perks = [
  { icon: '🌍', text: 'Remote-friendly across MENA' },
  { icon: '📚', text: 'SAR 5,000/yr learning budget' },
  { icon: '🏥', text: 'Private health insurance' },
  { icon: '💰', text: 'Competitive salary + equity' },
  { icon: '⚡', text: 'Fast-growing startup energy' },
  { icon: '🎯', text: 'Product with real market impact' },
];

export default function CareersPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="page-hero text-center"
        style={{ background: 'linear-gradient(135deg, #0D2B52 0%, #0F6E56 100%)' }}
      >
        <div className="container max-w-3xl">
          <span className="eyebrow text-[#1D9E75]">Careers</span>
          <h1 className="mt-4 text-white">
            Build the future of business software for the Arab world.
          </h1>
          <p className="mt-6 text-[#C8CDD6] text-lg">
            We&apos;re a team of ERP experts, Arabic-first designers, and software engineers — working together to make great software accessible to every Middle East business.
          </p>
        </div>
      </section>

      {/* Perks */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="container">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-center">
            {perks.map((p) => (
              <div key={p.text} className="flex flex-col items-center gap-2">
                <span className="text-3xl">{p.icon}</span>
                <span className="text-xs text-[#374151] font-medium leading-tight">{p.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open roles */}
      <section className="section-py bg-[#F5F7FA]">
        <div className="container">
          <div className="text-center mb-12">
            <span className="eyebrow">Open Roles</span>
            <h2 className="mt-4 text-[#0D2B52]">{roles.length} open positions</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-5 max-w-4xl mx-auto">
            {roles.map((role) => (
              <div key={role.title} className="card flex flex-col gap-4">
                <div>
                  <div className="text-xs text-[#888780] mb-1">{role.team}</div>
                  <h3 className="font-bold text-[#0D2B52] mb-2">{role.title}</h3>
                  <p className="text-sm text-[#888780] leading-relaxed">{role.desc}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {role.tags.map((tag) => (
                    <span key={tag} className="px-2.5 py-1 rounded-full text-xs font-medium bg-[#F5F7FA] text-[#374151] border border-gray-200">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-xs text-[#888780] flex items-center gap-1">
                      <MapPin size={10} /> {role.location}
                    </span>
                    <span className="text-xs text-[#888780] flex items-center gap-1">
                      <Clock size={10} /> {role.type}
                    </span>
                  </div>
                  <Link
                    href={`/contact?role=${encodeURIComponent(role.title)}`}
                    className="btn btn-primary text-sm px-4 py-2"
                  >
                    Apply <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* No match CTA */}
      <section className="py-16 bg-white">
        <div className="container max-w-xl text-center">
          <h3 className="text-[#0D2B52] font-bold text-xl mb-2">Don&apos;t see your role?</h3>
          <p className="text-[#888780] text-sm mb-6">
            We&apos;re always looking for exceptional people. Send us your CV and tell us how you&apos;d contribute.
          </p>
          <Link href="/contact" className="btn btn-primary">
            Send a Speculative Application <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
