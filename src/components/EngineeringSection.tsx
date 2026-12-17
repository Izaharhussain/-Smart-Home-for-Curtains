import { Phone, Mail, MapPin } from 'lucide-react';
import { useState } from 'react';
import { BUSINESS_CARD_IMAGE_URL, BUSINESS_INFO, Lang, TESTIMONIALS } from '../data/catalog';

interface EngineeringSectionProps {
  lang: Lang;
}

export function EngineeringSection({ lang }: EngineeringSectionProps) {
  const [imgError, setImgError] = useState(false);

  const showroomSpecs = [
    {
      label: lang === 'ar' ? 'اسم المعرض' : 'Showroom Name',
      value: lang === 'ar' ? BUSINESS_INFO.brandAr : BUSINESS_INFO.brandEn,
    },
    {
      label: lang === 'ar' ? 'بإدارة' : 'Managed By',
      value: lang === 'ar' ? BUSINESS_INFO.ownerAr : BUSINESS_INFO.ownerEn,
    },
    {
      label: lang === 'ar' ? 'الجوال والواتساب ١' : 'Phone & WhatsApp 1',
      value: BUSINESS_INFO.phonePrimary,
      href: `tel:+966${BUSINESS_INFO.phonePrimary.slice(1)}`,
    },
    {
      label: lang === 'ar' ? 'الجوال والواتساب ٢' : 'Phone & WhatsApp 2',
      value: BUSINESS_INFO.phoneSecondary,
      href: `tel:+966${BUSINESS_INFO.phoneSecondary.slice(1)}`,
    },
    {
      label: lang === 'ar' ? 'البريد الإلكتروني' : 'Email',
      value: BUSINESS_INFO.email,
      href: `mailto:${BUSINESS_INFO.email}`,
    },
    {
      label: lang === 'ar' ? 'العنوان' : 'Location',
      value:
        lang === 'ar'
          ? 'جدة – حي الفيصلية، سوق محمد سعيد (سوق جوان / بوابة ٤ / سنتر الدراجات مدخل ١١)'
          : 'Jeddah · Al-Faisaliyah · Mahmoud Saeed Market (Jwan Market, Bike Center Entrance 11)',
    },
  ];

  return (
    <section id="engineering" className="py-16 lg:py-24 border-b border-[#E4E2DC] bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left: Official Business Card Showcase */}
          <div className="lg:col-span-6">
            <div className="h-full min-h-[260px] rounded-xl overflow-hidden border border-[#E4E2DC] bg-[#EAE7E0] flex items-center justify-center">
              {!imgError ? (
                <img
                  src={BUSINESS_CARD_IMAGE_URL}
                  alt="Official business card for Smart Home Curtains — Izahar Hussain — Jeddah"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-8 text-center">
                  <span className="font-display text-xl text-[#18181B]">
                    {BUSINESS_INFO.brandEn} — {BUSINESS_INFO.ownerEn}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Right: Direct Jeddah Showroom Directory */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#8C6239] mb-2">
                {lang === 'ar' ? '٠٤. المعرض وبيانات التواصل الرسمية' : '04. Official Jeddah Showroom'}
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-medium text-[#18181B] tracking-tight mb-4"
                style={{ textWrap: 'balance' }}
              >
                {lang === 'ar'
                  ? 'زورونا في جدة حي الفيصلية أو اطلبوا زيارة القياس.'
                  : 'Visit our Al-Faisaliyah showroom or request on-site measurement.'}
              </h2>
              <p className="text-base text-[#52525B] leading-relaxed mb-6">
                {lang === 'ar'
                  ? 'معلم كنب وباطرمة ومساند وستائر وتلبيس وتنجيد، بالإضافة إلى معلم نجار ودواليب بأنواعها في جميع أحياء جدة ومكة المكرمة.'
                  : 'Master craftsmanship for sofas, Batarma, Majlis, smart curtains, slipcovers, and custom wardrobe carpentry across Jeddah and Makkah.'}
              </p>
            </div>

            <dl className="divide-y divide-[#E4E2DC] border-t border-b border-[#E4E2DC]">
              {showroomSpecs.map((item) => (
                <div
                  key={item.label}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4"
                >
                  <dt className="text-xs font-semibold text-[#18181B] shrink-0">{item.label}</dt>
                  <dd className="text-xs font-mono text-[#52525B] tabular-nums sm:text-end">
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-[#18181B] hover:text-[#8C6239] underline underline-offset-4 decoration-[#D4D0C7]"
                      >
                        {item.value}
                      </a>
                    ) : (
                      item.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={BUSINESS_INFO.whatsappPrimaryHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#F8F7F4] bg-[#18181B] rounded-lg hover:bg-[#27272A] transition-colors"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>WhatsApp {BUSINESS_INFO.phonePrimary}</span>
              </a>
              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#8C6239] bg-[#F8F7F4] border border-[#E4E2DC] rounded-lg hover:bg-[#EAE7E0] transition-colors"
              >
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{lang === 'ar' ? 'الموقع على خرائط قوقل' : 'Google Maps Location'}</span>
              </a>
              <a
                href={`mailto:${BUSINESS_INFO.email}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#18181B] bg-[#F8F7F4] border border-[#D4D0C7] rounded-lg hover:bg-[#EAE7E0] transition-colors"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{BUSINESS_INFO.email}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Client Testimonials */}
        <div id="reviews" className="mt-16 pt-12 border-t border-[#E4E2DC]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#8C6239] mb-1">
                {lang === 'ar' ? 'آراء عملائنا في جدة' : 'Jeddah & Makkah Clients'}
              </p>
              <h3 className="font-display text-2xl font-medium text-[#18181B]">
                {lang === 'ar'
                  ? 'ثقة متجددة في جودة التفصيل ودقة المواعيد'
                  : 'Trusted across residential villas, apartments & Majlis'}
              </h3>
            </div>
            <div className="text-xs font-mono text-[#52525B] tabular-nums">
              {lang === 'ar' ? 'خدمة جميع أحياء جدة ومكة المكرمة' : 'All Jeddah & Makkah Districts'}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.name}
                className="bg-[#F8F7F4] border border-[#E4E2DC] rounded-xl p-6 sm:p-8 flex flex-col justify-between"
              >
                <blockquote className="text-sm sm:text-base text-[#18181B] leading-relaxed mb-6">
                  “{lang === 'ar' ? item.quoteAr : item.quote}”
                </blockquote>
                <figcaption className="pt-4 border-t border-[#E4E2DC] flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-sm font-semibold text-[#18181B]">
                      {lang === 'ar' ? item.nameAr : item.name}
                    </div>
                    <div className="text-xs text-[#52525B]">
                      {lang === 'ar' ? `${item.roleAr} · ${item.organizationAr}` : `${item.role} · ${item.organization}`}
                    </div>
                  </div>
                  <div className="font-mono text-xs text-[#8C6239] tabular-nums">
                    {lang === 'ar' ? item.metricAr : item.metric}
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
