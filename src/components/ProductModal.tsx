import { X, Check } from 'lucide-react';
import { useState } from 'react';
import { CartItem, Lang, ProductItem } from '../data/catalog';

interface ProductModalProps {
  lang: Lang;
  product: ProductItem | null;
  onClose: () => void;
  onAddToBag: (item: CartItem) => void;
}

export function ProductModal({ lang, product, onClose, onAddToBag }: ProductModalProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string>(
    product?.variants[0]?.id ?? ''
  );
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];
  const finalPrice = product.price + (activeVariant?.priceDelta ?? 0);

  const handleConfirmAdd = () => {
    onAddToBag({
      cartItemId: `${product.id}-${activeVariant.id}`,
      productId: product.id,
      name: lang === 'ar' ? product.nameAr : product.name,
      variantLabel: lang === 'ar' ? activeVariant.labelAr : activeVariant.label,
      specsSummary: lang === 'ar' ? product.unitLabelAr : product.unitLabel,
      unitPrice: finalPrice,
      quantity,
      imageUrl: product.imageUrl,
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#F8F7F4] border border-[#E4E2DC] rounded-xl overflow-hidden shadow-xl max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-10 p-2 rounded-lg bg-white/90 border border-[#E4E2DC] text-[#18181B] hover:bg-white transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-6 bg-[#EAE7E0] flex items-center justify-center">
            <img
              src={product.imageUrl}
              alt={product.imageAlt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover min-h-[260px] max-h-[480px]"
            />
          </div>

          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between bg-white">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#52525B] mb-2">
                <span>{lang === 'ar' ? product.kickerAr : product.kicker}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#8C6239] font-medium">
                  {lang === 'ar' ? product.availabilityAr : product.availability}
                </span>
              </div>

              <h3
                id="pdp-modal-title"
                className="font-display text-2xl font-medium text-[#18181B] mb-2"
              >
                {lang === 'ar' ? product.nameAr : product.name}
              </h3>

              <div className="flex items-baseline gap-2 mb-4">
                <span className="font-mono text-2xl font-medium text-[#18181B] tabular-nums">
                  SAR {finalPrice.toLocaleString()}
                </span>
                <span className="text-xs text-[#52525B]">
                  {lang === 'ar' ? product.unitLabelAr : product.unitLabel}
                </span>
              </div>

              <p className="text-sm text-[#52525B] leading-relaxed mb-6">
                {lang === 'ar' ? product.descriptionAr : product.description}
              </p>

              <div className="mb-6">
                <div className="text-xs font-semibold text-[#18181B] mb-2.5">
                  {lang === 'ar' ? 'اللون والخامة:' : 'Color / Weave:'}{' '}
                  <span className="font-normal text-[#52525B]">
                    {lang === 'ar' ? activeVariant.labelAr : activeVariant.label}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((variant) => {
                    const isSelected = variant.id === activeVariant.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariantId(variant.id)}
                        className={`inline-flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                          isSelected
                            ? 'border-[#18181B] bg-[#F8F7F4] text-[#18181B]'
                            : 'border-[#E4E2DC] bg-white text-[#52525B] hover:border-[#A1A1AA]'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
                          style={{ backgroundColor: variant.swatchHex }}
                        />
                        <span>{lang === 'ar' ? variant.labelAr : variant.label}</span>
                        {variant.priceDelta > 0 && (
                          <span className="font-mono text-[11px] text-[#71717A]">
                            +{variant.priceDelta} SAR
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <dl className="border-t border-[#E4E2DC] pt-4 space-y-2.5 text-xs mb-6">
                {product.specs.map((spec) => (
                  <div key={spec.label} className="flex items-center justify-between gap-4">
                    <dt className="text-[#52525B]">{lang === 'ar' ? spec.labelAr : spec.label}</dt>
                    <dd className="font-mono text-[#18181B] font-medium tabular-nums text-end">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="pt-4 border-t border-[#E4E2DC] flex items-center gap-3">
              <div className="inline-flex items-center border border-[#D4D0C7] rounded-lg bg-[#F8F7F4]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="px-3 py-2.5 text-sm font-medium text-[#18181B] hover:bg-[#EAE7E0] rounded-l-lg cursor-pointer"
                >
                  −
                </button>
                <span className="px-3 py-2.5 font-mono text-sm tabular-nums text-[#18181B]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="px-3 py-2.5 text-sm font-medium text-[#18181B] hover:bg-[#EAE7E0] rounded-r-lg cursor-pointer"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={handleConfirmAdd}
                className="flex-1 py-3 px-5 rounded-lg bg-[#18181B] hover:bg-[#27272A] text-[#F8F7F4] text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>
                  {lang === 'ar' ? 'أضف للسلة — ' : 'Add to Bag — '}
                  SAR {(finalPrice * quantity).toLocaleString()}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
