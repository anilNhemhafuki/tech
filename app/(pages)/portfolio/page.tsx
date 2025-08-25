// app/(pages)/portfolio/page.tsx
// ✅ No 'use client' — this is a Server Component

import Portfolios from '@/components/Portfolios';
import { Metadata } from 'next';

// ✅ Modern Next.js Metadata (Server-Only)
export const metadata: Metadata = {
  title: 'Portfolio | M.A.P. Tech – Web & Software Development Nepal',
  description:
    'Explore M.A.P. Tech’s portfolio of successful web development, software solutions, and digital marketing projects. Trusted by startups, enterprises, and government partners across Nepal.',
  keywords: [
    'web development Nepal',
    'software company Nepal',
    'M.A.P. Tech portfolio',
    'digital solutions Nepal',
    'IT projects Nepal',
    'custom software Nepal',
  ],
  alternates: {
    canonical: 'https://maptechnepal.com/portfolio',
  },
  openGraph: {
    title: 'Our Work – M.A.P. Tech Portfolio',
    description:
      'Discover how we empower businesses with innovative technology solutions across Nepal.',
    url: 'https://maptechnepal.com/portfolio',
    type: 'website',
    siteName: 'M.A.P. Tech Pvt. Ltd.',
    locale: 'en_NP',
    images: [
      {
        url: 'https://maptechnepal.com/og-portfolio.webp',
        width: 1200,
        height: 630,
        alt: 'M.A.P. Tech Portfolio – Web & Software Development',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Our Work – M.A.P. Tech Portfolio',
    description:
      'Cutting-edge web and software solutions built for real impact in Nepal.',
    images: ['https://maptechnepal.com/og-portfolio.webp'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: '/Site_Logo.webp',
    apple: '/apple-touch-icon.png',
  },
  themeColor: '#3b82f6',
};

// ✅ Server Component — no 'use client'
const PortfolioPage = () => {
  const siteUrl = 'https://maptechnepal.com';

  // ✅ Structured Data (JSON-LD)
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'M.A.P. Tech Pvt. Ltd.',
    url: siteUrl,
    logo: `${siteUrl}/Site_Logo.webp`,
    description:
      'Leading technology company in Nepal providing web development, software solutions, and digital marketing services.',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'NP',
      addressLocality: 'Bhaktapur',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+977-9745673009',
      contactType: 'Customer Service',
    },
  };

  const portfolioSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Portfolio - M.A.P. Tech Pvt. Ltd.',
    description:
      'Our portfolio showcases innovative web and software projects across Nepal.',
    url: `${siteUrl}/portfolio`,
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: siteUrl,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Portfolio',
          item: `${siteUrl}/portfolio`,
        },
      ],
    },
    mainEntity: {
      '@type': 'OfferCatalog',
      name: 'Technology Services Portfolio',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Web Development',
            description: 'Custom website and web application development',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Software Development',
            description: 'Tailored software and enterprise solutions',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Digital Marketing',
            description: 'SEO, social media, and digital advertising',
          },
        },
      ],
    },
  };

  return (
    <>
      {/* ✅ Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(portfolioSchema) }}
      />

      {/* ✅ Minimal UI with Clean Layout */}
      <main className="bg-gray-50 py-12">
        <div className="max-w-6xl mx-auto px-6">
          {/* Portfolio Projects */}
          <Portfolios />

          {/* CTA */}
          <div className="text-center mt-10">
            <a
              href="/contact"
              className="text-xs px-6 py-2.5 bg-gray-800 text-white rounded-md hover:bg-gray-900 transition-colors"
            >
              Start Your Project
            </a>
          </div>
        </div>
      </main>
    </>
  );
};

export default PortfolioPage;
