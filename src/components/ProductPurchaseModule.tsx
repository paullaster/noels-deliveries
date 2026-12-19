'use client';

import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Minus,
  Plus,
  ShoppingBag,
} from 'lucide-react';
import type { StoreProduct } from '@/types/catalog';
import { useBasket } from '@/components/BasketContext';
import {
  buildWhatsAppOrderUrl,
  formatKes,
  formatProductTitle,
  getShopProductUrl,
} from '@/lib/format';

interface ProductPurchaseModuleProps {
  product: StoreProduct;
}

export function ProductPurchaseModule({ product }: ProductPurchaseModuleProps) {
  const { addItem, openDrawer } = useBasket();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const outOfStock = product.stockQuantity <= 0;

  const handleAddToBasket = () => {
    if (outOfStock) return;
    addItem(product, quantity);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  const whatsappMessage = `Hello Noels Fish Delivery, I would like to order ${quantity}x ${formatProductTitle(product.name)} (${formatKes(product.price)} / ${product.baseUnitName}).`;

  return (
    <div className="space-y-6 rounded-2xl border border-[#f0c7da] bg-white p-6 shadow-[0_18px_36px_-26px_rgba(153,0,70,0.45)] sm:p-7">
      <div className="flex items-baseline justify-between gap-4 border-b border-[#f5d9e6] pb-5">
        <div>
          <p className="font-mono text-2xl font-semibold text-[#1e0a14] tabular-nums sm:text-3xl">
            {formatKes(product.price)}
          </p>
          <p className="mt-1 text-xs text-[#664454]">
            Per {product.baseUnitName.toLowerCase()} ·{' '}
            {product.isTaxInclusive ? `${product.taxRate}% VAT included` : 'Plus VAT'}
          </p>
        </div>

        <p
          className={`font-mono text-xs font-semibold tabular-nums ${
            outOfStock ? 'text-[#b00050]' : 'text-[#0066c4]'
          }`}
        >
          {outOfStock ? 'Out of stock' : `${product.stockQuantity} in stock`}
        </p>
      </div>

      {/* Quantity Stepper & Blue Primary Add Action */}
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <div className="inline-flex h-12 items-center rounded-lg border border-[#f0c7da] bg-[#fdf2f7]">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="inline-flex h-12 w-11 items-center justify-center text-[#664454] hover:text-[#1e0a14]"
              aria-label="Decrease quantity"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="w-10 text-center font-mono text-sm font-semibold text-[#1e0a14] tabular-nums">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              className="inline-flex h-12 w-11 items-center justify-center text-[#664454] hover:text-[#1e0a14]"
              aria-label="Increase quantity"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            disabled={outOfStock}
            onClick={handleAddToBasket}
            className={`inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold text-white transition-colors ${
              added
                ? 'bg-[#d80063] hover:bg-[#b00050]'
                : 'blue-action'
            } disabled:cursor-not-allowed disabled:bg-[#e8d5de] disabled:text-[#8f6076] disabled:shadow-none`}
          >
            {added ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Added to Basket</span>
              </>
            ) : (
              <>
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                <span>
                  Add to Basket · {formatKes(product.price * quantity)}
                </span>
              </>
            )}
          </button>
        </div>

        {added && (
          <button
            type="button"
            onClick={openDrawer}
            className="inline-flex h-10 w-full items-center justify-center rounded-lg border border-[#0066c4] bg-[#e6f0fb] text-xs font-semibold text-[#0054a3] transition-colors hover:bg-[#d5e6f8]"
          >
            Open Order Basket &amp; Dispatch Summary
          </button>
        )}

        <div className="grid grid-cols-1 gap-2.5 pt-1 sm:grid-cols-2">
          <a
            href={getShopProductUrl(product.slug)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center justify-center gap-1.5 rounded-lg border border-[#f0c7da] bg-[#fdf2f7] px-4 text-xs font-semibold text-[#1e0a14] transition-colors hover:border-[#d80063] hover:text-[#b00050]"
          >
            <span>Buy on Official Shop</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <a
            href={buildWhatsAppOrderUrl(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center justify-center gap-1.5 rounded-lg border border-[#0066c4]/30 bg-white px-4 text-xs font-semibold text-[#0066c4] transition-colors hover:border-[#0066c4] hover:bg-[#e6f0fb]"
          >
            <span>Order via WhatsApp</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
