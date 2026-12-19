'use client';

import { useEffect, useRef, useState } from 'react';
import { Fish } from 'lucide-react';

interface ProductImageProps {
  src: string | null | undefined;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export function ProductImage({
  src,
  fallbackSrc = '/images/tilapia-platter-hero.jpg',
  alt,
  className = '',
  priority = false,
}: ProductImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [useFallback, setUseFallback] = useState(false);
  const [completelyFailed, setCompletelyFailed] = useState(false);

  const activeSrc = useFallback ? fallbackSrc : src || fallbackSrc;

  // Handle images that already failed during SSR before client hydration attached onError.
  useEffect(() => {
    const el = imgRef.current;
    if (!el) return;
    if (el.complete && el.naturalWidth === 0) {
      if (!useFallback && activeSrc !== fallbackSrc) {
        setUseFallback(true);
      } else {
        setCompletelyFailed(true);
      }
    }
  }, [activeSrc, fallbackSrc, useFallback]);

  useEffect(() => {
    setUseFallback(false);
    setCompletelyFailed(false);
  }, [src]);

  if (!activeSrc || completelyFailed) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#fbebf4] via-[#f4f4f5] to-[#eaf2fb] p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Fish className="h-8 w-8 text-[#0066c4]/60" strokeWidth={1.5} aria-hidden="true" />
        <span className="mt-2 line-clamp-2 max-w-[18ch] text-xs font-medium text-[#52525b]">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      ref={imgRef}
      src={activeSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      onError={() => {
        if (!useFallback && activeSrc !== fallbackSrc) {
          setUseFallback(true);
        } else {
          setCompletelyFailed(true);
        }
      }}
      className={className}
    />
  );
}
