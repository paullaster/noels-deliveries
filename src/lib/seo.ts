import type { StoreProduct } from '@/types/catalog';
import {
  COMPANY_ADDRESS,
  COMPANY_BRANCHES,
  COMPANY_PHONE_DISPLAY,
  formatKes,
  formatProductTitle,
  getEditorialProductSummary,
  getPreparationStyle,
  SHOP_BASE_URL,
} from '@/lib/format';

export const SITE_NAME = 'Noels Fish Delivery';
export const ALTERNATE_NAMES = [
  'Noels Deliveries',
  'Noels Fish Deliveries',
  'Noels Foods Delivery',
  'Noels Nairobi Fish Delivery',
];

export const DEFAULT_TITLE =
  'Noels Fish Delivery — Fresh Fish, Chicken & Food Delivery Nairobi';
export const DEFAULT_DESCRIPTION =
  'Order fresh Lake Victoria tilapia, crispy omena, sun-dried obambo, Kienyeji chicken, and blanched mrenda & sheveve from Noels Fish Delivery in Nairobi.';

export const BRAND_LOGO_PATH = '/assets/aistudio/image_ba616042.png';
export const DEFAULT_OG_IMAGE_PATH = '/images/tilapia-platter-hero.jpg';

export const CORE_KEYWORDS = [
  'Noels Fish Delivery',
  'Noels Deliveries',
  'Noels Fish',
  'Noels',
  'food deliveries Nairobi',
  'food delivery Nairobi',
  'fish delivery Nairobi',
  'fresh fish Nairobi',
  'Lake Victoria tilapia Nairobi',
  'whole tilapia Nairobi',
  'crispy deep fried tilapia',
  'tilapia fish fillet 1kg Nairobi',
  'omena delivery Nairobi',
  'crispy deep fried sardines omena',
  'sun dried obambo Nairobi',
  'kienyeji chicken delivery Nairobi',
  'deep fried chicken Nairobi',
  'pre boiled chicken Nairobi',
  'pre boiled chicken with chilli',
  'blanched mrenda Nairobi',
  'blanched sheveve Nairobi',
  'indigenous Kenyan vegetables delivery',
  'wholesale fish supplier Nairobi',
  'vacuum sealed travel fish Kenya',
  'hot meal delivery Jogoo Road Nairobi',
  'Makadara fish delivery',
  'Lavington fish delivery',
  'food delivery Lavington Nairobi',
  'Ole Dume Road fish delivery',
  'Starry Park by Westfield Lavington',
  'Nairobi fish market online',
];

export const SERVICES_FAQS = [
  {
    question: 'Where are Noels Fish Delivery branches located?',
    answer:
      'We operate two Nairobi branches: Nile Road, off Jogoo Road (opposite Makadara Law Courts), and Starry Park by Westfield along Ole Dume Road in Lavington. All orders are freshly prepared, sealed, and dispatched on scheduled daily routes across Nairobi.',
  },
  {
    question: 'What is on the Noels Fish Delivery menu?',
    answer:
      'Our catalogue features Fresh Fish (whole raw and crispy deep-fried Lake Victoria tilapia in Small to Largest sizes, 1kg boneless tilapia fillets, crispy omena, and sun-dried obambo), Speciality Products (raw, pre-boiled, chilli pre-boiled, and deep-fried free-range Kienyeji chicken), and Farm Products (blanched mrenda and sheveve).',
  },
  {
    question: 'How many tilapia come in each pack size?',
    answer:
      'Whole tilapia packs are graded consistently: Small packs contain 6 fish, Medium packs contain 3 fish, and Large, Extra-Large, and Largest packs contain 2 fish (Largest deep-fried tilapia is also sold per piece).',
  },
  {
    question: 'Do you offer wholesale supply for schools, hotels, and events?',
    answer:
      'Yes. We supply bulk crates and recurring wholesale orders for households, schools, hospitality kitchens, restaurants, and institutions. Submit a quote request on our Services page or message us on WhatsApp at +254 799 049 181.',
  },
  {
    question: 'Can fish and chicken be vacuum-sealed for long-distance travel?',
    answer:
      'Yes. Crispy deep-fried tilapia, pre-boiled Kienyeji chicken, omena, and blanched indigenous vegetables are hygienically vacuum-sealed in travel-ready food-grade packs suited for air freight and long-haul flights.',
  },
  {
    question: 'How do I place an order with Noels Fish Delivery?',
    answer:
      'Add items directly to your basket on this site to send your order via WhatsApp (+254 799 049 181), or purchase directly on our official shop at shop.noelsdeliveries.com.',
  },
] as const;

