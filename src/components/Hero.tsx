import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { formatINR, Product } from '../data/products';

interface HeroProps {
  lookbookProducts: Product[];
  onQuickView: (product: Product) => void;
}

export function Hero({ lookbookProducts, onQuickView }: HeroProps) {
  const lead = lookbookProducts[0];
  const secondaryTop = lookbookProducts[1];
  const secondaryBottom = lookbookProducts[2];

  return (
    <section id="top" className="border-b border-black/10 bg-[#FAFAFA]">
      <div className="mx-auto max-w-[1360px] px-4 pt-8 pb-10 sm:px-6 sm:pt-12 sm:pb-14 lg:px-10 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="flex flex-col justify-between lg:col-span-6 lg:py-4">
            <div>
              <div className="mb-5 flex flex-wrap items-center gap-2 text-xs font-medium tracking-wide text-[#52525B]">
                <span>OFFMODE Studio</span>
                <span aria-hidden="true">·</span>
                <span>Surat, Gujarat</span>
                <span aria-hidden="true">·</span>
                <span>Men, Women &amp; Kids</span>
              </div>

              <h1 className="font-display text-[clamp(2.5rem,5.2vw,4.5rem)] font-extrabold leading-[0.98] tracking-[-0.03em] text-[#0D0D0F] text-balance">
                Switch Off Ordinary.
                <span className="mt-1 block text-[#52525B]">Dress in OFFMODE.</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#3F3F46] sm:text-lg">
                Experimental silhouettes, clean everyday layers, and Gen-Z street energy—curated
                for Men, Women, and Kids without the inflated price tag.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#featured"
                  className="inline-flex min-h-[46px] items-center gap-2.5 rounded-[12px] bg-[#0D0D0F] px-6 py-3 text-sm font-semibold text-[#FAFAFA] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#27272A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D0D0F]"
                >
                  <span>Shop Now</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#men"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-[12px] border border-[#0D0D0F]/25 bg-transparent px-6 py-3 text-sm font-semibold text-[#0D0D0F] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#0D0D0F] hover:bg-[#F1F0EC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D0D0F]"
                >
                  <span>Explore Collection</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Category Jump Links */}
            <div className="mt-10 border-t border-black/10 pt-6">
              <p className="mb-3 text-xs font-medium tracking-wide text-[#71717A]">
                Jump directly to a drop
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#men"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-[12px] border border-black/12 bg-[#F2F1EE] px-4 py-2 text-xs font-semibold text-[#0D0D0F] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#0D0D0F] hover:bg-[#E8E6E1]"
                >
                  <span>Men&apos;s Drop</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#52525B]" aria-hidden="true" />
                </a>
                <a
                  href="#women"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-[12px] border border-black/12 bg-[#F2F1EE] px-4 py-2 text-xs font-semibold text-[#0D0D0F] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#0D0D0F] hover:bg-[#E8E6E1]"
                >
                  <span>Women&apos;s Edit</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#52525B]" aria-hidden="true" />
                </a>
                <a
                  href="#kids"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-[12px] border border-black/12 bg-[#F2F1EE] px-4 py-2 text-xs font-semibold text-[#0D0D0F] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#0D0D0F] hover:bg-[#E8E6E1]"
                >
                  <span>Kids&apos; Studio</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#52525B]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Lookbook Collage (Authentic OWND product imagery) */}
          <div className="grid grid-cols-12 gap-3 sm:gap-4 lg:col-span-6">
            {lead && (
              <button
                type="button"
                onClick={() => onQuickView(lead)}
                className="group relative col-span-7 overflow-hidden rounded-[18px] bg-[#F2F1EE] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D0D0F]"
              >
                <div className="aspect-[3/4] h-full w-full overflow-hidden">
                  <img
                    src={lead.images[0]}
                    alt={lead.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-4 text-[#FAFAFA]">
                  <div className="flex items-center gap-2 text-[11px] font-medium text-[#FAFAFA]/80">
                    <span className="capitalize">{lead.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{lead.productType}</span>
                  </div>
                  <p className="mt-0.5 line-clamp-1 font-display text-sm font-semibold sm:text-base">
                    {lead.title}
                  </p>
                  <p className="mt-0.5 font-mono text-xs tabular-nums text-[#FAFAFA]/90">
                    {formatINR(lead.price)}
                  </p>
                </div>
              </button>
            )}

            <div className="col-span-5 grid grid-rows-2 gap-3 sm:gap-4">
              {secondaryTop && (
                <button
                  type="button"
                  onClick={() => onQuickView(secondaryTop)}
                  className="group relative overflow-hidden rounded-[18px] bg-[#F2F1EE] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D0D0F]"
                >
                  <div className="aspect-[3/4] h-full w-full overflow-hidden">
                    <img
                      src={secondaryTop.images[0]}
                      alt={secondaryTop.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-3 text-[#FAFAFA]">
                    <p className="line-clamp-1 font-display text-xs font-semibold sm:text-sm">
                      {secondaryTop.title}
                    </p>
                    <p className="mt-0.5 font-mono text-xs tabular-nums text-[#FAFAFA]/90">
                      {formatINR(secondaryTop.price)}
                    </p>
                  </div>
                </button>
              )}

              {secondaryBottom && (
                <button
                  type="button"
                  onClick={() => onQuickView(secondaryBottom)}
                  className="group relative overflow-hidden rounded-[18px] bg-[#F2F1EE] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D0D0F]"
                >
                  <div className="aspect-[3/4] h-full w-full overflow-hidden">
                    <img
                      src={secondaryBottom.images[0]}
                      alt={secondaryBottom.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-3 text-[#FAFAFA]">
                    <p className="line-clamp-1 font-display text-xs font-semibold sm:text-sm">
                      {secondaryBottom.title}
                    </p>
                    <p className="mt-0.5 font-mono text-xs tabular-nums text-[#FAFAFA]/90">
                      {formatINR(secondaryBottom.price)}
                    </p>
                  </div>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Proof Strip */}
        <div className="mt-10 grid grid-cols-2 overflow-hidden rounded-[16px] border border-black/10 bg-[#F2F1EE] sm:grid-cols-4">
          <div className="border-b border-r border-black/10 p-4 sm:border-b-0 sm:p-5">
            <p className="font-mono text-sm font-medium tabular-nums text-[#0D0D0F] sm:text-base">
              ₹179 – ₹1,699
            </p>
            <p className="mt-1 text-xs text-[#52525B]">Accessible everyday drops</p>
          </div>
          <div className="border-b border-black/10 p-4 sm:border-b-0 sm:border-r sm:p-5">
            <p className="font-display text-sm font-bold text-[#0D0D0F] sm:text-base">
              Men, Women &amp; Kids
            </p>
            <p className="mt-1 text-xs text-[#52525B]">Curated full-family streetwear</p>
          </div>
          <div className="border-r border-black/10 p-4 sm:p-5">
            <p className="font-display text-sm font-bold text-[#0D0D0F] sm:text-base">
              Surat, Gujarat
            </p>
            <p className="mt-1 text-xs text-[#52525B]">Rooted in India&apos;s textile hub</p>
          </div>
          <div className="p-4 sm:p-5">
            <p className="font-mono text-sm font-medium tabular-nums text-[#0D0D0F] sm:text-base">
              Free Delivery ₹999+
            </p>
            <p className="mt-1 text-xs text-[#52525B]">24h dispatch &amp; COD ready</p>
          </div>
        </div>
      </div>
    </section>
  );
}
