import { Search, Plus, ArrowUpRight, SlidersHorizontal } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Lang, PRODUCTS, ProductCategory, ProductItem } from '../data/catalog';

interface CollectionSectionProps {
  lang: Lang;
  onSelectProduct: (product: ProductItem) => void;
  onQuickAdd: (product: ProductItem) => void;
}

type CategoryFilter = 'All' | ProductCategory;

export function CollectionSection({ lang, onSelectProduct, onQuickAdd }: CollectionSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
      const matchesSearch =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.nameAr.includes(q) ||
        product.kicker.toLowerCase().includes(q) ||
        product.kickerAr.includes(q) ||
        product.shortSpec.toLowerCase().includes(q) ||
        product.shortSpecAr.includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const categories: { id: CategoryFilter; en: string; ar: string }[] = [
    { id: 'All', en: 'All Services', ar: 'جميع الخدمات' },
    { id: 'Smart Tracks', en: 'Smart Tracks', ar: 'المسارات الذكية' },
    { id: 'Curtains', en: 'Curtains', ar: 'الستائر' },
    { id: 'Blinds', en: 'Blinds', ar: 'الرول والعمودية' },
    { id: 'Upholstery', en: 'Majlis & Sofas', ar: 'الكنب والمجالس' },
  ];

  return (
    <section id="collection" className="py-16 lg:py-24 border-b border-[#E4E2DC] bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Filter & Search Toolbar */}
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-wide text-[#8C6239] mb-2">
              {lang === 'ar' ? '٠٢. الكتالوج والخدمات' : '02. Products & Tailoring Services'}
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-medium text-[#18181B] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              {lang === 'ar'
                ? 'تفصيل الستائر الذكية، الرول بلاك أوت، وتنجيد المجالس.'
                : 'Smart curtains, blackout blinds & custom Majlis upholstery.'}
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {/* Segmented Filter Control */}
            <div
              role="tablist"
              aria-label="Filter collection by category"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F4F2ED] rounded-lg border border-[#E4E2DC]"
            >
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    activeCategory === cat.id
                      ? 'bg-white text-[#18181B] shadow-xs'
                      : 'text-[#52525B] hover:text-[#18181B]'
                  }`}
                >
                  {lang === 'ar' ? cat.ar : cat.en}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative min-w-[210px]">
              <Search
                className="w-4 h-4 text-[#71717A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={lang === 'ar' ? 'ابحث عن ستارة أو مجلس...' : 'Search curtains, majlis, blinds...'}
                aria-label="Search Smart Home Curtains services"
                className="w-full pl-9 pr-3 py-2 text-xs text-[#18181B] bg-[#F8F7F4] border border-[#E4E2DC] rounded-lg placeholder:text-[#71717A] focus:outline-none focus:border-[#8C6239]"
              />
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-16 text-center border border-[#E4E2DC] rounded-xl bg-[#F8F7F4]">
            <SlidersHorizontal className="w-6 h-6 text-[#71717A] mx-auto mb-3" aria-hidden="true" />
            <p className="text-sm font-medium text-[#18181B]">
              {lang === 'ar'
                ? `لم يتم العثور على نتائج لـ "${searchQuery}".`
                : `No services matched “${searchQuery}”.`}
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setSearchQuery('');
              }}
              className="mt-3 text-xs font-medium text-[#8C6239] hover:underline cursor-pointer"
            >
              {lang === 'ar' ? 'إعادة تعيين الفلتر' : 'Reset filters'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="group flex flex-col justify-between bg-[#F8F7F4] border border-[#E4E2DC] rounded-xl overflow-hidden transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="w-full aspect-[4/3] bg-[#EAE7E0] overflow-hidden block text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#8C6239]"
                  >
                    {!failedImages[product.id] ? (
                      <img
                        src={product.imageUrl}
                        alt={product.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [product.id]: true }))
                        }
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#EFECE6] to-[#DFDBD2]">
                        <span className="font-display text-lg text-[#18181B]">
                          {lang === 'ar' ? product.nameAr : product.name}
                        </span>
                      </div>
                    )}
                  </button>

                  <div className="p-6 pb-4">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#52525B] mb-2">
                      <span>{lang === 'ar' ? product.kickerAr : product.kicker}</span>
                      <span className="text-[#8C6239] font-medium whitespace-nowrap shrink-0">
                        {lang === 'ar' ? product.availabilityAr : product.availability}
                      </span>
                    </div>

                    <h3 className="text-base font-semibold text-[#18181B] leading-snug">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="text-start hover:text-[#8C6239] transition-colors cursor-pointer"
                      >
                        {lang === 'ar' ? product.nameAr : product.name}
                      </button>
                    </h3>

                    <p className="text-xs text-[#52525B] mt-2 leading-relaxed">
                      {lang === 'ar' ? product.shortSpecAr : product.shortSpec}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-[#E4E2DC]/80 flex items-center justify-between gap-4">
                  <div>
                    <div className="font-mono text-base font-medium text-[#18181B] tabular-nums">
                      SAR {product.price.toLocaleString()}
                    </div>
                    <div className="text-[11px] text-[#71717A]">
                      {lang === 'ar' ? product.unitLabelAr : product.unitLabel}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      aria-label={`View details for ${product.name}`}
                      className="p-2.5 text-[#18181B] border border-[#D4D0C7] rounded-lg hover:bg-white transition-colors cursor-pointer"
                    >
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onQuickAdd(product)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#F8F7F4] bg-[#18181B] rounded-lg hover:bg-[#27272A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{lang === 'ar' ? 'أضف' : 'Add to Bag'}</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
