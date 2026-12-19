import type { Metadata } from 'next';
import { CommitmentSection } from '@/components/CommitmentSection';
import { JsonLd } from '@/components/JsonLd';
import {
  buildBreadcrumbJsonLd,
  DEFAULT_OG_IMAGE_PATH,
  getSiteUrl,
  SITE_NAME,
} from '@/lib/seo';

const TITLE = 'Our Quality Standard & Impact';
const DESCRIPTION =
  'Lake Victoria sourcing, hygienic preparation, food-grade sealing, timely Nairobi dispatch, and direct support for children living with Cerebral Palsy.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'Noels Fish Delivery standard',
    'hygienic fish delivery Nairobi',
    'Lake Victoria sourcing',
    'food grade sealed fish Kenya',
    'Cerebral Palsy support Nairobi',
    SITE_NAME,
  ],
  alternates: { canonical: '/our-standard' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: '/our-standard',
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

export default function OurStandardPage() {
  const siteUrl = getSiteUrl();

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: `${TITLE} — ${SITE_NAME}`,
          description: DESCRIPTION,
          url: `${siteUrl}/our-standard`,
          isPartOf: { '@id': `${siteUrl}/#website` },
          about: { '@id': `${siteUrl}/#organization` },
        }}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Our Standard', path: '/our-standard' },
        ])}
      />
      <CommitmentSection />
    </>
  );
}
