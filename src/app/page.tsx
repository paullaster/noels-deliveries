import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { cacheLife, cacheTag } from 'next/cache';
import { ArrowRight, FileText } from 'lucide-react';
import { getCatalog } from '@/lib/catalog';
import { HeroSection } from '@/components/HeroSection';
import { ProductImage } from '@/components/ProductImage';
import { JsonLd } from '@/components/JsonLd';
import {
  formatKes,
  formatProductTitle,
  getPreparationStyle,
} from '@/lib/format';
import {
  buildCatalogItemListJsonLd,
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_IMAGE_PATH,
  DEFAULT_TITLE,
} from '@/lib/seo';

export const metadata: Metadata = {
  title: {
    absolute: DEFAULT_TITLE,
  },
  description: DEFAULT_DESCRIPTION,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    url: '/',
    type: 'website',
    images: [{ url: DEFAULT_OG_IMAGE_PATH }],
  },
  twitter: {
    card: 'summary_large_image',
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE_PATH],
  },
};

const COLLECTIONS = [
  {
    name: 'Fresh Fish',
    label: 'Lake Victoria Catch',
    description:
      'Whole tilapia, boneless fillets, crispy deep-fried sardines (omena), and sun-dried obambo.',
    image: '/images/tilapia-fresh-cut.jpg',
    href: '/catalogue?category=Fresh+Fish',
  },
  {
    name: 'Speciality Products',
    label: 'Free-Range Poultry',
    description:
      'Authentic Kienyeji chicken—raw, pre-boiled, chilli-spiced, or crisp deep-fried to order.',
    image: '/images/chicken-crispy-wings.jpg',
    href: '/catalogue?category=Speciality+Products',
  },
  {
    name: 'Farm Products',
    label: 'Indigenous Greens',
    description:
      'Blanched Kenyan mrenda and sheveve, hygienically sorted and sealed ready for the pot.',
    image: '/images/farm-indigenous-greens.jpg',
    href: '/catalogue?category=Farm+Products',
  },
] as const;

async function CachedHero() {
  'use cache';
  cacheLife('minutes');
  cacheTag('noels-catalog');

  const snapshot = await getCatalog();
  return <HeroSection products={snapshot.products} totalProducts={snapshot.total} />;
}

