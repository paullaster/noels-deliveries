import React from 'react';

interface BrandMarkProps {
  inverted?: boolean;
  size?: 'header' | 'footer';
}

export function BrandMark({ inverted = false, size = 'header' }: BrandMarkProps) {
  const frameClass =
    size === 'footer'
      ? 'h-[80px] w-[196px] sm:h-[88px] sm:w-[216px]'
      : 'h-11 w-[112px] sm:h-12 sm:w-[124px]';

  return (
    <span
      className={`relative inline-flex items-center justify-center overflow-hidden whitespace-nowrap shrink-0 ${frameClass} ${
        inverted
          ? 'rounded-xl bg-white shadow-[0_6px_18px_-8px_rgba(0,26,56,0.5)]'
          : ''
      }`}
    >
      <img
        src="/assets/aistudio/image_ba616042.png"
        alt="Noels Fish Delivery — Fresh Fish, Swift Delivery"
        width={4722}
        height={2258}
        className="pointer-events-none h-full w-full scale-[1.24] object-contain select-none"
      />
    </span>
  );
}
