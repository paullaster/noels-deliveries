'use client';

import { useState } from 'react';
import { ProductImage } from '@/components/ProductImage';

interface ProductGalleryProps {
  name: string;
  images: string[];
}

export function ProductGallery({ name, images }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeUrl = images[activeIndex] ?? null;

  return (
    <div className="space-y-3">
      <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#f0c7da] bg-[#fae6ef]">
        <ProductImage
          src={activeUrl}
          alt={name}
          priority
          className="h-full w-full object-cover"
        />
      </div>

      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-3">
          {images.map((url, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={`${url}-${idx}`}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View ${name} photo ${idx + 1}`}
                className={`aspect-[4/3] overflow-hidden rounded-lg border bg-[#fae6ef] transition-all ${
                  isSelected
                    ? 'border-[#0066c4] ring-2 ring-[#0066c4]/30'
                    : 'border-[#f0c7da] opacity-80 hover:opacity-100'
                }`}
              >
                <ProductImage
                  src={url}
                  alt={`${name} thumbnail ${idx + 1}`}
                  className="h-full w-full object-cover"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
