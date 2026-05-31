import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service — EMVIVE',
  description: 'EMVIVE Terms of Service — subscription terms, acceptable use, liability, and governing law for Saudi Arabia and UAE customers.',
};

const sections = [
  {
    title: '1. Agreement',
    content: `These Terms of Service ("Terms") govern your use of the EMVIVE platform and services provided by EMVIVE Technologies ("EMVIVE", "we", "us"). By subscribing to or using the EMVIVE platform, you agree to these Terms. If you are entering into these Terms on behalf of a company, you represent that you have authority to bind that company.`,
  },
  {
    title: '2. Subscription and Billing',
    content: `EMVIVE offers monthly and annual subscription plans. Billing begins on your subscription start date and renews automatically unless cancelled. Annual plans are non-refundable after 14 days. Monthly plans can be cancelled at any time; the service continues until the end of the billing period. All prices are exclusive of VAT unless otherwise stated.`,
  },
  {
    title: '3. Acceptable Use',
    content: `You may use EMVIVE only for lawful business purposes and in accordance with applicable Saudi, UAE, and international laws. You must not: attempt to gain unauthorized access to other accounts or systems; use the platform to store illegal content; reverse engineer or copy the platform; or resell the platform without a written reseller agreement.`,
  },
  {
    title: '4. Data Ownership',
    content: `You own your business data. EMVIVE stores and processes your data on your behalf as a data processor. We will not access your data except to provide the service, perform maintenance, comply with legal obligations, or as directed by you. On termination, we provide a data export within 30 days.`,
  },
  {
    title: '5. ZATCA and Compliance Tools',
    content: `EMVIVE provides tools designed to facilitate ZATCA Phase 2 compliance. However, you remain responsible for the accuracy of invoicing data, timely submission, and compliance with ZATCA regulations. EMVIVE is not a licensed tax advisor. Consult a qualified Saudi tax professional for advice specific to your situation.`,
  },
  {
    title: '6. Uptime and Service Level',
    content: `EMVIVE targets 99.9% monthly uptime for Growth and Enterprise plans. Planned maintenance is excluded. In the event of an outage exceeding 1% in any calendar month, you are entitled to a service credit of 5% of that month's subscription fee per 1% of downtime, up to a maximum of 30% of the monthly fee. Credits are applied to future billing only.`,
  },
  {
    title: '7. Limitation of Liability',
    content: `To the maximum extent permitted by applicable law, EMVIVE's total liability to you for any claim arising under these Terms is limited to the fees you paid in the 3 months preceding the claim. EMVIVE is not liable for indirect, incidental, consequential, or punitive damages.`,
  },
  {
    title: '8. Governing Law',
    content: `For customers in Saudi Arabia: these Terms are governed by the laws of the Kingdom of Saudi Arabia. Disputes are subject to the jurisdiction of the Saudi courts in Riyadh. For customers in UAE: these Terms are governed by the laws of the UAE. Disputes are subject to the jurisdiction of the Dubai courts.`,
  },
  {
    title: '9. Changes to Terms',
    content: `We may modify these Terms from time to time. We will provide 30 days' notice of material changes by email. Continued use of the platform after notice constitutes acceptance of the updated Terms.`,
  },
  {
    title: '10. Contact',
    content: `For questions about these Terms, contact legal@emvive.com or write to: EMVIVE Technologies, King Fahd District, Riyadh 11564, Saudi Arabia.`,
  },
];

export default function TermsPage() {
  return (
    <section className="page-hero bg-white">
      <div className="container max-w-3xl">
        <h1 className="text-[#0D2B52] mb-2">Terms of Service</h1>
        <p className="text-[#888780] text-sm mb-10">Last updated: 1 May 2025 · Effective: 1 June 2025</p>

        <div className="flex flex-col gap-8">
          {sections.map((s) => (
            <div key={s.title}>
              <h2 className="text-[#0D2B52] text-lg font-semibold mb-3">{s.title}</h2>
              <p className="text-[#374151] text-sm leading-relaxed">{s.content}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
