import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy — EMVIVE',
  description: 'EMVIVE Privacy Policy — how we collect, use, and protect your personal data.',
};

const sections = [
  {
    title: '1. Information We Collect',
    content: `We collect information you provide directly (such as name, email, company, and phone number when you sign up, request a demo, or contact us) and information collected automatically (such as IP address, browser type, pages visited, and device information through cookies and analytics tools).`,
  },
  {
    title: '2. How We Use Your Information',
    content: `We use the information we collect to: provide and improve our ERP platform and services; communicate with you about your account, demos, and product updates; send marketing communications where you have consented; comply with legal obligations (including ZATCA reporting requirements); and detect and prevent fraud or abuse.`,
  },
  {
    title: '3. Data Storage and Security',
    content: `Your data is stored on AWS infrastructure in the Middle East (Bahrain and UAE regions). We implement ISO 27001-aligned security controls including encryption at rest (AES-256), encryption in transit (TLS 1.3), multi-factor authentication, and role-based access controls. We conduct regular security audits.`,
  },
  {
    title: '4. Data Sharing',
    content: `We do not sell your personal data. We may share data with: service providers who help us deliver the platform (such as AWS, email delivery providers); professional advisors (lawyers, accountants) under confidentiality obligations; and regulatory authorities where required by law (such as ZATCA, SAMA, or court orders).`,
  },
  {
    title: '5. Your Rights',
    content: `Depending on your location, you may have rights to: access your personal data; correct inaccurate data; delete your data ("right to be forgotten"); data portability; withdraw consent for marketing. To exercise your rights, contact privacy@emvive.com. We respond within 30 days.`,
  },
  {
    title: '6. Cookies',
    content: `We use essential cookies (required for the platform to function), analytics cookies (to understand how users interact with our website, using anonymised data), and optional marketing cookies (to show relevant ads). You can manage cookie preferences in our cookie banner or by emailing privacy@emvive.com.`,
  },
  {
    title: '7. Saudi Arabia Data Regulations',
    content: `EMVIVE complies with the Saudi Personal Data Protection Law (PDPL), issued under Royal Decree No. M/19. This includes notifying you of data collection purposes, obtaining consent for sensitive data processing, and honoring data subject rights as defined in the PDPL.`,
  },
  {
    title: '8. UAE Data Regulations',
    content: `For UAE customers, EMVIVE complies with the UAE Federal Decree-Law No. 45 of 2021 on Personal Data Protection (PDPL UAE) and relevant DIFC / ADGM data protection regulations where applicable.`,
  },
  {
    title: '9. Changes to This Policy',
    content: `We may update this Privacy Policy from time to time. We will notify you of material changes by email or by posting a notice in your EMVIVE dashboard. Continued use of the platform after changes constitutes acceptance.`,
  },
  {
    title: '10. Contact',
    content: `For privacy questions, data subject requests, or concerns, contact our Data Protection Officer at: privacy@emvive.com. Postal address: EMVIVE Technologies, King Fahd District, Riyadh 11564, Saudi Arabia.`,
  },
];

export default function PrivacyPolicyPage() {
  return (
    <section className="page-hero bg-white">
      <div className="container max-w-3xl">
        <h1 className="text-[#0D2B52] mb-2">Privacy Policy</h1>
        <p className="text-[#888780] text-sm mb-10">Last updated: 1 May 2025</p>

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
