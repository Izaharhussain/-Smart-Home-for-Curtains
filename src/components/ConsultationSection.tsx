import { CheckCircle2, Phone } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { BUSINESS_INFO, Lang } from '../data/catalog';

interface ConsultationSectionProps {
  lang: Lang;
}

export function ConsultationSection({ lang }: ConsultationSectionProps) {
  const [name, setName] = useState('');
  const [district, setDistrict] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceType, setServiceType] = useState('Smart Motorized Curtains');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError(lang === 'ar' ? 'يرجى كتابة الاسم الكامل.' : 'Please enter your full name.');
      return;
    }
    if (phone.trim().length < 8) {
      setError(
        lang === 'ar'
          ? 'يرجى إدخال رقم الجوال للتنسيق عبر الواتساب.'
          : 'Please enter a valid mobile number for WhatsApp coordination.'
      );
      return;
    }

    const refId = `SHC-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(refId);
  };

  const whatsappDirectUrl = `${BUSINESS_INFO.whatsappPrimaryHref}?text=${encodeURIComponent(
    `Hello Smart Home Curtains (${BUSINESS_INFO.ownerEn}), I would like a measurement visit.\nName: ${name || '-'}\nDistrict: ${district || 'Jeddah'}\nService: ${serviceType}\nNotes: ${notes || '-'}`
  )}`;

  return (
    <>
      <section id="consult" className="py-16 lg:py-24 bg-[#F8F7F4] border-b border-[#E4E2DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-wide text-[#8C6239] mb-2">
                {lang === 'ar' ? '٠٥. حجز قياس ومعاينة مجانية' : '05. Free Measurement & Quote'}
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-medium text-[#18181B] tracking-tight mb-4"
                style={{ textWrap: 'balance' }}
              >
                {lang === 'ar'
                  ? 'احجز زيارة قياس مجانية مع كتالوج الأقمشة في منزلك.'
                  : 'Request a home measurement visit with fabric samples.'}
              </h2>
              <p className="text-base text-[#52525B] leading-relaxed mb-6">
                {lang === 'ar'
                  ? 'يصلك فريقنا مع عينات الأقمشة التركية والشيفون والبلاك أوت وأقمشة الكنب لأخذ المقاسات الدقيقة في جدة ومكة المكرمة.'
                  : 'Our specialist team brings Turkish curtain fabrics, blackout samples, and sofa upholstery swatches directly to your home across Jeddah and Makkah.'}
              </p>
              <dl className="space-y-3 text-sm text-[#52525B]">
                <div className="flex items-center justify-between py-2 border-b border-[#E4E2DC]">
                  <dt>{lang === 'ar' ? 'رقم الواتساب ١' : 'Primary WhatsApp'}</dt>
                  <dd className="font-mono text-[#18181B] tabular-nums">
                    <a href={BUSINESS_INFO.whatsappPrimaryHref} target="_blank" rel="noopener noreferrer" className="hover:text-[#8C6239]">
                      {BUSINESS_INFO.phonePrimary}
                    </a>
                  </dd>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-[#E4E2DC]">
                  <dt>{lang === 'ar' ? 'رقم الواتساب ٢' : 'Secondary Phone'}</dt>
                  <dd className="font-mono text-[#18181B] tabular-nums">
                    <a href={BUSINESS_INFO.whatsappSecondaryHref} target="_blank" rel="noopener noreferrer" className="hover:text-[#8C6239]">
                      {BUSINESS_INFO.phoneSecondary}
                    </a>
                  </dd>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-[#E4E2DC]">
                  <dt>{lang === 'ar' ? 'البريد الإلكتروني' : 'Email'}</dt>
                  <dd className="font-mono text-[#18181B] text-xs">{BUSINESS_INFO.email}</dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-7 bg-white border border-[#E4E2DC] rounded-xl p-6 sm:p-8">
              {submittedRef ? (
                <div className="py-8 text-center space-y-4">
                  <CheckCircle2 className="w-10 h-10 text-[#8C6239] mx-auto" aria-hidden="true" />
                  <h3 className="font-display text-2xl font-medium text-[#18181B]">
                    {lang === 'ar' ? 'تم استلام طلب المعاينة' : 'Measurement Visit Scheduled'}
                  </h3>
                  <p className="text-sm text-[#52525B] max-w-md mx-auto leading-relaxed">
                    {lang === 'ar' ? (
                      <>
                        شكراً لك {name}. رقم الطلب{' '}
                        <span className="font-mono font-semibold text-[#18181B]">{submittedRef}</span>.
                        سيتواصل معك فريق إظهار حسين على الرقم {phone}، ويمكنك أيضاً إرسال التفاصيل مباشرة عبر الواتساب.
                      </>
                    ) : (
                      <>
                        Thank you, {name}. Reference{' '}
                        <span className="font-mono font-semibold text-[#18181B]">{submittedRef}</span>{' '}
                        is registered. Our team will reach out to {phone}, or you can open WhatsApp right now.
                      </>
                    )}
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a
                      href={whatsappDirectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#F8F7F4] bg-[#18181B] rounded-lg hover:bg-[#27272A]"
                    >
                      <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{lang === 'ar' ? 'إرسال عبر واتساب' : 'Send via WhatsApp'}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedRef(null);
                        setName('');
                        setDistrict('');
                        setPhone('');
                        setNotes('');
                      }}
                      className="px-4 py-2.5 text-xs font-medium text-[#18181B] border border-[#D4D0C7] rounded-lg hover:bg-[#F8F7F4] transition-colors cursor-pointer"
                    >
                      {lang === 'ar' ? 'طلب جديد' : 'New Request'}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="consult-name" className="block text-xs font-semibold text-[#18181B] mb-1.5">
                        {lang === 'ar' ? 'الاسم الكامل' : 'Full Name'}
                      </label>
                      <input
                        id="consult-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={lang === 'ar' ? 'أحمد السالم' : 'Ahmed Al-Salem'}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F4] border border-[#D4D0C7] rounded-lg text-[#18181B] focus:outline-none focus:border-[#8C6239]"
                      />
                    </div>
                    <div>
                      <label htmlFor="consult-phone" className="block text-xs font-semibold text-[#18181B] mb-1.5">
                        {lang === 'ar' ? 'رقم الجوال / الواتساب' : 'Mobile / WhatsApp'}
                      </label>
                      <input
                        id="consult-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="0551618206"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F4] border border-[#D4D0C7] rounded-lg text-[#18181B] focus:outline-none focus:border-[#8C6239]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="consult-district" className="block text-xs font-semibold text-[#18181B] mb-1.5">
                        {lang === 'ar' ? 'المدينة والحي' : 'City & Neighborhood'}
                      </label>
                      <input
                        id="consult-district"
                        type="text"
                        value={district}
                        onChange={(e) => setDistrict(e.target.value)}
                        placeholder={lang === 'ar' ? 'جدة - حي الفيصلية' : 'Jeddah - Al-Faisaliyah'}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F4] border border-[#D4D0C7] rounded-lg text-[#18181B] focus:outline-none focus:border-[#8C6239]"
                      />
                    </div>
                    <div>
                      <label htmlFor="consult-service" className="block text-xs font-semibold text-[#18181B] mb-1.5">
                        {lang === 'ar' ? 'الخدمة المطلوبة' : 'Service Needed'}
                      </label>
                      <select
                        id="consult-service"
                        value={serviceType}
                        onChange={(e) => setServiceType(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F4] border border-[#D4D0C7] rounded-lg text-[#18181B] focus:outline-none focus:border-[#8C6239]"
                      >
                        <option value="Smart Motorized Curtains">
                          {lang === 'ar' ? 'ستائر ذكية بالريموت' : 'Smart Motorized Curtains'}
                        </option>
                        <option value="Wave & Sheer Curtains">
                          {lang === 'ar' ? 'ستائر ويفي وشيفون وبلاك أوت' : 'Wave, Sheer & Blackout Curtains'}
                        </option>
                        <option value="Roller, Vertical & Al-Madan Blinds">
                          {lang === 'ar'
                            ? 'ستائر المعدن والخشب والرول والعمودية (Al-Madan)'
                            : 'Al-Madan Metal/Wood, Roller & Vertical Blinds'}
                        </option>
                        <option value="Arabic Majlis & Sofa Upholstery">
                          {lang === 'ar' ? 'تفصيل وتنجيد وتلبيس الكنب والمجالس' : 'Arabic Majlis, Sofas & Slipcovers'}
                        </option>
                        <option value="Carpentry & Wardrobes">
                          {lang === 'ar' ? 'أعمال النجارة وتفصيل الدواليب' : 'Carpentry & Custom Wardrobes'}
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="consult-notes" className="block text-xs font-semibold text-[#18181B] mb-1.5">
                      {lang === 'ar' ? 'ملاحظات إضافية (اختياري)' : 'Window Count or Notes (Optional)'}
                    </label>
                    <textarea
                      id="consult-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={
                        lang === 'ar'
                          ? 'مثال: تفصيل ٣ نوافذ ويفي لصالة الاستقبال وتنجيد مجلس...'
                          : 'e.g. 4 living room windows for wave curtains plus L-sofa upholstery...'
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F4] border border-[#D4D0C7] rounded-lg text-[#18181B] focus:outline-none focus:border-[#8C6239]"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-xs font-medium text-red-700">
                      {error}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="submit"
                      className="px-6 py-3 text-sm font-semibold text-[#F8F7F4] bg-[#18181B] rounded-lg hover:bg-[#27272A] transition-colors cursor-pointer"
                    >
                      {lang === 'ar' ? 'تأكيد طلب المعاينة' : 'Book Measurement Visit'}
                    </button>
                    <a
                      href={whatsappDirectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#18181B] border border-[#D4D0C7] rounded-lg hover:bg-[#EAE7E0] transition-colors"
                    >
                      <Phone className="w-4 h-4 text-[#8C6239]" aria-hidden="true" />
                      <span>{lang === 'ar' ? 'تواصل واتساب فوراً' : 'Chat on WhatsApp'}</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="font-display text-lg font-semibold text-[#18181B]">
              {lang === 'ar' ? `${BUSINESS_INFO.brandAr} — ${BUSINESS_INFO.ownerAr}` : `${BUSINESS_INFO.brandEn} — ${BUSINESS_INFO.ownerEn}`}
            </div>
            <p className="text-xs text-[#52525B] mt-1">
              {lang === 'ar' ? BUSINESS_INFO.addressAr : BUSINESS_INFO.addressEn}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[#52525B]">
            <a href="#studio" className="hover:text-[#18181B] transition-colors">
              {lang === 'ar' ? 'الاستوديو' : 'Studio'}
            </a>
            <a href="#collection" className="hover:text-[#18181B] transition-colors">
              {lang === 'ar' ? 'الخدمات' : 'Services'}
            </a>
            <a href="#gallery" className="hover:text-[#18181B] transition-colors">
              {lang === 'ar' ? 'المعرض' : 'Gallery'}
            </a>
            <a href={`tel:+966${BUSINESS_INFO.phonePrimary.slice(1)}`} className="font-mono hover:text-[#18181B]">
              {BUSINESS_INFO.phonePrimary}
            </a>
            <span className="text-[#A1A1AA]">© {new Date().getFullYear()} {BUSINESS_INFO.brandEn}</span>
          </div>
        </div>
      </footer>
    </>
  );
}
