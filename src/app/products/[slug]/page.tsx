import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { cacheLife, cacheTag } from 'next/cache';
import { ArrowLeft } from 'lucide-react';
import { getCatalog, getProductBySlug } from '@/lib/catalog';
import {
  formatKes,
  formatProductTitle,
  getEditorialProductSummary,
  getFallbackProductImage,
  getPreparationStyle,
} from '@/lib/format';
import { ProductGallery } from '@/components/ProductGallery';
import { ProductPurchaseModule } from '@/components/ProductPurchaseModule';
import { ProductImage } from '@/components/ProductImage';
import { JsonLd } from '@/components/JsonLd';
import {
  buildBreadcrumbJsonLd,
  buildProductJsonLd,
  DEFAULT_OG_IMAGE_PATH,
  SITE_NAME,
} from '@/lib/seo';

export async function generateStaticParams() {
  const snapshot = await getCatalog();
  return snapshot.products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return {
      title: 'Product Not Found',
      robots: { index: false, follow: false },
    };
  }

  const displayTitle = formatProductTitle(product.name);
  const prepStyle = getPreparationStyle(product);
  const rawSummary = getEditorialProductSummary(product).trim();
  const summary = /[.!?]$/.test(rawSummary) ? rawSummary : `${rawSummary}.`;
  const priceLabel = formatKes(product.price);
  const title = `${displayTitle} (${priceLabel}) — Order Nairobi`;
  const description = `${summary} ${prepStyle} · ${priceLabel} per ${product.baseUnitName.toLowerCase()}. Fresh delivery across Nairobi from ${SITE_NAME}.`.slice(
    0,
    160,
  );
  const canonical = `/products/${product.slug}`;
  const ogImage = product.imageUrl || DEFAULT_OG_IMAGE_PATH;

  return {
    title,
    description,
    keywords: [
      displayTitle,
      `${displayTitle} Nairobi`,
      `${displayTitle} price`,
      product.category,
      prepStyle,
      ...product.tags,
      SITE_NAME,
      'Noels Deliveries',
      'fish delivery Nairobi',
      'food delivery Nairobi',
    ],
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      type: 'website',
      images: [
        {
          url: ogImage,
          alt: `${displayTitle} — ${SITE_NAME}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  };
}

async function CachedRelatedProducts({
  category,
  currentId,
}: {
  category: string;
  currentId: string;
}) {
  'use cache';
  cacheLife('minutes');
  cacheTag('noels-catalog');

  const snapshot = await getCatalog();
  const related = snapshot.products
    .filter((p) => p.id !== currentId && p.category === category)
    .slice(0, 3);

  if (related.length === 0) return null;

  return (
    <section className="mt-16 border-t border-[#f0c7da] pt-12">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="font-display text-2xl font-semibold text-[#1e0a14]">
          More from {category}
        </h2>
        <Link
          href={`/catalogue?category=${encodeURIComponent(category)}`}
          className="text-sm font-semibold text-[#0066c4] hover:underline"
        >
          View all
        </Link>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {related.map((item) => {
          const itemTitle = formatProductTitle(item.name);
          const itemPrep = getPreparationStyle(item);
          return (
            <Link
              key={item.id}
              href={`/products/${item.slug}`}
              className="group relative block overflow-hidden rounded-2xl bg-[#260716] ring-1 ring-[#f0c7da] shadow-[0_14px_28px_-18px_rgba(153,0,70,0.4)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066c4]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                <ProductImage
                  src={item.imageUrl}
                  fallbackSrc={getFallbackProductImage(item)}
                  alt={itemTitle}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1f0411]/90 via-[#1f0411]/30 to-transparent" />
              <div className="absolute right-4 bottom-4 left-4 text-white">
                <p className="text-[11px] font-medium text-[#ffdce9]">
                  {item.category} <span aria-hidden="true">·</span> {itemPrep}
                </p>
                <div className="mt-1 flex items-end justify-between gap-3">
                  <p className="line-clamp-2 min-w-0 font-display text-base leading-snug font-semibold text-white">
                    {itemTitle}
                  </p>
                  <span className="shrink-0 font-mono text-xs font-semibold text-white tabular-nums">
                    {formatKes(item.price)}
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

async function ProductDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const galleryImages = [
    product.imageUrl,
    ...(product.additionalImages ?? []),
  ].filter((url): url is string => Boolean(url));

  const displayTitle = formatProductTitle(product.name);
  const summary = getEditorialProductSummary(product);
  const prepStyle = getPreparationStyle(product);

  return (
    <div className="bg-[#fdf2f7]">
      <JsonLd data={buildProductJsonLd(product)} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Catalogue', path: '/catalogue' },
          {
            name: product.category,
            path: `/catalogue?category=${encodeURIComponent(product.category)}`,
          },
          { name: displayTitle, path: `/products/${product.slug}` },
        ])}
      />
      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:py-14">
        <div className="mb-8 flex flex-wrap items-center gap-3 text-xs text-[#664454]">
          <Link
            href="/catalogue"
            className="inline-flex items-center gap-1.5 font-semibold text-[#0066c4] transition-colors hover:text-[#004e9a]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Catalogue</span>
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            href={`/catalogue?category=${encodeURIComponent(product.category)}`}
            className="transition-colors hover:text-[#b00050]"
          >
            {product.category}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-mono text-[#8f6076]">{product.sku}</span>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:sticky lg:top-24 lg:col-span-7">
            <ProductGallery name={displayTitle} images={galleryImages} />
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#b00050] uppercase">
                {product.category} · {prepStyle}
              </p>
              <h1 className="mt-2 font-display text-3xl leading-tight font-semibold text-[#1e0a14] sm:text-4xl [text-wrap:balance]">
                {displayTitle}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-[#664454]">
                {summary}
              </p>
            </div>

            <ProductPurchaseModule product={product} />

            {/* Specifications & Handling Table */}
            <div className="rounded-2xl border border-[#f0c7da] bg-white p-6">
              <h2 className="text-xs font-semibold tracking-wider text-[#b00050] uppercase">
                Product Details
              </h2>
              <dl className="mt-4 divide-y divide-[#f5d9e6] text-sm">
                <div className="flex justify-between py-2.5">
                  <dt className="text-[#664454]">Category</dt>
                  <dd className="font-medium text-[#1e0a14]">{product.category}</dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-[#664454]">Packaging Unit</dt>
                  <dd className="font-medium text-[#1e0a14]">
                    {product.baseUnitName} ({product.baseUnitCode})
                  </dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-[#664454]">SKU</dt>
                  <dd className="font-mono text-xs font-medium text-[#1e0a14]">
                    {product.sku}
                  </dd>
                </div>
                {product.specifications.map((spec) => (
                  <div key={spec.key} className="flex justify-between py-2.5">
                    <dt className="text-[#664454]">{spec.key}</dt>
                    <dd className="font-medium text-[#1e0a14]">{spec.value}</dd>
                  </div>
                ))}
                <div className="flex justify-between py-2.5">
                  <dt className="text-[#664454]">Dispatch</dt>
                  <dd className="font-medium text-[#1e0a14]">
                    Nairobi &amp; Travel-Sealed
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        <CachedRelatedProducts
          category={product.category}
          currentId={product.id}
        />
      </div>
    </div>
  );
}

function ProductDetailSkeleton() {
  return (
    <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="aspect-[4/3] animate-pulse rounded-2xl bg-[#fae6ef] lg:col-span-7" />
        <div className="space-y-4 lg:col-span-5">
          <div className="h-8 w-3/4 animate-pulse rounded-lg bg-[#fae6ef]" />
          <div className="h-44 animate-pulse rounded-2xl bg-[#fae6ef]" />
        </div>
      </div>
    </div>
  );
}

export default function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<ProductDetailSkeleton />}>
      <ProductDetailContent params={params} />
    </Suspense>
  );
}
