import type { Metadata } from 'next';
import { ServicesSection } from '@/components/ServicesSection';
import { JsonLd } from '@/components/JsonLd';
import {
  buildBreadcrumbJsonLd,
  buildServicesJsonLd,
  DEFAULT_OG_IMAGE_PATH,
} from '@/lib/seo';

const TITLE = 'Food & Fish Delivery Services Nairobi — Wholesale & Travel Packs';
const DESCRIPTION =
  'Scheduled Nairobi fish and food deliveries, hot meal services, bulk wholesale supply, and travel packs from our Jogoo Road and Lavington branches.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'fish delivery Nairobi',
    'food deliveries Nairobi',
    'wholesale fish supplier Nairobi',
    'bulk tilapia Kenya',
    'vacuum sealed travel fish',
    'hot meal delivery Nairobi',
    'Jogoo Road fish delivery',
    'Makadara food delivery',
    'Lavington fish delivery',
    'Ole Dume Road food delivery',
    'Starry Park by Westfield',
    'Noels Fish Delivery services',
  ],
  alternates: { canonical: '/services' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: '/services',
    type: 'website',
    images: [{ url: DEFAULT_OG_IMAGE_PATH }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE_PATH],
  },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={buildServicesJsonLd()} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Services & Wholesale', path: '/services' },
        ])}
      />
      <ServicesSection />
    </>
  );
}
