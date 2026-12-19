'use client';

import React, { useEffect } from 'react';
import {
  ArrowUpRight,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { useBasket } from '@/components/BasketContext';
import { ProductImage } from '@/components/ProductImage';
import {
  buildShopCheckoutHandoffUrl,
  buildWhatsAppOrderUrl,
  formatKes,
} from '@/lib/format';

export function BasketDrawer() {
  const {
    items,
    totalCount,
    subtotal,
    isOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    clearBasket,
  } = useBasket();

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        closeDrawer();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, closeDrawer]);

  if (!isOpen) return null;

  const checkoutUrl = buildShopCheckoutHandoffUrl(
    items.map((item) => ({ id: item.id, quantity: item.quantity })),
  );

  const whatsAppText = [
    'Hello Noels Fish Delivery, I would like to order:',
    '',
    ...items.map(
      (item) =>
        `- ${item.quantity}x ${item.name} (${formatKes(item.price)} / ${item.baseUnitName}) = ${formatKes(item.price * item.quantity)}`,
    ),
    '',
    `Estimated Subtotal: ${formatKes(subtotal)}`,
  ].join('\n');

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Order Basket"
    >
      <div className="fixed inset-0" onClick={closeDrawer} aria-hidden="true" />
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        {/* Berry Pink Drawer Header */}
        <div className="pink-stage flex items-center justify-between px-6 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-white" aria-hidden="true" />
            <h2 className="font-display text-xl font-semibold text-white">
              Order Basket
            </h2>
            <span className="font-mono text-xs text-[#ffd6e8] tabular-nums">
              ({totalCount})
            </span>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-white/90 transition-colors hover:bg-white/15 hover:text-white"
            aria-label="Close basket"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Drawer Content */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#fbebf4] text-[#d80063]">
                <ShoppingBag className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-[#1e0a14]">
                Your basket is empty
              </h3>
              <p className="mt-1.5 max-w-xs text-sm text-[#664454]">
                Select fresh Lake Victoria tilapia, crispy omena, Kienyeji
                chicken, or farm greens from the catalogue.
              </p>
              <button
                type="button"
                onClick={closeDrawer}
                className="blue-action mt-6 inline-flex h-10 items-center justify-center rounded-lg px-5 text-sm font-semibold transition-colors"
              >
                Explore Catalogue
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              <ul className="divide-y divide-[#f0d8e3]">
                {items.map((item) => (
                  <li key={item.id} className="flex gap-4 py-4 first:pt-0">
                    <div className="h-20 w-24 shrink-0 overflow-hidden rounded-lg bg-[#fae6ef]">
                      <ProductImage
                        src={item.imageUrl}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-xs text-[#664454]">{item.category}</p>
                          <p className="truncate text-sm font-semibold text-[#1e0a14]">
                            {item.name}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[#664454] transition-colors hover:bg-[#fae6ef] hover:text-[#d80063]"
                          aria-label={`Remove ${item.name}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-2 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-lg border border-[#e8cad8]">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            className="inline-flex h-8 w-8 items-center justify-center text-[#664454] hover:text-[#1e0a14]"
                            aria-label={`Decrease ${item.name} quantity`}
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-8 text-center font-mono text-xs font-medium text-[#1e0a14] tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            className="inline-flex h-8 w-8 items-center justify-center text-[#664454] hover:text-[#1e0a14]"
                            aria-label={`Increase ${item.name} quantity`}
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <span className="font-mono text-sm font-semibold text-[#1e0a14] tabular-nums">
                          {formatKes(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="flex justify-end border-t border-[#f0d8e3] pt-3 text-xs">
                <button
                  type="button"
                  onClick={clearBasket}
                  className="font-semibold text-[#b00050] hover:underline"
                >
                  Clear
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && (
          <div className="border-t border-[#f0c7da] bg-[#fdf2f7] px-6 py-4">
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-[#664454]">Estimated Subtotal</span>
              <span className="font-mono text-lg font-semibold text-[#1e0a14] tabular-nums">
                {formatKes(subtotal)}
              </span>
            </div>
            <div className="mt-4 flex flex-col gap-2">
              <a
                href={checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="blue-action inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-lg px-5 text-sm font-semibold transition-colors"
              >
                <span>Proceed to Checkout</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={buildWhatsAppOrderUrl(whatsAppText)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-lg border border-[#e3b2c8] bg-white px-4 text-xs font-semibold text-[#b00050] transition-colors hover:border-[#b00050] hover:bg-[#fae6ef]"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Order via WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
