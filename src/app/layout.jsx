import { Cormorant_Garamond, Inter } from 'next/font/google';
import { FIRM_INFO } from '@/data/firmData';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://thegrlawoffice.com'),
  title: 'The G.R. Law Office — Legal Consultants',
  description:
    'Strategic litigation counsel and comprehensive legal advisory across Delhi-NCR and Uttar Pradesh.',
  openGraph: {
    title: 'The G.R. Law Office — Legal Consultants',
    description:
      'Litigation, arbitration, and regulatory counsel serving corporations, MSMEs, and individuals across Delhi-NCR and Uttar Pradesh.',
    type: 'website',
    locale: 'en_IN',
    siteName: FIRM_INFO.name,
  },
  twitter: {
    card: 'summary',
    title: 'The G.R. Law Office — Legal Consultants',
    description:
      'Strategic litigation counsel and comprehensive legal advisory across Delhi-NCR and Uttar Pradesh.',
  },
};

const legalServiceSchema = {
  '@context': 'https://schema.org',
  '@type': 'LegalService',
  name: FIRM_INFO.name,
  description:
    'Strategic litigation counsel and comprehensive legal advisory across Delhi-NCR and Uttar Pradesh.',
  telephone: FIRM_INFO.phoneDisplay,
  email: FIRM_INFO.email,
  openingHours: 'Mo-Sa 10:00-19:00',
  areaServed: ['Delhi-NCR', 'Uttar Pradesh'],
  address: [
    {
      '@type': 'PostalAddress',
      streetAddress: 'B-139, Pacific Business Park, Sahibabad',
      addressLocality: 'Ghaziabad',
      addressRegion: 'UP',
      postalCode: '201010',
      addressCountry: 'IN',
    },
    {
      '@type': 'PostalAddress',
      streetAddress: 'E-203, Lawyers Chambers, Karkardooma Court Complex',
      addressLocality: 'Delhi',
      addressRegion: 'DL',
      postalCode: '110032',
      addressCountry: 'IN',
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`scroll-smooth ${cormorant.variable} ${inter.variable}`}>
      <body className="antialiased selection:bg-brass/20 selection:text-navy">
        <a
          href="#top"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-md focus:bg-brass focus:text-navy focus:font-semibold focus:text-sm"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(legalServiceSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
