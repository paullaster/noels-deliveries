'use client';

import { useState } from 'react';
import { ProductImage } from '@/components/ProductImage';

interface ProductGalleryProps {
  name: string;
  images: string[];
  fallbackSrc?: string;
}

export function ProductGallery({
  name,
  images,
  fallbackSrc,
}: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeUrl = images[activeIndex] ?? null;

  return (
    <div className="space-y-3">
      <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#c4dcf2] bg-[#e2eef9]">
        <ProductImage
          src={activeUrl}
          fallbackSrc={fallbackSrc}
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
                className={`aspect-[4/3] overflow-hidden rounded-lg border bg-[#e2eef9] transition-all ${
                  isSelected
                    ? 'border-[#d80063] ring-2 ring-[#d80063]/30'
                    : 'border-[#c4dcf2] opacity-80 hover:opacity-100'
                }`}
              >
                <ProductImage
                  src={url}
                  fallbackSrc={fallbackSrc}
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
