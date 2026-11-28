import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CartDrawer } from '@/components/layout/CartDrawer';
import { SearchModal } from '@/components/layout/SearchModal';
import { ScrollProgress } from '@/components/layout/ScrollProgress';
import { BackToTop } from '@/components/layout/BackToTop';
import { FloatingActions } from '@/components/layout/FloatingActions';
import { ToastContainer } from '@/components/layout/ToastContainer';
import { QuickViewModal } from '@/components/shop/QuickViewModal';

export const metadata: Metadata = {
  metadataBase: new URL('http://localhost:3000'),
  title: 'AARV Pharmaceutical | Modern Classical Ayurvedic Science',
  description:
    'AARV Pharmaceutical manufactures classical Ayurvedic oils, powders, and targeted formulations for chronic neuromuscular pain, piles care, uric acid, and metabolic vitality.',
  keywords: [
    'AARV Pharmaceutical',
    'AARV Ayurveda',
    'Paralytic-go oil',
    'Pileflix powder',
    'Lauric powder',
    'Ayurvedic medicine',
    'Classical herbal extracts',
    'Kshirapaka Taila',
    'WHO GMP Ayurveda',
  ],
  authors: [{ name: 'AARV Pharmaceutical Research Labs' }],
  alternates: {
    canonical: 'http://localhost:3000',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AARV Pharmaceutical | Modern Classical Ayurvedic Science',
    description: 'Targeted Herbal Science for Joint, Nerve & Chronic Relief. 100% Heavy Metal Free & AYUSH Approved.',
    creator: '@aarvpharma',
  },
  openGraph: {
    title: 'AARV Pharmaceutical | Modern Classical Ayurvedic Science',
    description: 'Targeted Herbal Science for Joint, Nerve & Chronic Relief. 100% Heavy Metal Free & AYUSH Approved.',
    url: 'http://localhost:3000',
    siteName: 'AARV Pharmaceutical',
    locale: 'en_IN',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: '/favicon.ico?v=2', sizes: 'any' },
      { url: '/favicon.svg?v=2', type: 'image/svg+xml' },
      { url: '/favicon.png?v=2', sizes: '32x32', type: 'image/png' },
      { url: '/images/aarv-official-logo.png?v=2', sizes: '192x192', type: 'image/png' },
    ],
    shortcut: '/favicon.ico?v=2',
    apple: [
      { url: '/apple-icon.png?v=2', sizes: '180x180', type: 'image/png' },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico?v=2" sizes="any" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg?v=2" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon.png?v=2" />
        <link rel="shortcut icon" href="/favicon.ico?v=2" />
        <link rel="apple-touch-icon" href="/apple-icon.png?v=2" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'Organization',
                  '@id': 'http://localhost:3000/#organization',
                  name: 'AARV Pharmaceutical',
                  url: 'http://localhost:3000',
                  logo: 'http://localhost:3000/images/logo.png',
                  sameAs: [
                    'https://facebook.com/aarvpharma',
                    'https://instagram.com/aarvpharma',
                    'https://linkedin.com/company/aarvpharma',
                  ],
                  contactPoint: {
                    '@type': 'ContactPoint',
                    telephone: '+91 98765 43210',
                    contactType: 'customer care',
                    areaServed: 'IN',
                    availableLanguage: ['en', 'hi'],
                  },
                },
                {
                  '@type': 'LocalBusiness',
                  '@id': 'http://localhost:3000/#localbusiness',
                  name: 'AARV Pharmaceutical Formulation Facility',
                  image: 'http://localhost:3000/images/hero-ayurveda.jpg',
                  address: {
                    '@type': 'PostalAddress',
                    streetAddress: 'Plot 18-20, Phase-II Industrial Area',
                    addressLocality: 'Solan',
                    addressRegion: 'Himachal Pradesh',
                    postalCode: '173229',
                    addressCountry: 'IN',
                  },
                  telephone: '+91 98765 43210',
                  priceRange: '₹₹',
                  openingHoursSpecification: [
                    {
                      '@type': 'OpeningHoursSpecification',
                      dayOfWeek: [
                        'Monday',
                        'Tuesday',
                        'Wednesday',
                        'Thursday',
                        'Friday',
                        'Saturday',
                      ],
                      opens: '09:00',
                      closes: '18:00',
                    },
                  ],
                },
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-herbal-cream text-brand-950 relative selection:bg-gold-500 selection:text-brand-950">
        <ScrollProgress />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <CartDrawer />
        <SearchModal />
        <QuickViewModal />
        <FloatingActions />
        <BackToTop />
        <ToastContainer />
      </body>
    </html>
  );
}
