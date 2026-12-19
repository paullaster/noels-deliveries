'use client';

import React, { useEffect, useMemo, useState, useTransition } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Check,
  Plus,
  RefreshCw,
  Search,
  ShoppingBag,
  SlidersHorizontal,
} from 'lucide-react';
import type { CatalogSnapshot, StoreProduct } from '@/types/catalog';
import { refreshCatalogAction } from '@/lib/actions';
import { fetchCatalogFromBrowser } from '@/lib/client-catalog';
import {
  formatKes,
  formatProductTitle,
  getFallbackProductImage,
  getPreparationStyle,
} from '@/lib/format';
import { ProductImage } from '@/components/ProductImage';
import { useBasket } from '@/components/BasketContext';

type SortMode = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';

interface CatalogBrowserProps {
  snapshot: CatalogSnapshot;
  initialCategory?: string;
  initialQuery?: string;
}

export function CatalogBrowser({
  snapshot,
  initialCategory = 'ALL',
  initialQuery = '',
}: CatalogBrowserProps) {
  const router = useRouter();
  const { addItem, openDrawer } = useBasket();
  const [clientSnapshot, setClientSnapshot] = useState<CatalogSnapshot | null>(
    null,
  );
  const [isBrowserLoading, setIsBrowserLoading] = useState(
    snapshot.products.length === 0,
  );

  useEffect(() => {
    if (snapshot.products.length > 0) {
      setIsBrowserLoading(false);
      return;
    }
    let active = true;
    setIsBrowserLoading(true);
    fetchCatalogFromBrowser().then((loaded) => {
      if (!active) return;
      if (loaded.products.length > 0) {
        setClientSnapshot(loaded);
      }
      setIsBrowserLoading(false);
    });
    return () => {
      active = false;
    };
  }, [snapshot.products.length]);

  const activeSnapshot =
    snapshot.products.length > 0 ? snapshot : (clientSnapshot ?? snapshot);

  const resolvedInitialCategory = useMemo(() => {
    if (!initialCategory || initialCategory === 'ALL') return 'ALL';
    const match = activeSnapshot.categories.find(
      (c) => c.name.toLowerCase() === initialCategory.toLowerCase(),
    );
    return match ? match.name : 'ALL';
  }, [initialCategory, activeSnapshot.categories]);

  const [selectedCategory, setSelectedCategory] = useState<string>(
    resolvedInitialCategory,
  );
  const [selectedPrep, setSelectedPrep] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>(initialQuery);
  const [sortMode, setSortMode] = useState<SortMode>('featured');
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [isRefreshing, startRefreshTransition] = useTransition();

  useEffect(() => {
    if (resolvedInitialCategory !== 'ALL') {
      setSelectedCategory(resolvedInitialCategory);
    }
  }, [resolvedInitialCategory]);

  const prepOptions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of activeSnapshot.products) {
      if (
        selectedCategory !== 'ALL' &&
        p.category.toLowerCase() !== selectedCategory.toLowerCase()
      ) {
        continue;
      }
      const prep = getPreparationStyle(p);
      counts.set(prep, (counts.get(prep) ?? 0) + 1);
    }
    return Array.from(counts.entries()).map(([name, count]) => ({ name, count }));
  }, [activeSnapshot.products, selectedCategory]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = activeSnapshot.products.filter((product) => {
      if (
        selectedCategory !== 'ALL' &&
        product.category.toLowerCase() !== selectedCategory.toLowerCase()
      ) {
        return false;
      }
      if (selectedPrep !== 'ALL' && getPreparationStyle(product) !== selectedPrep) {
        return false;
      }
      if (inStockOnly && product.stockQuantity <= 0) {
        return false;
      }
      if (query.length > 0) {
        const displayTitle = formatProductTitle(product.name);
        const haystack =
          `${displayTitle} ${product.name} ${product.category} ${product.sku} ${product.description}`.toLowerCase();
        if (!haystack.includes(query)) {
          return false;
        }
      }
      return true;
    });

    if (sortMode === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortMode === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (sortMode === 'name-asc') {
      return [...list].sort((a, b) =>
        formatProductTitle(a.name).localeCompare(formatProductTitle(b.name)),
      );
    }

    const prioritySlugs = [
      'crispy-deep-fried-whole-tilapia-largest',
      'fresh-tilapia-fish-fillet-1kg',
      'deep-fried-chicken',
      'blanced-mrenda',
      'crispy-deep-fried-sardines-omena-750g',
      'pre-boiled-chicken-with-chilli',
      'fresh-whole-tilapia-largest',
      'blanched-sheveve',
      'raw-kienyenji-chicken',
    ];
    return [...list].sort((a, b) => {
      const ia = prioritySlugs.indexOf(a.slug);
      const ib = prioritySlugs.indexOf(b.slug);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return 0;
    });
  }, [
    activeSnapshot.products,
    selectedCategory,
    selectedPrep,
    searchQuery,
    sortMode,
    inStockOnly,
  ]);

  const handleRetry = () => {
    startRefreshTransition(async () => {
      const loaded = await fetchCatalogFromBrowser();
      if (loaded.products.length > 0) {
        setClientSnapshot(loaded);
      }
      await refreshCatalogAction();
      router.refresh();
    });
  };

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setSelectedPrep('ALL');
  };

  const handleAdd = (
    event: React.MouseEvent<HTMLButtonElement>,
    product: StoreProduct,
  ) => {
    event.preventDefault();
    event.stopPropagation();
    if (product.stockQuantity <= 0) return;
    addItem(product, 1);
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((current) => (current === product.id ? null : current));
    }, 1500);
  };

  return (
    <div>
      {/* Full-Bleed Berry Pink Editorial Header Band */}
      <section className="blue-stage border-b border-white/15 text-white">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-3 px-4 py-12 sm:px-6 md:flex-row md:items-end md:justify-between lg:py-14">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#cce5ff] uppercase">
              Our Collection
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Catalogue
            </h1>
            <p className="mt-2.5 max-w-xl text-sm text-[#e6f3ff] sm:text-base">
              Fresh Lake Victoria fish, free-range Kienyeji chicken, and
              indigenous Kenyan greens—cleaned, sealed, and priced per pack or
              kilogram.
            </p>
          </div>

          <p className="font-mono text-xs font-medium text-[#cce5ff] tabular-nums whitespace-nowrap shrink-0">
            {filteredProducts.length} of {activeSnapshot.products.length} cuts
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1280px] space-y-8 px-4 py-10 sm:px-6 lg:py-12">
        {/* Category Filter Tabs & Search Controls */}
        <div className="space-y-3.5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#c4dcf2] bg-white p-1.5"
              role="tablist"
              aria-label="Product categories"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === 'ALL'}
                onClick={() => handleCategoryChange('ALL')}
                className={`inline-flex h-9 items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  selectedCategory === 'ALL'
                    ? 'bg-[#0066c4] text-white shadow-sm'
                    : 'text-[#3f5872] hover:bg-[#f0f6fc] hover:text-[#08192b]'
                }`}
              >
                <span>All Products</span>
                <span className="font-mono tabular-nums opacity-85">
                  ({activeSnapshot.products.length})
                </span>
              </button>

              {activeSnapshot.categories.map((cat) => {
                const active = selectedCategory === cat.name;
                return (
                  <button
                    key={cat.name}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleCategoryChange(cat.name)}
                    className={`inline-flex h-9 items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'bg-[#0066c4] text-white shadow-sm'
                        : 'text-[#3f5872] hover:bg-[#f0f6fc] hover:text-[#08192b]'
                    }`}
                  >
                    <span>{cat.name}</span>
                    <span className="font-mono tabular-nums opacity-85">
                      ({cat.count})
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative min-w-[200px] flex-1 sm:w-60 sm:flex-none">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#5f7b98]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  aria-label="Search catalogue"
                  className="h-10 w-full rounded-lg border border-[#c4dcf2] bg-white pr-3 pl-9 text-sm text-[#08192b] placeholder:text-[#5f7b98] focus:border-[#d80063] focus:outline-none"
                />
              </div>

              <div className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#c4dcf2] bg-white px-3">
                <SlidersHorizontal
                  className="h-3.5 w-3.5 text-[#00529e]"
                  aria-hidden="true"
                />
                <select
                  value={sortMode}
                  onChange={(e) => setSortMode(e.target.value as SortMode)}
                  aria-label="Sort products"
                  className="bg-transparent text-xs font-semibold text-[#08192b] focus:outline-none"
                >
                  <option value="featured">Featured Order</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="name-asc">Name: A to Z</option>
                </select>
              </div>

              <button
                type="button"
                onClick={() => setInStockOnly((v) => !v)}
                aria-pressed={inStockOnly}
                className={`inline-flex h-10 items-center rounded-lg border px-3.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  inStockOnly
                    ? 'border-[#d80063] bg-[#d80063] text-white'
                    : 'border-[#c4dcf2] bg-white text-[#3f5872] hover:border-[#d80063] hover:text-[#d80063]'
                }`}
              >
                In Stock Only
              </button>
            </div>
          </div>

          {/* Preparation Sub-Filter & Tilapia Pack Guide */}
          <div className="flex flex-col gap-2.5 rounded-xl border border-[#c4dcf2] bg-[#e2eef9]/70 px-4 py-3 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-xs font-medium text-[#3f5872]">Prep:</span>
              <button
                type="button"
                onClick={() => setSelectedPrep('ALL')}
                className={`h-8 rounded-md px-2.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  selectedPrep === 'ALL'
                    ? 'bg-[#d80063] text-white'
                    : 'text-[#3f5872] hover:bg-white hover:text-[#08192b]'
                }`}
              >
                All Cuts
              </button>
              {prepOptions.map((prep) => (
                <button
                  key={prep.name}
                  type="button"
                  onClick={() => setSelectedPrep(prep.name)}
                  className={`h-8 rounded-md px-2.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    selectedPrep === prep.name
                      ? 'bg-[#d80063] text-white'
                      : 'text-[#3f5872] hover:bg-white hover:text-[#08192b]'
                  }`}
                >
                  {prep.name} ({prep.count})
                </button>
              ))}
            </div>

            <p className="text-xs text-[#3f5872] sm:whitespace-nowrap">
              <strong className="font-semibold text-[#08192b]">Tilapia Packs:</strong>{' '}
              Small (6 pcs) · Medium (3 pcs) · Large–Largest (2 pcs)
            </p>
          </div>
        </div>

        {/* Loading / Error State */}
        {isBrowserLoading && activeSnapshot.products.length === 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="aspect-[4/3] animate-pulse rounded-2xl bg-[#e2eef9]"
              />
            ))}
          </div>
        ) : activeSnapshot.error && activeSnapshot.products.length === 0 ? (
          <div className="rounded-2xl border border-[#c4dcf2] bg-white p-12 text-center">
            <p className="font-display text-xl font-semibold text-[#08192b]">
              Catalogue temporarily unreachable
            </p>
            <p className="mt-2 text-sm text-[#3f5872]">{activeSnapshot.error}</p>
            <button
              type="button"
              onClick={handleRetry}
              disabled={isRefreshing}
              className="pink-action mt-5 inline-flex h-10 items-center gap-2 rounded-lg px-5 text-sm font-semibold disabled:opacity-60"
            >
              <RefreshCw
                className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              <span>{isRefreshing ? 'Loading...' : 'Try Again'}</span>
            </button>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="rounded-2xl border border-[#c4dcf2] bg-white p-12 text-center">
            <p className="font-display text-xl font-semibold text-[#08192b]">
              No matching items found
            </p>
            <p className="mt-2 text-sm text-[#3f5872]">
              Adjust your search term or clear the filters to view all{' '}
              {activeSnapshot.products.length} available products.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('ALL');
                setSelectedPrep('ALL');
                setSearchQuery('');
                setInStockOnly(false);
              }}
              className="pink-action mt-5 inline-flex h-10 items-center rounded-lg px-5 text-sm font-semibold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => {
              const title = formatProductTitle(product.name);
              const prepLabel = getPreparationStyle(product);
              const justAdded = recentlyAddedId === product.id;
              const outOfStock = product.stockQuantity <= 0;

              return (
                <Link
                  key={product.id}
                  href={`/products/${product.slug}`}
                  className="group relative block overflow-hidden rounded-2xl bg-[#061b30] ring-1 ring-[#c4dcf2] shadow-[0_16px_32px_-20px_rgba(0,68,133,0.42)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d80063]"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <ProductImage
                      src={product.imageUrl}
                      fallbackSrc={getFallbackProductImage(product)}
                      alt={title}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#041526]/90 via-[#041526]/30 to-[#041526]/10 transition-opacity duration-300 group-hover:from-[#041526]/95" />

                  {/* Top-Right Blue Quick Add Action */}
                  <div className="absolute top-3.5 right-3.5 z-10 flex items-center gap-2">
                    {justAdded && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          openDrawer();
                        }}
                        aria-label="Open order basket"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[#0066c4] shadow-sm transition-colors hover:bg-[#f0f6fc]"
                      >
                        <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}
                    <button
                      type="button"
                      disabled={outOfStock}
                      onClick={(e) => handleAdd(e, product)}
                      aria-label={`Add ${title} to basket`}
                      className={`inline-flex h-9 items-center gap-1 rounded-lg px-3.5 text-xs font-semibold ring-1 ring-white/25 backdrop-blur-md transition-colors whitespace-nowrap shrink-0 ${
                        justAdded
                          ? 'bg-white text-[#d80063]'
                          : 'bg-[#d80063]/92 text-white hover:bg-[#b50053]'
                      } disabled:cursor-not-allowed disabled:bg-black/45 disabled:text-white/50 disabled:ring-0`}
                    >
                      {justAdded ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Added</span>
                        </>
                      ) : outOfStock ? (
                        <span>Sold out</span>
                      ) : (
                        <>
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Add</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Bottom Editorial Overlay */}
                  <div className="absolute right-5 bottom-4 left-5 text-white">
                    <p className="text-[11px] font-medium tracking-wide text-[#d6eaff]">
                      {product.category} <span aria-hidden="true">·</span> {prepLabel}
                    </p>
                    <div className="mt-1 flex items-end justify-between gap-3">
                      <h2 className="line-clamp-2 min-w-0 font-display text-lg leading-snug font-semibold text-white">
                        {title}
                      </h2>
                      <span className="shrink-0 font-mono text-sm font-semibold text-white tabular-nums">
                        {formatKes(product.price)}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-white/80">
                      Per {product.baseUnitName.toLowerCase()}
                      {!outOfStock ? ` · ${product.stockQuantity} in stock` : ''}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