export function getSiteUrl(): string {
  const candidate =
    process.env.APP_URL?.trim() ||
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    'https://noelsdeliveries.com';
  const withProtocol = /^https?:\/\//i.test(candidate)
    ? candidate
    : `https://${candidate}`;
  return withProtocol.replace(/\/+$/, '');
}

export function toAbsoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) {
    return pathOrUrl;
  }
  const normalized = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${getSiteUrl()}${normalized}`;
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: toAbsoluteUrl(item.path),
    })),
  };
}

export function buildOrganizationJsonLd() {
  const siteUrl = getSiteUrl();
  const logoUrl = toAbsoluteUrl(BRAND_LOGO_PATH);
  const heroImageUrl = toAbsoluteUrl(DEFAULT_OG_IMAGE_PATH);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${siteUrl}/#organization`,
        name: SITE_NAME,
        alternateName: ALTERNATE_NAMES,
        url: siteUrl,
        logo: {
          '@type': 'ImageObject',
          url: logoUrl,
        },
        image: heroImageUrl,
        telephone: '+254799049181',
        sameAs: [SHOP_BASE_URL, 'https://noelsdeliveries.com'],
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: '+254799049181',
            contactType: 'customer service',
            areaServed: 'KE',
            availableLanguage: ['English', 'Swahili'],
          },
          {
            '@type': 'ContactPoint',
            telephone: '+254799049181',
            contactType: 'sales',
            areaServed: 'KE',
            availableLanguage: ['English', 'Swahili'],
          },
        ],
      },
      {
        '@type': ['LocalBusiness', 'GroceryStore', 'FoodEstablishment'],
        '@id': `${siteUrl}/#business`,
        name: SITE_NAME,
        alternateName: ALTERNATE_NAMES,
        description: DEFAULT_DESCRIPTION,
        url: siteUrl,
        image: [
          heroImageUrl,
          toAbsoluteUrl('/images/tilapia-and-chicken-board.jpg'),
          toAbsoluteUrl('/images/tilapia-fresh-cut.jpg'),
          toAbsoluteUrl('/images/chicken-crispy-wings.jpg'),
        ],
        logo: logoUrl,
        telephone: COMPANY_PHONE_DISPLAY,
        priceRange: 'KES 350 - KES 2,000',
        servesCuisine: ['Kenyan', 'Lake Victoria Fish', 'Seafood', 'Poultry'],
        currenciesAccepted: 'KES',
        paymentAccepted: 'M-Pesa, Cash, Bank Transfer',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Nile Road, off Jogoo Road, Opp. Makadara Law Courts',
          addressLocality: 'Nairobi',
          addressRegion: 'Nairobi County',
          addressCountry: 'KE',
        },
        areaServed: [
          { '@type': 'City', name: 'Nairobi' },
          { '@type': 'Country', name: 'Kenya' },
        ],
        hasMenu: toAbsoluteUrl('/catalogue'),
        acceptsReservations: false,
        sameAs: [SHOP_BASE_URL, 'https://noelsdeliveries.com'],
        parentOrganization: { '@id': `${siteUrl}/#organization` },
      },
      ...COMPANY_BRANCHES.map((branch, idx) => ({
        '@type': ['LocalBusiness', 'GroceryStore'],
        '@id': `${siteUrl}/#branch-${idx + 1}`,
        name: `${SITE_NAME} — ${branch.name}`,
        url: siteUrl,
        telephone: COMPANY_PHONE_DISPLAY,
        image: heroImageUrl,
        priceRange: 'KES 350 - KES 2,000',
        address: {
          '@type': 'PostalAddress',
          streetAddress: branch.streetAddress,
          addressLocality: branch.locality,
          addressRegion: 'Nairobi County',
          addressCountry: 'KE',
        },
        areaServed: { '@type': 'City', name: 'Nairobi' },
        parentOrganization: { '@id': `${siteUrl}/#organization` },
      })),
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: SITE_NAME,
        alternateName: ALTERNATE_NAMES,
        description: DEFAULT_DESCRIPTION,
        inLanguage: 'en-KE',
        publisher: { '@id': `${siteUrl}/#organization` },
        potentialAction: {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: `${siteUrl}/catalogue?q={search_term_string}`,
          },
          'query-input': 'required name=search_term_string',
        },
      },
    ],
  };
}

