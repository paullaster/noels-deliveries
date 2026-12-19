'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Plus,
} from 'lucide-react';
import type { StoreProduct } from '@/types/catalog';
import { ProductImage } from '@/components/ProductImage';
import { useBasket } from '@/components/BasketContext';
import { fetchCatalogFromBrowser } from '@/lib/client-catalog';
import {
  formatKes,
  formatProductTitle,
  getFallbackProductImage,
  getPreparationStyle,
} from '@/lib/format';

interface HeroCatalogueSliderProps {
  products: StoreProduct[];
}

const SLIDE_SIZE = 3;
const AUTO_ADVANCE_MS = 6500;

export function HeroCatalogueSlider({ products }: HeroCatalogueSliderProps) {
  const { addItem } = useBasket();
  const [fallbackProducts, setFallbackProducts] = useState<StoreProduct[] | null>(
    null,
  );
  const [isBrowserLoading, setIsBrowserLoading] = useState(products.length === 0);
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [addedId, setAddedId] = useState<string | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (products.length > 0) {
      setIsBrowserLoading(false);
      return;
    }
    let active = true;
    setIsBrowserLoading(true);
    fetchCatalogFromBrowser().then((snapshot) => {
      if (!active) return;
      if (snapshot.products.length > 0) {
        setFallbackProducts(snapshot.products);
      }
      setIsBrowserLoading(false);
    });
    return () => {
      active = false;
    };
  }, [products.length]);

  const sourceProducts = products.length > 0 ? products : (fallbackProducts ?? []);

  // Present the entire catalogue ordered with balanced visual variety first.
  const orderedProducts = useMemo(() => {
    const leadOrder = [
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
    return [...sourceProducts].sort((a, b) => {
      const ia = leadOrder.indexOf(a.slug);
      const ib = leadOrder.indexOf(b.slug);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return 0;
    });
  }, [sourceProducts]);

  const slides = useMemo(() => {
    const chunks: StoreProduct[][] = [];
    for (let i = 0; i < orderedProducts.length; i += SLIDE_SIZE) {
      chunks.push(orderedProducts.slice(i, i + SLIDE_SIZE));
    }
    return chunks;
  }, [orderedProducts]);

  const totalSlides = slides.length;
  const safeSlideIndex = totalSlides > 0 ? slideIndex % totalSlides : 0;
  const currentItems = slides[safeSlideIndex] ?? [];

  const goPrev = useCallback(() => {
    if (totalSlides <= 1) return;
    setSlideIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  const goNext = useCallback(() => {
    if (totalSlides <= 1) return;
    setSlideIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const handler = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (isPaused || prefersReducedMotion || totalSlides <= 1) return;
    const timer = window.setInterval(goNext, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion, totalSlides, goNext]);

  const handleQuickAdd = (
    event: React.MouseEvent<HTMLButtonElement>,
    product: StoreProduct,
  ) => {
    event.preventDefault();
    event.stopPropagation();
    if (product.stockQuantity <= 0) return;
    addItem(product, 1);
    setAddedId(product.id);
    window.setTimeout(() => {
      setAddedId((current) => (current === product.id ? null : current));
    }, 1500);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 48) {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    }
  };

  if (orderedProducts.length === 0) {
    if (isBrowserLoading) {
      return (
        <div
          className="grid shrink-0 grid-cols-12 gap-3.5 sm:h-[480px] sm:grid-rows-1 sm:gap-4"
          aria-label="Loading catalogue showcase"
        >
          <div className="col-span-12 h-[300px] animate-pulse rounded-2xl border border-white/15 bg-white/10 sm:col-span-7 sm:h-full" />
          <div className="col-span-12 grid grid-cols-2 gap-3.5 sm:col-span-5 sm:h-full sm:grid-cols-1 sm:grid-rows-2 sm:gap-4">
            <div className="h-[180px] animate-pulse rounded-2xl border border-white/15 bg-white/10 sm:h-full" />
            <div className="h-[180px] animate-pulse rounded-2xl border border-white/15 bg-white/10 sm:h-full" />
          </div>
        </div>
      );
    }

    return (
      <div className="flex min-h-[440px] flex-col items-center justify-center rounded-2xl border border-white/20 bg-white/10 p-8 text-center backdrop-blur-sm">
        <p className="font-display text-xl font-semibold text-white">
          Catalogue temporarily unavailable
        </p>
        <p className="mt-2 max-w-sm text-sm text-[#dceeff]">
          Visit the full catalogue page to retry loading our latest cuts and
          pricing.
        </p>
        <Link
          href="/catalogue"
          className="pink-action mt-5 inline-flex h-10 items-center gap-2 rounded-lg px-5 text-xs font-semibold ring-1 ring-white/25 transition-colors"
        >
          Open Catalogue
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    );
  }

  const rangeStart = safeSlideIndex * SLIDE_SIZE + 1;
  const rangeEnd = Math.min(
    orderedProducts.length,
    rangeStart + currentItems.length - 1,
  );
  const rangeLabel =
    rangeStart === rangeEnd
      ? `${String(rangeStart).padStart(2, '0')} of ${orderedProducts.length}`
      : `${String(rangeStart).padStart(2, '0')}–${String(rangeEnd).padStart(2, '0')} of ${orderedProducts.length}`;

  const renderCard = (
    product: StoreProduct,
    variant: 'primary' | 'secondary' | 'solo',
  ) => {
    const title = formatProductTitle(product.name);
    const prep = getPreparationStyle(product);
    const isAdded = addedId === product.id;
    const outOfStock = product.stockQuantity <= 0;

    return (
      <Link
        key={product.id}
        href={`/products/${product.slug}`}
        className="group relative block h-full w-full overflow-hidden rounded-2xl bg-[#061b30] ring-1 ring-white/20 shadow-[0_24px_48px_-22px_rgba(0,26,56,0.7)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <ProductImage
          src={product.imageUrl}
          fallbackSrc={getFallbackProductImage(product)}
          alt={title}
          priority={safeSlideIndex === 0}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#041526]/90 via-[#041526]/30 to-[#041526]/10 transition-opacity duration-300 group-hover:from-[#041526]/95" />

        {variant === 'primary' || variant === 'solo' ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 h-full w-1.5 bg-gradient-to-b from-[#ec0d72] via-[#d80063] to-[#ffffff]/80"
          />
        ) : null}

        {/* Top-Right Blue Quick Add Action */}
        <button
          type="button"
          onClick={(e) => handleQuickAdd(e, product)}
          disabled={outOfStock}
          aria-label={`Add ${title} to basket`}
          className={`absolute top-3.5 right-3.5 z-10 inline-flex h-9 items-center gap-1 rounded-lg px-3 text-xs font-semibold ring-1 ring-white/25 backdrop-blur-md transition-all duration-200 ${
            isAdded
              ? 'bg-white text-[#d80063]'
              : 'bg-[#d80063]/92 text-white hover:bg-[#b50053]'
          } disabled:cursor-not-allowed disabled:bg-black/45 disabled:text-white/50 disabled:ring-0`}
        >
          {isAdded ? (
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

        {/* Bottom Editorial Caption */}
        <div
          className={`absolute right-4 bottom-4 text-white sm:right-5 sm:bottom-5 ${
            variant === 'primary' || variant === 'solo' ? 'left-5 sm:left-6' : 'left-4 sm:left-5'
          }`}
        >
          <p className="text-[11px] font-medium tracking-wide text-[#d6eaff]">
            {product.category} <span aria-hidden="true">·</span> {prep}
          </p>
          <div className="mt-1 flex items-end justify-between gap-3">
            <h2
              className={`min-w-0 font-display leading-tight font-semibold text-white ${
                variant === 'primary'
                  ? 'line-clamp-2 text-xl sm:text-2xl'
                  : variant === 'solo'
                    ? 'text-2xl sm:text-3xl'
                    : 'line-clamp-2 text-[15px] sm:text-base'
              }`}
            >
              {title}
            </h2>
            <span
              className={`shrink-0 font-mono font-semibold text-white tabular-nums ${
                variant === 'primary' || variant === 'solo'
                  ? 'text-sm sm:text-base'
                  : 'text-xs sm:text-sm'
              }`}
            >
              {formatKes(product.price)}
            </span>
          </div>
          {(variant === 'primary' || variant === 'solo') && (
            <p className="mt-1 text-xs text-white/80">
              Per {product.baseUnitName.toLowerCase()}
              {!outOfStock ? ` · ${product.stockQuantity} available` : ''}
            </p>
          )}
        </div>
      </Link>
    );
  };

  return (
    <div
      className="flex h-full flex-col justify-between gap-4"
      role="region"
      aria-roledescription="carousel"
      aria-label="Catalogue showcase"
      tabIndex={0}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Fixed-Height Triptych Viewport — 3 Items Per Slide */}
      <div
        key={safeSlideIndex}
        className="hero-slide-enter grid shrink-0 grid-cols-12 gap-3.5 overflow-hidden sm:h-[480px] sm:grid-rows-1 sm:gap-4"
      >
        {currentItems.length === 3 ? (
          <>
            <div className="col-span-12 h-[300px] min-h-0 overflow-hidden sm:col-span-7 sm:h-full">
              {renderCard(currentItems[0], 'primary')}
            </div>
            <div className="col-span-12 grid grid-cols-2 gap-3.5 sm:col-span-5 sm:h-full sm:grid-cols-1 sm:grid-rows-2 sm:gap-4">
              <div className="h-[180px] min-h-0 overflow-hidden sm:h-full">
                {renderCard(currentItems[1], 'secondary')}
              </div>
              <div className="h-[180px] min-h-0 overflow-hidden sm:h-full">
                {renderCard(currentItems[2], 'secondary')}
              </div>
            </div>
          </>
        ) : currentItems.length === 2 ? (
          <>
            <div className="col-span-12 h-[240px] min-h-0 overflow-hidden sm:col-span-6 sm:h-full">
              {renderCard(currentItems[0], 'primary')}
            </div>
            <div className="col-span-12 h-[240px] min-h-0 overflow-hidden sm:col-span-6 sm:h-full">
              {renderCard(currentItems[1], 'primary')}
            </div>
          </>
        ) : (
          <div className="col-span-12 h-[360px] min-h-0 overflow-hidden sm:h-full">
            {renderCard(currentItems[0], 'solo')}
          </div>
        )}
      </div>

      {/* Minimalist Editorial Carousel Controls */}
      <div className="relative z-10 flex items-center justify-between gap-4 border-t border-white/20 pt-3.5">
        <div className="flex items-center gap-4">
          <span
            className="font-mono text-xs font-medium text-white tabular-nums whitespace-nowrap shrink-0"
            aria-live="polite"
          >
            {rangeLabel}
          </span>

          <div
            className="hidden items-center gap-1.5 sm:flex"
            role="tablist"
            aria-label="Catalogue slides"
          >
            {slides.map((_, idx) => {
              const active = idx === safeSlideIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Show slide ${idx + 1} of ${totalSlides}`}
                  onClick={() => setSlideIndex(idx)}
                  className={`h-1.5 rounded-full transition-all duration-200 ${
                    active
                      ? 'w-7 bg-[#d80063] ring-1 ring-white/60'
                      : 'w-2.5 bg-white/35 hover:bg-white/65'
                  }`}
                />
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/catalogue"
            className="mr-1 inline-flex items-center gap-1 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:text-[#cce5ff]"
          >
            <span>View all</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous 3 products"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-sm transition-colors hover:border-[#d80063] hover:bg-[#d80063] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next 3 products"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-sm transition-colors hover:border-[#d80063] hover:bg-[#d80063] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
