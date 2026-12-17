import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { DaylightStudio } from './components/DaylightStudio';
import { CollectionSection } from './components/CollectionSection';
import { GallerySection } from './components/GallerySection';
import { EngineeringSection } from './components/EngineeringSection';
import { ConsultationSection } from './components/ConsultationSection';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { CartItem, Lang, ProductItem } from './data/catalog';

const STORAGE_KEY = 'smart_home_curtains_jeddah_bag_v1';

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [bagItems, setBagItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bagItems));
    } catch {
      // Ignore storage quota errors in restricted sandboxes
    }
  }, [bagItems]);

  const addItemToBag = (newItem: CartItem, openDrawer = true) => {
    setBagItems((prev) => {
      const existingIndex = prev.findIndex((i) => i.cartItemId === newItem.cartItemId);
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + newItem.quantity,
        };
        return updated;
      }
      return [...prev, newItem];
    });
    if (openDrawer) {
      setIsBagOpen(true);
    }
  };

  const handleQuickAddProduct = (product: ProductItem) => {
    const defaultVariant = product.variants[0];
    addItemToBag({
      cartItemId: `${product.id}-${defaultVariant.id}`,
      productId: product.id,
      name: lang === 'ar' ? product.nameAr : product.name,
      variantLabel: lang === 'ar' ? defaultVariant.labelAr : defaultVariant.label,
      specsSummary: lang === 'ar' ? product.unitLabelAr : product.unitLabel,
      unitPrice: product.price + defaultVariant.priceDelta,
      quantity: 1,
      imageUrl: product.imageUrl,
    });
  };

  const handleUpdateQty = (cartItemId: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.cartItemId === cartItemId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (cartItemId: string) => {
    setBagItems((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const totalBagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen flex flex-col bg-[#F8F7F4] text-[#18181B]"
    >
      <Navbar bagCount={totalBagCount} lang={lang} onOpenBag={() => setIsBagOpen(true)} />

      <main className="flex-1">
        <HeroSection lang={lang} onToggleLang={() => setLang((l) => (l === 'en' ? 'ar' : 'en'))} />
        <DaylightStudio lang={lang} onAddConfiguredItem={(item) => addItemToBag(item, true)} />
        <CollectionSection
          lang={lang}
          onSelectProduct={(product) => setSelectedProduct(product)}
          onQuickAdd={handleQuickAddProduct}
        />
        <GallerySection lang={lang} />
        <EngineeringSection lang={lang} />
        <ConsultationSection lang={lang} />
      </main>

      <ProductModal
        key={selectedProduct?.id ?? 'closed'}
        lang={lang}
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToBag={(item) => addItemToBag(item, true)}
      />

      <CartDrawer
        lang={lang}
        isOpen={isBagOpen}
        items={bagItems}
        onClose={() => setIsBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearBag={() => setBagItems([])}
      />
    </div>
  );
}
