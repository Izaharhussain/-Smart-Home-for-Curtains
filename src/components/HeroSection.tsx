import { ArrowRight, Phone, Languages } from 'lucide-react';
import { useState } from 'react';
import { BUSINESS_INFO, HERO_IMAGE_URL, Lang, PERFORMANCE_METRICS } from '../data/catalog';

interface HeroSectionProps {
  lang: Lang;
  onToggleLang: () => void;
}

export function HeroSection({ lang, onToggleLang }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="border-b border-[#E4E2DC] bg-[#F8F7F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 lg:pt-12 lg:pb-16">
        {/* Subtle language switch bar */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <p className="text-xs font-medium tracking-wide text-[#8C6239]">
            {lang === 'ar' ? BUSINESS_INFO.addressAr : BUSINESS_INFO.addressEn}
          </p>
          <button
            type="button"
            onClick={onToggleLang}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#18181B] bg-white border border-[#D4D0C7] rounded-lg hover:bg-[#EAE7E0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Languages className="w-3.5 h-3.5 text-[#8C6239]" aria-hidden="true" />
            <span>{lang === 'ar' ? 'English' : 'العربية'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left architectural narrative column */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div>
              <h1
                className="font-display font-medium text-[#18181B] tracking-tight leading-[1.1] mb-6"
                style={{ fontSize: 'clamp(2.15rem, 3.8vw, 3.5rem)', textWrap: 'balance' }}
              >
                {lang === 'ar'
                  ? 'بيت الذكية للستائر — تفصيل الستائر الذكية والكنب والمجالس.'
                  : 'Smart Home Curtains — Curtains, Sofas, Majlis & Al-Madan Blinds.'}
              </h1>
              <p className="text-base sm:text-lg text-[#52525B] leading-relaxed max-w-xl mb-8">
                {lang === 'ar'
                  ? 'ستائر ويفي ١٦٠ ريال للمتر، وتفصيل الكنب والمجالس ٣٥٠ ريال للمتر، وستائر المعدن والخشب والستائر الذكية وأعمال النجارة في جدة ومكة المكرمة بإشراف إظهار حسين.'
                  : 'Wave curtains from SAR 160/m, custom Sofas & Majlis from SAR 350/m, Al-Madan 50mm blinds, smart motorized tracks, and carpentry across Jeddah and Makkah — led by Izahar Hussain.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={BUSINESS_INFO.whatsappPrimaryHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#F8F7F4] bg-[#18181B] rounded-lg hover:bg-[#27272A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6239]"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>
                  {lang === 'ar'
                    ? `واتساب مباشر ${BUSINESS_INFO.phonePrimary}`
                    : `WhatsApp ${BUSINESS_INFO.phonePrimary}`}
                </span>
              </a>
              <a
                href="#studio"
                className="inline-flex items-center gap-1.5 px-4 py-3.5 text-sm font-medium text-[#18181B] hover:text-[#8C6239] underline underline-offset-4 decoration-[#D4D0C7] hover:decoration-[#8C6239] transition-colors whitespace-nowrap shrink-0"
              >
                <span>{lang === 'ar' ? 'صمّم ستارتك الآن' : 'Configure Your Curtains'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right real living room installation showcase */}
          <div className="lg:col-span-7">
            <div className="relative h-full min-h-[280px] sm:min-h-[380px] lg:min-h-[460px] rounded-xl overflow-hidden bg-[#EAE7E0] border border-[#E4E2DC]">
              {!imgError ? (
                <img
                  src={HERO_IMAGE_URL}
                  alt="Custom floor-to-ceiling sheer wave curtains and upholstered olive sectional sofa by Smart Home Curtains"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full lg:h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#EFECE6] to-[#DFDBD2]">
                  <span className="font-display text-2xl text-[#18181B] mb-2">
                    {BUSINESS_INFO.brandEn}
                  </span>
                  <span className="text-sm text-[#52525B]">{BUSINESS_INFO.brandAr}</span>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/30 to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2 text-xs text-white/95">
                <span className="font-medium">
                  {lang === 'ar'
                    ? 'بيت الذكية للستائر · ستائر ويفي ١٦٠ ر.س/م وكنب ٣٥٠ ر.س/م'
                    : 'Smart Home Curtains · Wave Curtains SAR 160/m & Sofas SAR 350/m'}
                </span>
                <span className="font-mono tabular-nums text-white/85">
                  {BUSINESS_INFO.phonePrimary} · {BUSINESS_INFO.phoneSecondary}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column performance bar below hero split */}
        <div className="mt-10 pt-8 border-t border-[#E4E2DC] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {PERFORMANCE_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <div className="font-mono text-lg sm:text-xl font-medium text-[#18181B] tabular-nums">
                {metric.value}
              </div>
              <div className="text-sm font-semibold text-[#18181B]">
                {lang === 'ar' ? metric.labelAr : metric.label}
              </div>
              <div className="text-xs text-[#52525B] leading-relaxed">
                {lang === 'ar' ? metric.detailAr : metric.detail}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
