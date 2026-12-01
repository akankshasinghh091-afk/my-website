import { ArrowUpRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Product } from '../data/products';
import { ProductCard } from './ProductCard';

interface CollectionSectionProps {
  id: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  products: Product[];
  surfaceVariant?: 'light' | 'stone';
  exploreHref?: string;
  exploreLabel?: string;
  onQuickView: (product: Product) => void;
  onAddToBag: (product: Product, size: string) => void;
}

export function CollectionSection({
  id,
  indexLabel,
  title,
  subtitle,
  products,
  surfaceVariant = 'light',
  exploreHref,
  exploreLabel = 'Explore Collection',
  onQuickView,
  onAddToBag,
}: CollectionSectionProps) {
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const filterTypes = useMemo(() => {
    const unique = Array.from(new Set(products.map((p) => p.productType)));
    return unique.length > 1 ? ['All', ...unique] : [];
  }, [products]);

  const filteredProducts = useMemo(() => {
    if (activeFilter === 'All') return products;
    return products.filter((p) => p.productType === activeFilter);
  }, [products, activeFilter]);

  const bgClass = surfaceVariant === 'stone' ? 'bg-[#F2F1EE]' : 'bg-[#FAFAFA]';

  return (
    <section id={id} className={`border-b border-black/10 ${bgClass}`}>
      <div className="mx-auto max-w-[1360px] px-4 py-14 sm:px-6 sm:py-18 lg:px-10 lg:py-20">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-black/10 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium text-[#52525B]">{indexLabel}</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0D0D0F] sm:text-4xl text-balance">
              {title}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#52525B] sm:text-base">{subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Interactive Filter Tabs */}
            {filterTypes.length > 0 && (
              <div
                role="tablist"
                aria-label={`${title} category filters`}
                className="flex flex-wrap items-center gap-1 rounded-[12px] border border-black/12 bg-[#FAFAFA] p-1"
              >
                {filterTypes.map((type) => {
                  const isActive = activeFilter === type;
                  return (
                    <button
                      key={type}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      onClick={() => setActiveFilter(type)}
                      className={`min-h-[34px] rounded-[8px] px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#0D0D0F] text-[#FAFAFA]'
                          : 'text-[#52525B] hover:text-[#0D0D0F]'
                      }`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
            )}

            {exploreHref && (
              <a
                href={exploreHref}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-[12px] border border-[#0D0D0F]/25 px-4 py-2 text-xs font-semibold text-[#0D0D0F] whitespace-nowrap shrink-0 transition-colors hover:border-[#0D0D0F] hover:bg-[#0D0D0F] hover:text-[#FAFAFA]"
              >
                <span>{exploreLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        {/* Uniform 3-Column Product Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {filteredProducts.map((product) => (
            <ProductCard
              key={`${id}-${product.id}`}
              product={product}
              onQuickView={onQuickView}
              onAddToBag={onAddToBag}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
