import { Suspense } from 'react';
import type { Metadata } from 'next';
import { getCatalog } from '@/lib/catalog';
import { CatalogBrowser } from '@/components/CatalogBrowser';
import { JsonLd } from '@/components/JsonLd';
import {
  buildBreadcrumbJsonLd,
  buildCatalogItemListJsonLd,
  CORE_KEYWORDS,
  DEFAULT_OG_IMAGE_PATH,
} from '@/lib/seo';

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}): Promise<Metadata> {
  const params = await searchParams;
  const category = params.category?.trim();
  const query = params.q?.trim();

  if (query) {
    const title = `Search "${query}" — Catalogue`;
    const description = `Search results for ${query} across fresh Lake Victoria tilapia, omena, obambo, Kienyeji chicken, and indigenous Kenyan vegetables in Nairobi.`;
    return {
      title,
      description,
      alternates: { canonical: '/catalogue' },
      robots: { index: false, follow: true },
    };
  }

  if (category && category !== 'ALL') {
    const title = `${category} Delivery Nairobi — Menu & Prices`;
    const description = `Order ${category} from Noels Fish Delivery in Nairobi. Hygienically cleaned, sealed, and delivered daily from our Jogoo Road and Lavington branches.`;
    const canonical = `/catalogue?category=${encodeURIComponent(category)}`;
    return {
      title,
      description,
      keywords: [category, `${category} Nairobi`, `${category} delivery`, ...CORE_KEYWORDS.slice(0, 10)],
      alternates: { canonical },
      openGraph: {
        title,
        description,
        url: canonical,
        type: 'website',
        images: [{ url: DEFAULT_OG_IMAGE_PATH }],
      },
      twitter: {
        card: 'summary_large_image',
        title,
        description,
        images: [DEFAULT_OG_IMAGE_PATH],
      },
    };
  }

  const title = 'Full Catalogue — Fish, Chicken & Farm Produce Nairobi';
  const description =
    'Browse the complete Noels Fish Delivery menu: whole raw and crispy deep-fried tilapia, 1kg fillets, omena, obambo, Kienyeji chicken, blanched mrenda & sheveve.';
  return {
    title,
    description,
    keywords: CORE_KEYWORDS,
    alternates: { canonical: '/catalogue' },
    openGraph: {
      title,
      description,
      url: '/catalogue',
      type: 'website',
      images: [{ url: DEFAULT_OG_IMAGE_PATH }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [DEFAULT_OG_IMAGE_PATH],
    },
  };
}

async function CatalogueContent({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const [snapshot, resolvedParams] = await Promise.all([
    getCatalog(),
    searchParams,
  ]);

  const activeCategory = resolvedParams.category?.trim() || 'ALL';
  const filteredForSchema =
    activeCategory === 'ALL'
      ? snapshot.products
      : snapshot.products.filter((p) => p.category === activeCategory);

  const schemaTitle =
    activeCategory === 'ALL'
      ? 'Noels Fish Delivery — Full Catalogue'
      : `Noels Fish Delivery — ${activeCategory}`;
  const schemaPath =
    activeCategory === 'ALL'
      ? '/catalogue'
      : `/catalogue?category=${encodeURIComponent(activeCategory)}`;

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Catalogue', path: '/catalogue' },
    ...(activeCategory !== 'ALL'
      ? [{ name: activeCategory, path: schemaPath }]
      : []),
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <JsonLd
        data={buildCatalogItemListJsonLd(
          filteredForSchema,
          schemaTitle,
          schemaPath,
          'Fresh Lake Victoria fish, free-range Kienyeji chicken, and indigenous Kenyan farm vegetables delivered in Nairobi.',
        )}
      />
      <CatalogBrowser
        snapshot={snapshot}
        initialCategory={activeCategory}
        initialQuery={resolvedParams.q ?? ''}
      />
    </>
  );
}

function CatalogueSkeleton() {
  return (
    <div className="mx-auto max-w-[1280px] space-y-8 px-4 py-12 sm:px-6">
      <div className="h-14 w-80 animate-pulse rounded-xl bg-[#e2eef9]" />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className="aspect-[4/3] animate-pulse rounded-2xl bg-[#e2eef9]"
          />
        ))}
      </div>
    </div>
  );
}

export default function CataloguePage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  return (
    <div className="bg-[#f0f6fc]">
      <Suspense fallback={<CatalogueSkeleton />}>
        <CatalogueContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
