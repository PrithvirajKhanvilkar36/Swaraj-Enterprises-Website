import { useState } from 'react';
import { ShieldCheck, Smartphone, Headphones } from 'lucide-react';
import type { ProductCategory } from '../data/storeConfig';

interface ProductMediaProps {
  src?: string;
  alt: string;
  title: string;
  brand: string;
  category: ProductCategory;
  visualCode?: string;
  accentTone?: string;
  className?: string;
}

/**
 * Resilient product media container implementing the zero-broken-image policy.
 * Renders studio photography when provided, or a clean typographic studio card
 * fallback if no image is assigned or an asset fails to load.
 */
export function ProductMedia({
  src,
  alt,
  title,
  brand,
  category,
  visualCode,
  accentTone = 'from-slate-100 via-slate-50 to-slate-200',
  className = 'aspect-[4/3]',
}: ProductMediaProps) {
  const [hasError, setHasError] = useState(false);

  if (src && !hasError) {
    return (
      <div className={`relative w-full overflow-hidden bg-slate-100 ${className}`}>
        <img
          src={src}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  const FallbackIcon =
    category === 'smartphone'
      ? Smartphone
      : brand.toLowerCase().includes('audio')
        ? Headphones
        : ShieldCheck;

  return (
    <div
      className={`relative flex w-full flex-col justify-between overflow-hidden bg-gradient-to-br ${accentTone} p-6 ${className}`}
      role="img"
      aria-label={alt}
    >
      <div className="flex items-center justify-between text-slate-600">
        <span className="text-xs font-medium tracking-wide text-slate-600">{brand}</span>
        <FallbackIcon className="h-5 w-5 text-slate-500" aria-hidden="true" />
      </div>

      <div className="my-auto py-3">
        <p className="font-display text-2xl font-semibold tracking-tight text-slate-900">
          {visualCode ?? title}
        </p>
        <p className="mt-1 text-sm text-slate-600">{title}</p>
      </div>

      <div className="flex items-center justify-between border-t border-slate-900/10 pt-3 text-xs text-slate-600">
        <span>Available in Sawarde</span>
        <span>Swara Enterprises</span>
      </div>
    </div>
  );
}
