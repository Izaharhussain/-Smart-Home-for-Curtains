import { X, Trash2, CheckCircle2, ArrowLeft, Phone } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { BUSINESS_INFO, CartItem, Lang } from '../data/catalog';

interface CartDrawerProps {
  lang: Lang;
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (cartItemId: string, delta: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onClearBag: () => void;
}

export function CartDrawer({
  lang,
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearBag,
}: CartDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [district, setDistrict] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'whatsapp'>('cod');
  const [formError, setFormError] = useState('');
  const [orderSummary, setOrderSummary] = useState<{
    orderId: string;
    total: number;
    recipient: string;
    itemsText: string;
  } | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const freeInstallThreshold = 1000;
  const installFee = subtotal === 0 || subtotal >= freeInstallThreshold ? 0 : 120;
  const total = subtotal + installFee;

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!customerName.trim() || phone.trim().length < 8 || !district.trim()) {
      setFormError(
        lang === 'ar'
          ? 'يرجى تعبئة الاسم ورقم الجوال والحي في جدة أو مكة.'
          : 'Please complete your name, mobile number, and Jeddah/Makkah district.'
      );
      return;
    }

    const orderId = `SHC-${Math.floor(1000 + Math.random() * 9000)}`;
    const itemsText = items
      .map((i) => `- ${i.name} (${i.variantLabel}) x${i.quantity} = SAR ${i.unitPrice * i.quantity}`)
      .join('\n');

