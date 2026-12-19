import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { StoreProduct } from '@/types/catalog';
import { HeroCatalogueSlider } from '@/components/HeroCatalogueSlider';
import { SHOP_BASE_URL } from '@/lib/format';

interface HeroSectionProps {
  products: StoreProduct[];
  totalProducts: number;
}

export function HeroSection({ products, totalProducts }: HeroSectionProps) {
  return (
    <section className="pink-stage relative overflow-hidden border-b border-white/15 text-white">
      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:py-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Proposition */}
          <div className="flex flex-col justify-between lg:col-span-5 lg:py-2">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#ffd6e8] uppercase">
                Lake Victoria · Nairobi
              </p>
              <h1 className="mt-4 font-display text-[clamp(2.45rem,4.3vw,3.95rem)] leading-[1.05] font-semibold tracking-tight text-white [text-wrap:balance]">
                Fresh from Lake Victoria. Sealed for every table.
              </h1>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#ffe6f1] sm:text-base">
                Wild-caught tilapia, crispy omena, free-range Kienyeji chicken,
                and indigenous Kenyan greens—cleaned, sealed, and delivered with
                care from our Nairobi kitchens.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-3.5">
                <Link
                  href="/catalogue"
                  className="blue-action inline-flex h-11 items-center gap-2 rounded-lg px-5 text-sm font-semibold whitespace-nowrap shrink-0 ring-1 ring-white/25 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:h-12 sm:px-6"
                >
                  <span>Explore Catalogue</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={SHOP_BASE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-1.5 rounded-lg border border-white/35 bg-white/10 px-4 text-sm font-semibold text-white whitespace-nowrap shrink-0 backdrop-blur-sm transition-colors hover:border-white hover:bg-white/20 sm:h-12 sm:px-5"
                >
                  <span>Official Shop</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/20 pt-5 text-xs text-[#ffe1ee]">
              <span>
                <strong className="font-mono font-semibold text-white tabular-nums">
                  {totalProducts > 0 ? totalProducts : 19}
                </strong>{' '}
                cuts available
              </span>
              <span aria-hidden="true">·</span>
              <span>Jogoo Rd &amp; Lavington branches</span>
              <span aria-hidden="true">·</span>
              <span>Chilled &amp; travel-ready</span>
            </div>
          </div>

          {/* Right Sliding 3-Item Catalogue Triptych */}
          <div className="lg:col-span-7">
            <HeroCatalogueSlider products={products} />
          </div>
        </div>
      </div>
    </section>
  );
}
