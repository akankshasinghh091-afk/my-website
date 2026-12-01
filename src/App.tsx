import { Check } from 'lucide-react';
import { useMemo, useState } from 'react';
import { AboutAndContact } from './components/AboutAndContact';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { CollectionSection } from './components/CollectionSection';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProductModal } from './components/ProductModal';
import { Product, PRODUCTS } from './data/products';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [bagItems, setBagItems] = useState<CartItem[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const featuredProducts = useMemo(() => PRODUCTS.filter((p) => p.featured), []);
  const menProducts = useMemo(() => PRODUCTS.filter((p) => p.category === 'men'), []);
  const womenProducts = useMemo(() => PRODUCTS.filter((p) => p.category === 'women'), []);
  const kidsProducts = useMemo(() => PRODUCTS.filter((p) => p.category === 'kids'), []);

  // 3 standout editorial lookbook items for the hero collage
  const lookbookProducts = useMemo(() => {
    return [
      PRODUCTS.find((p) => p.id === 'mens-relaxed-fit-black-suede-shaket-1264411') || PRODUCTS[0],
      PRODUCTS.find((p) => p.id === 'womens-beige-striped-shirt-layered-sweater-1276227') || PRODUCTS[6],
      PRODUCTS.find((p) => p.id === 'boys-regular-fit-green-colourblocked-co-ord-set-1262989') || PRODUCTS[12],
    ];
  }, []);

  const totalBagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToBag = (product: Product, size: string) => {
    setBagItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id && i.size === size);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id && i.size === size
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { product, size, quantity: 1 }];
    });

    setToastMessage(`Added ${product.title} (${size}) to Bag`);
    window.setTimeout(() => {
      setToastMessage((current) =>
        current === `Added ${product.title} (${size}) to Bag` ? null : current
      );
    }, 2400);
  };

  const handleUpdateQty = (productId: string, size: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, size: string) => {
    setBagItems((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.size === size))
    );
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#0D0D0F]">
      <Navbar bagCount={totalBagCount} onOpenBag={() => setBagOpen(true)} />

      <main>
        <Hero lookbookProducts={lookbookProducts} onQuickView={setSelectedProduct} />

        {/* 01. Featured Products */}
        <CollectionSection
          id="featured"
          indexLabel="01. Featured Drops"
          title="Curated Streetwear & Everyday Icons"
          subtitle="Standout silhouettes across Men, Women, and Kids—selected for sharp proportions and honest everyday pricing."
          products={featuredProducts}
          surfaceVariant="stone"
          exploreHref="#men"
          exploreLabel="Explore Collection"
          onQuickView={setSelectedProduct}
          onAddToBag={handleAddToBag}
        />

        {/* 02. Men Collection */}
        <CollectionSection
          id="men"
          indexLabel="02. Men Collection"
          title="Structured Outerwear, Fleece & Utility Denim"
          subtitle="Relaxed-fit shakets, striped drop-shoulder sweatshirts, textured trousers, and carpenter jeans built for effortless layering."
          products={menProducts}
          surfaceVariant="light"
          exploreHref="#women"
          exploreLabel="Explore Women"
          onQuickView={setSelectedProduct}
          onAddToBag={handleAddToBag}
        />

        {/* 03. Women Collection */}
        <CollectionSection
          id="women"
          indexLabel="03. Women Collection"
          title="Layered Knits, Co-Ord Sets & Statement Denim"
          subtitle="From 2-in-1 striped layered sweaters and washed denim shirt dresses to gingham lace co-ord sets."
          products={womenProducts}
          surfaceVariant="stone"
          exploreHref="#kids"
          exploreLabel="Explore Kids"
          onQuickView={setSelectedProduct}
          onAddToBag={handleAddToBag}
        />

        {/* 04. Kids Collection */}
        <CollectionSection
          id="kids"
          indexLabel="04. Kids Collection"
          title="Play-Ready Colourblocks, Skater Dresses & Denim"
          subtitle="Breathable cotton sets, soft-washed denim, and vibrant graphic tees designed for comfort in motion."
          products={kidsProducts}
          surfaceVariant="light"
          exploreHref="#about"
          exploreLabel="Our Surat Story"
          onQuickView={setSelectedProduct}
          onAddToBag={handleAddToBag}
        />

        <AboutAndContact />
      </main>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToBag={handleAddToBag}
      />

      <CartDrawer
        isOpen={bagOpen}
        items={bagItems}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearBag={() => setBagItems([])}
      />

      {/* Non-intrusive Add-to-Bag confirmation toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-[14px] border border-black/15 bg-[#0D0D0F] px-4 py-3 text-xs font-medium text-[#FAFAFA] shadow-lg"
        >
          <Check className="h-3.5 w-3.5 text-[#FAFAFA]" aria-hidden="true" />
          <span className="max-w-[240px] truncate">{toastMessage}</span>
          <button
            type="button"
            onClick={() => setBagOpen(true)}
            className="ml-2 border-l border-white/20 pl-2.5 font-semibold underline hover:text-[#D4D4D8] cursor-pointer"
          >
            View Bag
          </button>
        </div>
      )}
    </div>
  );
}
