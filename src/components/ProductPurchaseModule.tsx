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
    <div className="space-y-6 rounded-2xl border border-[#c4dcf2] bg-white p-6 shadow-[0_18px_36px_-26px_rgba(0,68,133,0.45)] sm:p-7">
      <div className="flex items-baseline justify-between gap-4 border-b border-[#d5e5f5] pb-5">
        <div>
          <p className="font-mono text-2xl font-semibold text-[#08192b] tabular-nums sm:text-3xl">
            {formatKes(product.price)}
          </p>
          <p className="mt-1 text-xs text-[#3f5872]">
            Per {product.baseUnitName.toLowerCase()} ·{' '}
            {product.isTaxInclusive ? `${product.taxRate}% VAT included` : 'Plus VAT'}
          </p>
        </div>

        <p
          className={`font-mono text-xs font-semibold tabular-nums ${
            outOfStock ? 'text-[#00529e]' : 'text-[#d80063]'
          }`}
        >
          {outOfStock ? 'Out of stock' : `${product.stockQuantity} in stock`}
        </p>
      </div>

      {/* Quantity Stepper & Blue Primary Add Action */}
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <div className="inline-flex h-12 items-center rounded-lg border border-[#c4dcf2] bg-[#f0f6fc]">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="inline-flex h-12 w-11 items-center justify-center text-[#3f5872] hover:text-[#08192b]"
              aria-label="Decrease quantity"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="w-10 text-center font-mono text-sm font-semibold text-[#08192b] tabular-nums">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              className="inline-flex h-12 w-11 items-center justify-center text-[#3f5872] hover:text-[#08192b]"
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
                ? 'bg-[#0066c4] hover:bg-[#00529e]'
                : 'pink-action'
            } disabled:cursor-not-allowed disabled:bg-[#d5e0eb] disabled:text-[#5f7b98] disabled:shadow-none`}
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
            className="inline-flex h-10 w-full items-center justify-center rounded-lg border border-[#d80063] bg-[#fae6ef] text-xs font-semibold text-[#b00050] transition-colors hover:bg-[#f5cfe0]"
          >
            Open Order Basket &amp; Dispatch Summary
          </button>
        )}

        <div className="grid grid-cols-1 gap-2.5 pt-1 sm:grid-cols-2">
          <a
            href={getShopProductUrl(product.slug)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center justify-center gap-1.5 rounded-lg border border-[#c4dcf2] bg-[#f0f6fc] px-4 text-xs font-semibold text-[#08192b] transition-colors hover:border-[#0066c4] hover:text-[#00529e]"
          >
            <span>Buy on Official Shop</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <a
            href={buildWhatsAppOrderUrl(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center justify-center gap-1.5 rounded-lg border border-[#d80063]/30 bg-white px-4 text-xs font-semibold text-[#d80063] transition-colors hover:border-[#d80063] hover:bg-[#fae6ef]"
          >
            <span>Order via WhatsApp</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
