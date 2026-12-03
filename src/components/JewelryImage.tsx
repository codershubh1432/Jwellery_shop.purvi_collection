import { useState } from 'react';
import { Gem } from 'lucide-react';

interface JewelryImageProps {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
}

/**
 * Renders product or hero photography with lazy loading, zero-broken-image
 * fallback styling, and strict referrer policy.
 */
export function JewelryImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  eager = false,
}: JewelryImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#FAF7F2] via-[#F2ECE1] to-[#E8E0D5] px-4 text-center"
      >
        <div className="w-12 h-12 rounded-full border border-[#C5A059]/40 flex items-center justify-center text-[#C5A059]">
          <Gem className="w-5 h-5" strokeWidth={1.5} />
        </div>
        <span className="font-serif text-sm text-[#1E1E1E] leading-snug line-clamp-2">
          {alt}
        </span>
        <span className="text-[11px] tracking-wider uppercase text-[#665F57]">
          Purvi Collection
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
