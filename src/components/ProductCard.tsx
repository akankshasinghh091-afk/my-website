import { Eye, Plus, Shirt } from 'lucide-react';
import { useState } from 'react';
import { formatINR, Product } from '../data/products';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
  onAddToBag: (product: Product, size: string) => void;
}

export function ProductCard({ product, onQuickView, onAddToBag }: ProductCardProps) {
  const [imgError, setImgError] = useState(false);
  const [secondImgError, setSecondImgError] = useState(false);

  const hasDiscount =
    typeof product.compareAtPrice === 'number' && product.compareAtPrice > product.price;
  const discountPct = hasDiscount
    ? Math.round(((product.compareAtPrice! - product.price) / product.compareAtPrice!) * 100)
    : 0;

  const defaultSize = product.sizes.includes('M')
    ? 'M'
    : product.sizes[Math.min(1, product.sizes.length - 1)] || product.sizes[0];

  return (
    <article className="group flex flex-col overflow-hidden rounded-[20px] border border-black/10 bg-[#FAFAFA] transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:border-black/25">
      {/* Product Media (3:4 portrait) */}
      <div className="p-2.5 pb-0 sm:p-3 sm:pb-0">
        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[16px] bg-[#F2F1EE]">
          <button
            type="button"
            onClick={() => onQuickView(product)}
            aria-label={`View details for ${product.title}`}
            className="block h-full w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#0D0D0F]"
          >
            {!imgError ? (
              <>
                <img
                  src={product.images[0]}
                  alt={product.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full rounded-[16px] object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
                {product.images[1] && !secondImgError && (
                  <img
                    src={product.images[1]}
                    alt={`${product.title} alternate view`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setSecondImgError(true)}
                    className="absolute inset-0 h-full w-full rounded-[16px] object-cover object-top opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100"
                  />
                )}
              </>
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#EFECE6] to-[#E3DFD7] p-6 text-center">
                <Shirt className="mb-3 h-8 w-8 text-[#71717A]" aria-hidden="true" />
                <p className="font-display text-sm font-semibold text-[#0D0D0F]">{product.title}</p>
              </div>
            )}
          </button>

          {/* Subtle Quick View button on hover / mobile accessible */}
          <button
            type="button"
            onClick={() => onQuickView(product)}
            aria-label={`Quick view ${product.title}`}
            className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-[#FAFAFA]/90 text-[#0D0D0F] opacity-90 backdrop-blur-sm transition-opacity duration-150 hover:bg-[#0D0D0F] hover:text-[#FAFAFA] md:opacity-0 md:group-hover:opacity-100 focus-visible:opacity-100 cursor-pointer"
          >
            <Eye className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          {/* Unboxed Metadata */}
          <div className="flex items-center justify-between gap-2 text-xs text-[#52525B]">
            <div className="flex items-center gap-1.5 truncate">
              <span className="capitalize font-medium">{product.category}</span>
              <span aria-hidden="true">·</span>
              <span>{product.productType}</span>
            </div>
            {hasDiscount ? (
              <span className="font-mono text-[11px] font-medium tabular-nums text-[#C93424] whitespace-nowrap shrink-0">
                Save {discountPct}%
              </span>
            ) : (
              <span className="text-[11px] text-[#71717A] whitespace-nowrap shrink-0">
                {product.fitNote}
              </span>
            )}
          </div>

          {/* Product Title */}
          <h3 className="mt-2 line-clamp-2 min-h-[2.75rem] font-display text-base font-semibold leading-snug text-[#0D0D0F]">
            <button
              type="button"
              onClick={() => onQuickView(product)}
              className="text-left hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D0D0F] cursor-pointer"
            >
              {product.title}
            </button>
          </h3>
        </div>

        {/* Price + Action Row */}
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-black/8 pt-3.5">
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-[15px] font-semibold tabular-nums text-[#0D0D0F]">
              {formatINR(product.price)}
            </span>
            {hasDiscount && (
              <span className="font-mono text-xs tabular-nums text-[#71717A] line-through">
                {formatINR(product.compareAtPrice!)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => onAddToBag(product, defaultSize)}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[12px] bg-[#0D0D0F] px-3.5 py-2 text-xs font-semibold text-[#FAFAFA] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#C93424] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D0D0F] cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Add ({defaultSize})</span>
          </button>
        </div>
      </div>
    </article>
  );
}