export function buildCatalogItemListJsonLd(
  products: StoreProduct[],
  pageTitle: string,
  pagePath: string,
  pageDescription: string,
) {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: pageTitle,
    description: pageDescription,
    url: toAbsoluteUrl(pagePath),
    isPartOf: { '@id': `${siteUrl}/#website` },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: products.length,
      itemListElement: products.map((product, idx) => {
        const displayTitle = formatProductTitle(product.name);
        const image = product.imageUrl
          ? toAbsoluteUrl(product.imageUrl)
          : toAbsoluteUrl(DEFAULT_OG_IMAGE_PATH);

        return {
          '@type': 'ListItem',
          position: idx + 1,
          url: toAbsoluteUrl(`/products/${product.slug}`),
          item: {
            '@type': 'Product',
            name: displayTitle,
            description: getEditorialProductSummary(product),
            sku: product.sku,
            category: product.category,
            image,
            brand: {
              '@type': 'Brand',
              name: SITE_NAME,
            },
            offers: {
              '@type': 'Offer',
              url: toAbsoluteUrl(`/products/${product.slug}`),
              price: product.price,
              priceCurrency: 'KES',
              availability:
                product.stockQuantity > 0
                  ? 'https://schema.org/InStock'
                  : 'https://schema.org/OutOfStock',
              itemCondition: 'https://schema.org/NewCondition',
              seller: { '@id': `${siteUrl}/#organization` },
            },
          },
        };
      }),
    },
  };
}

export function buildProductJsonLd(product: StoreProduct) {
  const siteUrl = getSiteUrl();
  const displayTitle = formatProductTitle(product.name);
  const prepStyle = getPreparationStyle(product);
  const summary = getEditorialProductSummary(product);
  const productUrl = toAbsoluteUrl(`/products/${product.slug}`);
  const images = [product.imageUrl, ...(product.additionalImages ?? [])]
    .filter((img): img is string => Boolean(img))
    .map((img) => toAbsoluteUrl(img));

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${productUrl}#product`,
    name: displayTitle,
    description: `${summary} (${product.category} · ${prepStyle} · Per ${product.baseUnitName.toLowerCase()} · ${formatKes(product.price)}). Dispatched from ${COMPANY_ADDRESS}.`,
    sku: product.sku,
    mpn: product.sku,
    category: product.category,
    image: images.length > 0 ? images : [toAbsoluteUrl(DEFAULT_OG_IMAGE_PATH)],
    brand: {
      '@type': 'Brand',
      name: SITE_NAME,
    },
    additionalProperty: [
      {
        '@type': 'PropertyValue',
        name: 'Preparation Style',
        value: prepStyle,
      },
      {
        '@type': 'PropertyValue',
        name: 'Packaging Unit',
        value: `${product.baseUnitName} (${product.baseUnitCode})`,
      },
      ...product.specifications.map((spec) => ({
        '@type': 'PropertyValue',
        name: spec.key,
        value: spec.value,
      })),
    ],
    offers: {
      '@type': 'Offer',
      url: productUrl,
      price: product.price,
      priceCurrency: 'KES',
      availability:
        product.stockQuantity > 0
          ? 'https://schema.org/InStock'
          : 'https://schema.org/OutOfStock',
      itemCondition: 'https://schema.org/NewCondition',
      areaServed: {
        '@type': 'City',
        name: 'Nairobi',
      },
      seller: {
        '@type': 'Organization',
        '@id': `${siteUrl}/#organization`,
        name: SITE_NAME,
      },
    },
  };
}

export function buildServicesJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${siteUrl}/services#service`,
        serviceType: 'Food, Fresh Fish & Poultry Delivery',
        provider: { '@id': `${siteUrl}/#organization` },
        areaServed: [
          { '@type': 'City', name: 'Nairobi' },
          { '@type': 'Country', name: 'Kenya' },
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Noels Fish Delivery Services',
          itemListElement: [
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Retail & Wholesale Supply',
                description:
                  'Consistent supply of Lake Victoria fish, Kienyeji chicken, and indigenous vegetables for homes, schools, hospitality kitchens, and institutions.',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Scheduled Nairobi Delivery',
                description:
                  'Planned daily cold-chain routes from our Nile Road (off Jogoo Road) and Starry Park by Westfield (Ole Dume Road, Lavington) branches across Nairobi.',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'International Travel & Air Freight Packing',
                description:
                  'Vacuum-sealed, travel-ready deep-fried tilapia, pre-boiled Kienyeji chicken, and omena prepared for long-haul flights.',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Hot Meal Services',
                description:
                  'Freshly cooked fish, Kienyeji chicken, and traditional indigenous vegetables delivered hot on schedule.',
              },
            },
          ],
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${siteUrl}/services#faq`,
        mainEntity: SERVICES_FAQS.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  };
}