    setOrderSummary({
      orderId,
      total,
      recipient: customerName.trim(),
      itemsText,
    });
    onClearBag();
    setStep('confirmed');
  };

  const handleCloseDrawer = () => {
    if (step === 'confirmed') {
      setStep('bag');
      setOrderSummary(null);
    }
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Order Bag"
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
      onClick={handleCloseDrawer}
    >
      <div
        className="w-full max-w-md bg-[#F8F7F4] h-full flex flex-col border-l border-[#E4E2DC] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 bg-white border-b border-[#E4E2DC] flex items-center justify-between">
          <div className="flex items-center gap-2">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('bag')}
                aria-label="Back to bag"
                className="p-1.5 -ml-1.5 rounded-md hover:bg-[#F4F2ED] text-[#18181B] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <h2 className="font-display text-xl font-medium text-[#18181B]">
              {step === 'bag'
                ? lang === 'ar'
                  ? 'سلة الطلبات'
                  : 'Your Order Bag'
                : step === 'checkout'
                  ? lang === 'ar'
                    ? 'بيانات التركيب والتوصيل'
                    : 'Delivery & Installation Details'
                  : lang === 'ar'
                    ? 'تم تأكيد الطلب'
                    : 'Order Confirmed'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleCloseDrawer}
            aria-label="Close order bag"
            className="p-2 rounded-lg text-[#52525B] hover:text-[#18181B] hover:bg-[#F4F2ED] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {step === 'confirmed' && orderSummary ? (
            <div className="py-10 text-center space-y-4">
              <CheckCircle2 className="w-11 h-11 text-[#8C6239] mx-auto" aria-hidden="true" />
              <div className="font-mono text-sm font-semibold text-[#18181B]">
                {lang === 'ar'
                  ? `تم تسجيل الطلب #${orderSummary.orderId}`
                  : `Order #${orderSummary.orderId} Confirmed`}
              </div>
              <p className="text-sm text-[#52525B] leading-relaxed">
                {lang === 'ar'
                  ? `شكراً لك ${orderSummary.recipient}. الإجمالي التقديري SAR ${orderSummary.total.toLocaleString()}. سيتواصل معك فريق إظهار حسين لتأكيد موعد القياس والتركيب.`
                  : `Thank you, ${orderSummary.recipient}. Estimated total SAR ${orderSummary.total.toLocaleString()}. Izahar Hussain's team will confirm your measurement and installation slot.`}
              </p>
              <div className="flex flex-col gap-2 pt-2">
                <a
                  href={`${BUSINESS_INFO.whatsappPrimaryHref}?text=${encodeURIComponent(
                    `Order #${orderSummary.orderId}\nCustomer: ${orderSummary.recipient}\nPhone: ${phone}\nDistrict: ${district}\nItems:\n${orderSummary.itemsText}\nTotal: SAR ${orderSummary.total}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#F8F7F4] bg-[#18181B] rounded-lg hover:bg-[#27272A]"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>{lang === 'ar' ? 'أرسل الطلب عبر واتساب' : 'Send Summary via WhatsApp'}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCloseDrawer}
                  className="px-5 py-2.5 text-xs font-medium text-[#18181B] border border-[#D4D0C7] rounded-lg hover:bg-white cursor-pointer"
                >
                  {lang === 'ar' ? 'متابعة التصفح' : 'Continue Browsing'}
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <p className="text-sm font-medium text-[#18181B]">
                {lang === 'ar' ? 'السلة فارغة حالياً.' : 'Your bag is empty.'}
              </p>
              <p className="text-xs text-[#52525B]">
                {lang === 'ar'
                  ? 'صمّم ستارتك في الاستوديو أو اختر من قائمة الخدمات.'
                  : 'Configure a custom curtain in the Studio or add a service from the catalog.'}
              </p>
            </div>
          ) : step === 'bag' ? (
            <div className="space-y-4">
              <div className="p-3.5 rounded-lg bg-white border border-[#E4E2DC] text-xs text-[#52525B]">
                {subtotal >= freeInstallThreshold ? (
                  <span className="text-[#18181B] font-medium">
                    {lang === 'ar'
                      ? 'توصيل وتركيب مجاني داخل جدة متاح لهذا الطلب.'
                      : 'Free delivery & installation in Jeddah unlocked for this order.'}
                  </span>
                ) : (
                  <span>
                    {lang === 'ar'
                      ? `أضف بقيمة SAR ${(freeInstallThreshold - subtotal).toLocaleString()} للحصول على تركيب مجاني داخل جدة.`
                      : `Add SAR ${(freeInstallThreshold - subtotal).toLocaleString()} more for complimentary Jeddah installation.`}
                  </span>
                )}
              </div>

              {items.map((item) => (
                <div
                  key={item.cartItemId}
                  className="p-4 bg-white border border-[#E4E2DC] rounded-xl flex gap-4"
                >
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-20 h-20 rounded-lg object-cover bg-[#EAE7E0] shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-semibold text-[#18181B] leading-snug">
                        {item.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.cartItemId)}
                        aria-label={`Remove ${item.name}`}
                        className="text-[#71717A] hover:text-red-700 p-1 cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-xs text-[#52525B] mt-0.5">{item.variantLabel}</p>
                    <p className="text-[11px] text-[#71717A] mt-0.5 truncate">{item.specsSummary}</p>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#E4E2DC] rounded-md bg-[#F8F7F4]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.cartItemId, -1)}
                          aria-label="Decrease quantity"
                          className="px-2.5 py-1 text-xs font-medium text-[#18181B] hover:bg-[#EAE7E0] cursor-pointer"
                        >
                          −
                        </button>
                        <span className="px-2.5 py-1 font-mono text-xs tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.cartItemId, 1)}
                          aria-label="Increase quantity"
                          className="px-2.5 py-1 text-xs font-medium text-[#18181B] hover:bg-[#EAE7E0] cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                      <span className="font-mono text-sm font-medium text-[#18181B] tabular-nums">
                        SAR {(item.unitPrice * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <form id="checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-4">
              <div className="p-3.5 bg-white border border-[#E4E2DC] rounded-lg text-xs text-[#52525B] flex justify-between">
                <span>{lang === 'ar' ? 'الإجمالي التقديري' : 'Estimated Order Total'}</span>
                <span className="font-mono font-semibold text-[#18181B] tabular-nums">
                  SAR {total.toLocaleString()}
                </span>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#18181B] mb-1">
                  {lang === 'ar' ? 'الاسم الكامل' : 'Full Name'}
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder={lang === 'ar' ? 'خالد العتيبي' : 'Khalid Al-Otaibi'}
                  className="w-full px-3 py-2.5 text-sm bg-white border border-[#D4D0C7] rounded-lg focus:outline-none focus:border-[#8C6239]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#18181B] mb-1">
                  {lang === 'ar' ? 'رقم الجوال / الواتساب' : 'Mobile / WhatsApp'}
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="0551618206"
                  className="w-full px-3 py-2.5 text-sm bg-white border border-[#D4D0C7] rounded-lg focus:outline-none focus:border-[#8C6239]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#18181B] mb-1">
                  {lang === 'ar' ? 'المدينة والحي' : 'City & District (Jeddah / Makkah)'}
                </label>
                <input
                  type="text"
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  placeholder={lang === 'ar' ? 'جدة - حي الفيصلية' : 'Jeddah - Al-Faisaliyah'}
                  className="w-full px-3 py-2.5 text-sm bg-white border border-[#D4D0C7] rounded-lg focus:outline-none focus:border-[#8C6239]"
                />
              </div>

              <div>
                <span className="block text-xs font-semibold text-[#18181B] mb-2">
                  {lang === 'ar' ? 'طريقة الدفع والتأكيد' : 'Payment & Confirmation'}
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`px-3 py-2 text-xs font-medium rounded-lg border cursor-pointer ${
                      paymentMethod === 'cod'
                        ? 'bg-[#18181B] text-[#F8F7F4] border-[#18181B]'
                        : 'bg-white text-[#18181B] border-[#D4D0C7]'
                    }`}
                  >
                    {lang === 'ar' ? 'الدفع عند التركيب' : 'Pay on Installation'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('whatsapp')}
                    className={`px-3 py-2 text-xs font-medium rounded-lg border cursor-pointer ${
                      paymentMethod === 'whatsapp'
                        ? 'bg-[#18181B] text-[#F8F7F4] border-[#18181B]'
                        : 'bg-white text-[#18181B] border-[#D4D0C7]'
                    }`}
                  >
                    {lang === 'ar' ? 'تأكيد عبر الواتساب' : 'Confirm on WhatsApp'}
                  </button>
                </div>
              </div>

              {formError && (
                <p role="alert" className="text-xs font-medium text-red-700">
                  {formError}
                </p>
              )}
            </form>
          )}
        </div>

        {items.length > 0 && step !== 'confirmed' && (
          <div className="p-6 bg-white border-t border-[#E4E2DC] space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#52525B]">
                <span>{lang === 'ar' ? 'المجموع الفرعي' : 'Subtotal'}</span>
                <span className="font-mono tabular-nums">SAR {subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-[#52525B]">
                <span>{lang === 'ar' ? 'التوصيل والتركيب (جدة)' : 'Delivery & Install'}</span>
                <span className="font-mono tabular-nums">
                  {installFee === 0 ? (lang === 'ar' ? 'مجاني' : 'Free') : `SAR ${installFee}`}
                </span>
              </div>
              <div className="flex justify-between font-semibold text-[#18181B] pt-2 border-t border-[#E4E2DC]">
                <span>{lang === 'ar' ? 'الإجمالي' : 'Total'}</span>
                <span className="font-mono text-base tabular-nums">SAR {total.toLocaleString()}</span>
              </div>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full py-3.5 px-5 rounded-lg bg-[#18181B] hover:bg-[#27272A] text-[#F8F7F4] text-sm font-semibold transition-colors cursor-pointer"
              >
                {lang === 'ar' ? 'إتمام طلب المعاينة والتركيب' : 'Proceed to Booking'}
              </button>
            ) : (
              <button
                type="submit"
                form="checkout-form"
                className="w-full py-3.5 px-5 rounded-lg bg-[#8C6239] hover:bg-[#75512E] text-[#F8F7F4] text-sm font-semibold transition-colors cursor-pointer"
              >
                {lang === 'ar'
                  ? `تأكيد الطلب — SAR ${total.toLocaleString()}`
                  : `Confirm Order — SAR ${total.toLocaleString()}`}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
