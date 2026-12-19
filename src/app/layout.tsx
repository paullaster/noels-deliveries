import type { Metadata } from 'next';
import { Fraunces, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { BasketProvider } from '@/components/BasketContext';
import { BasketDrawer } from '@/components/BasketDrawer';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';

import { JsonLd } from '@/components/JsonLd';
import {
  BRAND_LOGO_PATH,
  buildOrganizationJsonLd,
  CORE_KEYWORDS,
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_IMAGE_PATH,
  DEFAULT_TITLE,
  getSiteUrl,
  SITE_NAME,
} from '@/lib/seo';

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-fraunces',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  applicationName: SITE_NAME,
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  keywords: CORE_KEYWORDS,
  authors: [{ name: SITE_NAME, url: 'https://noelsdeliveries.com' }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: 'Food & Grocery Delivery',
  manifest: '/manifest.webmanifest',
  alternates: {
    canonical: '/',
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
    icon: BRAND_LOGO_PATH,
    apple: BRAND_LOGO_PATH,
  },
  openGraph: {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    siteName: SITE_NAME,
    locale: 'en_KE',
    type: 'website',
    url: '/',
    images: [
      {
        url: DEFAULT_OG_IMAGE_PATH,
        alt: 'Noels Fish Delivery — Fresh Lake Victoria Tilapia, Kienyeji Chicken & Farm Produce in Nairobi',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE_PATH],
  },
  other: {
    'geo.region': 'KE-110',
    'geo.placename': 'Nairobi',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-KE"
      className={`${fraunces.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-[#fdf2f7] text-[#1e0a14] antialiased">
        <JsonLd data={buildOrganizationJsonLd()} />
        <BasketProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <BasketDrawer />
        </BasketProvider>
      </body>
    </html>
  );
}
