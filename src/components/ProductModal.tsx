import { Check, Shirt, ShoppingBag, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { formatINR, Product } from '../data/products';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToBag: (product: Product, size: string) => void;
}

export function ProductModal({ product, onClose, onAddToBag }: ProductModalProps) {
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [activeImgIndex, setActiveImgIndex] = useState<number>(0);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (product) {
      const preferred = product.sizes.includes('M')
        ? 'M'
        : product.sizes[Math.min(1, product.sizes.length - 1)] || product.sizes[0];
      setSelectedSize(preferred);
      setActiveImgIndex(0);
      setAddedFeedback(false);
      setImgError(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const hasDiscount =
    typeof product.compareAtPrice === 'number' && product.compareAtPrice > product.price;

  const handleAdd = () => {
    onAddToBag(product, selectedSize || product.sizes[0]);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1200);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative grid max-h-[90vh] w-full max-w-3xl grid-cols-1 overflow-y-auto rounded-[20px] border border-black/15 bg-[#FAFAFA] md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-[#FAFAFA] text-[#0D0D0F] transition-colors hover:bg-[#0D0D0F] hover:text-[#FAFAFA] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left Image Column */}
        <div className="bg-[#F2F1EE] p-3 md:col-span-6">
          <div className="aspect-[3/4] w-full overflow-hidden rounded-[16px]">
            {!imgError ? (
              <img
                src={product.images[activeImgIndex] || product.images[0]}
                alt={product.title}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                <Shirt className="mb-2 h-8 w-8 text-[#71717A]" />
                <p className="text-sm font-medium text-[#0D0D0F]">{product.title}</p>
              </div>
            )}
          </div>
          {product.images.length > 1 && (
            <div className="mt-2.5 grid grid-cols-2 overflow-hidden rounded-[12px] border border-black/10">
              {product.images.map((src, idx) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => {
                    setActiveImgIndex(idx);
                    setImgError(false);
                  }}
                  className={`py-2.5 text-xs font-medium transition-colors cursor-pointer ${
                    activeImgIndex === idx
                      ? 'bg-[#0D0D0F] text-[#FAFAFA]'
                      : 'bg-[#F2F1EE] text-[#52525B] hover:text-[#0D0D0F]'
                  }`}
                >
                  View {idx + 1}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Purchase Module */}
        <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-[#52525B]">
              <span className="capitalize">{product.category}</span>
              <span aria-hidden="true">·</span>
              <span>{product.productType}</span>
              <span aria-hidden="true">·</span>
              <span>{product.fitNote}</span>
            </div>

            <h2
              id="modal-product-title"
              className="mt-3 font-display text-2xl font-bold leading-tight text-[#0D0D0F]"
            >
              {product.title}
            </h2>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="font-mono text-xl font-semibold tabular-nums text-[#0D0D0F]">
                {formatINR(product.price)}
              </span>
              {hasDiscount && (
                <span className="font-mono text-sm tabular-nums text-[#71717A] line-through">
                  {formatINR(product.compareAtPrice!)}
                </span>
              )}
              <span className="text-xs text-[#52525B]">Inclusive of all taxes</span>
            </div>

            {/* Size Selector */}
            <div className="mt-6 border-t border-black/10 pt-5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#0D0D0F]">Select Size</span>
                <span className="text-[#71717A]">Selected: {selectedSize}</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-h-[40px] min-w-[46px] rounded-[10px] border px-3 py-1.5 font-mono text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                        active
                          ? 'border-[#0D0D0F] bg-[#0D0D0F] text-[#FAFAFA]'
                          : 'border-black/15 bg-transparent text-[#0D0D0F] hover:border-[#0D0D0F]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 space-y-2 border-t border-black/10 pt-5 text-xs text-[#52525B]">
              <p>Dispatched within 24 hours from OFFMODE Surat Studio</p>
              <p>Free shipping on orders above ₹999 · Cash on Delivery available</p>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={handleAdd}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[12px] bg-[#0D0D0F] px-5 py-3 text-sm font-semibold text-[#FAFAFA] transition-colors hover:bg-[#27272A] cursor-pointer"
            >
              {addedFeedback ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Added to Bag</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                  <span>Add to Bag · {formatINR(product.price)}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
