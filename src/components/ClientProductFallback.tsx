'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import type { StoreProduct } from '@/types/catalog';
import { fetchCatalogFromBrowser, fetchProductFromBrowser } from '@/lib/client-catalog';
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

interface ClientProductFallbackProps {
  slug: string;
}

export function ClientProductFallback({ slug }: ClientProductFallbackProps) {
  const [product, setProduct] = useState<StoreProduct | null>(null);
  const [related, setRelated] = useState<StoreProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);

    fetchProductFromBrowser(slug).then(async (loaded) => {
      if (!active) return;
      if (loaded) {
        setProduct(loaded);
        setLoading(false);
        const snapshot = await fetchCatalogFromBrowser();
        if (!active) return;
        setRelated(
          snapshot.products
            .filter((p) => p.id !== loaded.id && p.category === loaded.category)
            .slice(0, 3),
        );
      } else {
        setLoading(false);
      }
    });

    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="aspect-[4/3] animate-pulse rounded-2xl bg-[#e2eef9] lg:col-span-7" />
          <div className="space-y-4 lg:col-span-5">
            <div className="h-8 w-3/4 animate-pulse rounded-lg bg-[#e2eef9]" />
            <div className="h-44 animate-pulse rounded-2xl bg-[#e2eef9]" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="bg-[#f0f6fc]">
        <div className="mx-auto max-w-[720px] px-4 py-20 text-center sm:px-6">
          <p className="text-xs font-semibold tracking-wider text-[#00529e] uppercase">
            Product Not Found
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-[#08192b]">
            We couldn&apos;t find that cut
          </h1>
          <p className="mt-3 text-sm text-[#3f5872]">
            It may have been renamed or temporarily removed from the catalogue.
            Browse all available fish, chicken, and indigenous greens below.
          </p>
          <Link
            href="/catalogue"
            className="pink-action mt-6 inline-flex h-11 items-center gap-2 rounded-lg px-6 text-sm font-semibold"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Catalogue</span>
          </Link>
        </div>
      </div>
    );
  }

  const fallbackPhoto = getFallbackProductImage(product);
  const galleryImages = [
    product.imageUrl,
    ...(product.additionalImages ?? []),
  ].filter((url): url is string => Boolean(url));

  const displayTitle = formatProductTitle(product.name);
  const summary = getEditorialProductSummary(product);
  const prepStyle = getPreparationStyle(product);

  return (
    <div className="bg-[#f0f6fc]">
      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:py-14">
        <div className="mb-8 flex flex-wrap items-center gap-3 text-xs text-[#3f5872]">
          <Link
            href="/catalogue"
            className="inline-flex items-center gap-1.5 font-semibold text-[#d80063] transition-colors hover:text-[#b50053]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Catalogue</span>
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            href={`/catalogue?category=${encodeURIComponent(product.category)}`}
            className="transition-colors hover:text-[#00529e]"
          >
            {product.category}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-mono text-[#5f7b98]">{product.sku}</span>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:sticky lg:top-24 lg:col-span-7">
            <ProductGallery
              name={displayTitle}
              images={galleryImages}
              fallbackSrc={fallbackPhoto}
            />
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#00529e] uppercase">
                {product.category} · {prepStyle}
              </p>
              <h1 className="mt-2 font-display text-3xl leading-tight font-semibold text-[#08192b] sm:text-4xl [text-wrap:balance]">
                {displayTitle}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-[#3f5872]">
                {summary}
              </p>
            </div>

            <ProductPurchaseModule product={product} />

            <div className="rounded-2xl border border-[#c4dcf2] bg-white p-6">
              <h2 className="text-xs font-semibold tracking-wider text-[#00529e] uppercase">
                Product Details
              </h2>
              <dl className="mt-4 divide-y divide-[#d5e5f5] text-sm">
                <div className="flex justify-between py-2.5">
                  <dt className="text-[#3f5872]">Category</dt>
                  <dd className="font-medium text-[#08192b]">{product.category}</dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-[#3f5872]">Packaging Unit</dt>
                  <dd className="font-medium text-[#08192b]">
                    {product.baseUnitName} ({product.baseUnitCode})
                  </dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-[#3f5872]">SKU</dt>
                  <dd className="font-mono text-xs font-medium text-[#08192b]">
                    {product.sku}
                  </dd>
                </div>
                {product.specifications.map((spec) => (
                  <div key={spec.key} className="flex justify-between py-2.5">
                    <dt className="text-[#3f5872]">{spec.key}</dt>
                    <dd className="font-medium text-[#08192b]">{spec.value}</dd>
                  </div>
                ))}
                <div className="flex justify-between py-2.5">
                  <dt className="text-[#3f5872]">Dispatch</dt>
                  <dd className="font-medium text-[#08192b]">
                    Nairobi &amp; Travel-Sealed
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-16 border-t border-[#c4dcf2] pt-12">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="font-display text-2xl font-semibold text-[#08192b]">
                More from {product.category}
              </h2>
              <Link
                href={`/catalogue?category=${encodeURIComponent(product.category)}`}
                className="text-sm font-semibold text-[#d80063] hover:underline"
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
                    className="group relative block overflow-hidden rounded-2xl bg-[#061b30] ring-1 ring-[#c4dcf2] shadow-[0_14px_28px_-18px_rgba(0,68,133,0.4)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d80063]"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden">
                      <ProductImage
                        src={item.imageUrl}
                        fallbackSrc={getFallbackProductImage(item)}
                        alt={itemTitle}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#041526]/90 via-[#041526]/30 to-transparent" />
                    <div className="absolute right-4 bottom-4 left-4 text-white">
                      <p className="text-[11px] font-medium text-[#d6eaff]">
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
        )}
      </div>
    </div>
  );
}