async function CachedCollectionCounts() {
  'use cache';
  cacheLife('minutes');
  cacheTag('noels-catalog');

  const snapshot = await getCatalog();
  const counts = new Map<string, number>();
  for (const cat of snapshot.categories) {
    counts.set(cat.name, cat.count);
  }

  return (
    <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
      {COLLECTIONS.map((col) => {
        const count = counts.get(col.name) ?? 0;
        return (
          <Link
            key={col.name}
            href={col.href}
            className="group relative block overflow-hidden rounded-2xl bg-[#061b30] ring-1 ring-[#c4dcf2] shadow-[0_18px_36px_-22px_rgba(0,68,133,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d80063]"
          >
            <div className="aspect-[4/3] w-full overflow-hidden">
              <ProductImage
                src={col.image}
                fallbackSrc={col.image}
                alt={col.name}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#041526]/90 via-[#041526]/30 to-transparent" />
            <div className="absolute right-5 bottom-5 left-5 text-white">
              <p className="text-[11px] font-medium tracking-wide text-[#cce5ff]">
                {col.label}
                {count > 0 ? ` · ${count} cuts` : ''}
              </p>
              <div className="mt-1 flex items-center justify-between gap-3">
                <h3 className="font-display text-2xl font-semibold text-white">
                  {col.name}
                </h3>
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#d80063] text-white transition-transform duration-200 group-hover:translate-x-0.5">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-white/85">
                {col.description}
              </p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

/**
 * Editorial Full Menu Index ensures every product name, price, and URL
 * is present in initial HTML for search engines and fast human scanning.
 */
async function CachedMenuIndex() {
  'use cache';
  cacheLife('minutes');
  cacheTag('noels-catalog');

  const snapshot = await getCatalog();
  if (snapshot.products.length === 0) return null;

  const grouped = new Map<string, typeof snapshot.products>();
  for (const product of snapshot.products) {
    const key = product.category || 'More Products';
    const list = grouped.get(key) ?? [];
    list.push(product);
    grouped.set(key, list);
  }

  const orderedGroups = Array.from(grouped.entries()).sort(
    (a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]),
  );

  return (
    <section
      aria-labelledby="full-menu-heading"
      className="border-t border-[#c4dcf2] bg-[#f0f6fc]"
    >
      <JsonLd
        data={buildCatalogItemListJsonLd(
          snapshot.products,
          DEFAULT_TITLE,
          '/',
          DEFAULT_DESCRIPTION,
        )}
      />
      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:py-16">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#00529e] uppercase">
              Menu &amp; Price List
            </p>
            <h2
              id="full-menu-heading"
              className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-[#08192b] sm:text-3xl"
            >
              Complete Nairobi fish, chicken &amp; farm menu
            </h2>
          </div>
          <p className="text-xs text-[#3f5872]">
            Direct prices per pack or kilogram · Dispatched from Jogoo Rd &amp; Lavington branches
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
          {orderedGroups.map(([categoryName, items]) => (
            <div key={categoryName}>
              <div className="flex items-baseline justify-between border-b border-[#a6c7e6] pb-2">
                <h3 className="font-display text-lg font-semibold text-[#08192b]">
                  <Link
                    href={`/catalogue?category=${encodeURIComponent(categoryName)}`}
                    className="transition-colors hover:text-[#00529e]"
                  >
                    {categoryName}
                  </Link>
                </h3>
                <span className="font-mono text-[11px] text-[#5f7b98]">
                  {items.length}
                </span>
              </div>
              <ul className="divide-y divide-[#d5e5f5]">
                {items.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={`/products/${item.slug}`}
                      className="group flex items-baseline justify-between gap-3 py-2.5 text-sm transition-colors hover:text-[#00529e]"
                    >
                      <span className="min-w-0">
                        <span className="font-medium text-[#08192b] group-hover:text-[#00529e]">
                          {formatProductTitle(item.name)}
                        </span>
                        <span className="block text-[11px] text-[#536e8a]">
                          {getPreparationStyle(item)} · Per{' '}
                          {item.baseUnitName.toLowerCase()}
                        </span>
                      </span>
                      <span className="shrink-0 font-mono text-xs font-semibold text-[#d80063] tabular-nums">
                        {formatKes(item.price)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Suspense
        fallback={
          <div className="blue-stage h-[580px] border-b border-white/15" />
        }
      >
        <CachedHero />
      </Suspense>

      {/* Focused Collection Gateway on Blush Silk Canvas */}
      <section className="bg-[#f0f6fc]">
        <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:py-20">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#00529e] uppercase">
                Browse by Collection
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#08192b] sm:text-4xl">
                Curated for everyday kitchens
              </h2>
            </div>
            <Link
              href="/catalogue"
              className="pink-action inline-flex h-10 items-center gap-1.5 self-start rounded-lg px-4 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors sm:self-auto"
            >
              <span>Open full catalogue</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <Suspense
            fallback={
              <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
                {Array.from({ length: 3 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="aspect-[4/3] animate-pulse rounded-2xl bg-[#e2eef9]"
                  />
                ))}
              </div>
            }
          >
            <CachedCollectionCounts />
          </Suspense>
        </div>
      </section>

      {/* Velvet Rose Split into Dedicated Pages */}
      <section className="border-t border-[#c4dcf2] bg-[#e2eef9]">
        <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:py-16">
          <div className="grid grid-cols-1 divide-y divide-[#b6d2ec] md:grid-cols-2 md:divide-x md:divide-y-0">
            <div className="pb-8 md:pr-10 md:pb-0">
              <p className="text-xs font-semibold tracking-wider text-[#00529e] uppercase">
                Delivery &amp; Wholesale
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-[#08192b] sm:text-3xl [text-wrap:balance]">
                Scheduled Nairobi routes, hot meals &amp; bulk supply
              </h2>
              <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#3f5872]">
                Dispatched daily from Nile Road (off Jogoo Road) and Starry Park
                by Westfield (Ole Dume Road, Lavington) for family tables,
                schools, hospitality kitchens, and vacuum-sealed travel packs.
              </p>
              <Link
                href="/services"
                className="pink-action mt-6 inline-flex h-10 items-center gap-1.5 rounded-lg px-4 text-xs font-semibold transition-colors"
              >
                <span>Explore services &amp; quotes</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="pt-8 md:pt-0 md:pl-10">
              <p className="text-xs font-semibold tracking-wider text-[#00529e] uppercase">
                Our Standard
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-[#08192b] sm:text-3xl [text-wrap:balance]">
                Hygienically sealed with purpose in every order
              </h2>
              <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#3f5872]">
                Every order supports children living with Cerebral Palsy while
                upholding strict sourcing, cleaning, and cold-chain standards.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link
                  href="/our-standard"
                  className="pink-action inline-flex h-10 items-center gap-1.5 rounded-lg px-4 text-xs font-semibold transition-colors"
                >
                  <span>Read our story</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <a
                  href="/assets/aistudio/Noels_Company_Profile-v2_8df6e7fa.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#a0c3e4] bg-white/80 px-4 text-xs font-semibold text-[#00529e] transition-colors hover:border-[#00529e] hover:bg-white"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Company Profile</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Suspense fallback={null}>
        <CachedMenuIndex />
      </Suspense>
    </>
  );
}
