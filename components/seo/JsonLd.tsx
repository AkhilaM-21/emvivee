// JSON-LD Structured Data component
// Usage: <JsonLd data={...} />

interface JsonLdProps {
  data: Record<string, unknown>;
}

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

// Pre-built schema generators
export const schemas = {
  organization: {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'EMVIVE',
    url: 'https://emvive.com',
    logo: 'https://emvive.com/logo.png',
    description: 'Cloud ERP for Saudi Arabia and UAE — ZATCA-compliant, Arabic-first.',
    sameAs: [
      'https://www.linkedin.com/company/emvive',
      'https://twitter.com/emvive',
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: '+966-11-xxx-xxxx',
        contactType: 'sales',
        areaServed: 'SA',
        availableLanguage: ['Arabic', 'English'],
      },
      {
        '@type': 'ContactPoint',
        telephone: '+971-4-xxx-xxxx',
        contactType: 'sales',
        areaServed: 'AE',
        availableLanguage: ['Arabic', 'English'],
      },
    ],
  },

  softwareProduct: (name: string, description: string, category: string) => ({
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name,
    description,
    applicationCategory: category,
    operatingSystem: 'Web, iOS, Android',
    offers: {
      '@type': 'AggregateOffer',
      lowPrice: '299',
      highPrice: '5000',
      priceCurrency: 'SAR',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      reviewCount: '94',
    },
  }),

  faqPage: (items: { q: string; a: string }[]) => ({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: a,
      },
    })),
  }),

  breadcrumb: (items: { name: string; url: string }[]) => ({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  }),

  blogPost: (title: string, description: string, date: string, author: string, url: string) => ({
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description,
    datePublished: date,
    author: {
      '@type': 'Person',
      name: author,
    },
    publisher: {
      '@type': 'Organization',
      name: 'EMVIVE',
      logo: {
        '@type': 'ImageObject',
        url: 'https://emvive.com/logo.png',
      },
    },
    mainEntityOfPage: url,
  }),
};
