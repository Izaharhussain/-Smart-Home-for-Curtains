import { Sun, Cloud, Moon, Check } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CartItem, Lang } from '../data/catalog';

interface DaylightStudioProps {
  lang: Lang;
  onAddConfiguredItem: (item: CartItem) => void;
}

type DaylightScene = 'morning' | 'midday' | 'night';
type FabricChoice = 'none' | 'sheer' | 'blackout';
type MountChoice = 'ceiling' | 'wall';
type DrawChoice = 'center' | 'left' | 'right';
type PowerChoice = 'smart' | 'manual';

const SCENE_CONFIG: Record<
  DaylightScene,
  { labelEn: string; labelAr: string; outsideLux: number; skyGradient: string; sunGlow: string }
> = {
  morning: {
    labelEn: 'Morning Sun',
    labelAr: 'شمس الصباح',
    outsideLux: 32000,
    skyGradient: 'from-[#FDE6C4] via-[#F7D7A8] to-[#E6EEF2]',
    sunGlow: 'rgba(251, 191, 36, 0.35)',
  },
  midday: {
    labelEn: 'Jeddah Noon Heat',
    labelAr: 'حرارة الظهر',
    outsideLux: 72000,
    skyGradient: 'from-[#E0F2FE] via-[#F0F9FF] to-[#FEF9C3]',
    sunGlow: 'rgba(255, 255, 255, 0.5)',
  },
  night: {
    labelEn: 'Evening Privacy',
    labelAr: 'خصوصية المساء',
    outsideLux: 15,
    skyGradient: 'from-[#0F172A] via-[#1E293B] to-[#334155]',
    sunGlow: 'rgba(30, 41, 59, 0.1)',
  },
};

export function DaylightStudio({ lang, onAddConfiguredItem }: DaylightStudioProps) {
  const [openness, setOpenness] = useState<number>(62);
  const [scene, setScene] = useState<DaylightScene>('morning');
  const [fabric, setFabric] = useState<FabricChoice>('sheer');
  const [widthCm, setWidthCm] = useState<number>(300);
  const [mount, setMount] = useState<MountChoice>('ceiling');
  const [draw, setDraw] = useState<DrawChoice>('center');
  const [power, setPower] = useState<PowerChoice>('smart');
  const [justAdded, setJustAdded] = useState(false);

  const metrics = useMemo(() => {
    const activeScene = SCENE_CONFIG[scene];
    const openFactor = openness / 100;
    const closedFactor = 1 - openFactor;

    const fabricTransmission = fabric === 'blackout' ? 0.0 : fabric === 'sheer' ? 0.42 : 1.0;
    const effectiveLightFactor = openFactor + closedFactor * fabricTransmission;
    const interiorLux = Math.round(activeScene.outsideLux * 0.08 * effectiveLightFactor);

    const solarBlockedPct =
      fabric === 'none'
        ? 0
        : Math.round(closedFactor * (fabric === 'blackout' ? 98 : 54));

    const openWidthCm = Math.round((widthCm * openness) / 100);
    return { interiorLux, solarBlockedPct, openWidthCm };
  }, [openness, scene, fabric, widthCm]);

  const pricing = useMemo(() => {
    const meters = widthCm / 100;
    const ratePerMeter = fabric === 'blackout' ? 210 : fabric === 'sheer' ? 160 : 95;
    const baseCurtain = Math.round(meters * ratePerMeter);
    const motorCost = power === 'smart' ? 490 : 0;
    const mountCost = mount === 'ceiling' ? 60 : 0;
    return baseCurtain + motorCost + mountCost;
  }, [widthCm, mount, power, fabric]);

  const handlePreset = (targetOpenness: number, targetScene?: DaylightScene) => {
    setOpenness(targetOpenness);
    if (targetScene) setScene(targetScene);
  };

  const handleAddSystem = () => {
    const fabricLabel =
      fabric === 'none'
        ? lang === 'ar'
          ? 'مسار فقط بدون قماش'
          : 'Track Only'
        : fabric === 'sheer'
          ? lang === 'ar'
            ? 'ستائر ويفي (١٦٠ ر.س/م)'
            : 'Wave Curtains (160 SAR/m)'
          : lang === 'ar'
            ? 'بلاك أوت عازل للحرارة'
            : 'Thermal Blackout';
    const mountLabel =
      mount === 'ceiling'
        ? lang === 'ar'
          ? 'تركيب سقفي مخفي'
          : 'Ceiling Recessed'
        : lang === 'ar'
          ? 'تركيب جداري'
          : 'Wall Bracket';
    const drawLabel =
      draw === 'center'
        ? lang === 'ar'
          ? 'فتح من المنتصف'
          : 'Center Split'
        : draw === 'left'
          ? lang === 'ar'
            ? 'تجميع لليسار'
            : 'Stack Left'
          : lang === 'ar'
            ? 'تجميع لليمين'
            : 'Stack Right';
    const powerLabel =
      power === 'smart'
        ? lang === 'ar'
          ? 'محرك ذكي بالريموت'
          : 'Smart Motor + Remote'
        : lang === 'ar'
          ? 'سحب يدوي سلس'
          : 'Manual Track';

    const imageUrl =
      fabric === 'blackout'
        ? '/assets/aistudio/960x1280_655C8CDD-1BD0-403E-B362-2F8D9F51B1A2.jpg-900_1b9cf7cd.webp'
        : fabric === 'sheer'
          ? '/assets/aistudio/739x1600_D65AF5FD-77A1-4785-8575-C5A43D710C8D.jpg-900_4ad93f5c.webp'
          : '/assets/aistudio/WhatsApp_Image_2026-12-16_at_7.45.27_PM.jpeg_1_95dc1eca.jpeg';

    onAddConfiguredItem({
      cartItemId: `custom-${widthCm}-${fabric}-${mount}-${draw}-${power}`,
      productId: 'custom-smart-curtain',
      name:
        lang === 'ar'
          ? `ستارة ويفي مفصلة (${(widthCm / 100).toFixed(1)} متر)`
          : `Custom Wave Curtain (${(widthCm / 100).toFixed(1)} m)`,
      variantLabel: fabricLabel,
      specsSummary: `${mountLabel} · ${drawLabel} · ${powerLabel}`,
      unitPrice: pricing,
      quantity: 1,
      imageUrl,
    });

    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  const closedFraction = (100 - openness) / 100;
  const minStackPct = 10;
  const singlePanelWidthPct = minStackPct + closedFraction * (100 - minStackPct);
  const splitPanelWidthPct = minStackPct / 2 + closedFraction * (50 - minStackPct / 2);

  const drapeColor =
    fabric === 'blackout'
      ? 'linear-gradient(90deg, #232528 0%, #34373C 22%, #1D1F22 50%, #303338 78%, #202225 100%)'
      : fabric === 'sheer'
        ? 'linear-gradient(90deg, rgba(226,217,202,0.88) 0%, rgba(242,236,226,0.78) 25%, rgba(214,203,186,0.9) 50%, rgba(238,231,219,0.8) 75%, rgba(222,212,196,0.88) 100%)'
        : 'repeating-linear-gradient(90deg, rgba(24,24,27,0.12) 0px, rgba(24,24,27,0.12) 2px, transparent 2px, transparent 14px)';

  return (
    <section id="studio" className="py-16 lg:py-24 border-b border-[#E4E2DC] bg-[#F8F7F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-medium tracking-wide text-[#8C6239] mb-2">
            {lang === 'ar' ? '٠١. استوديو المعاينة الذكية' : '01. Interactive Curtain Studio'}
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl font-medium text-[#18181B] tracking-tight mb-3"
            style={{ textWrap: 'balance' }}
          >
            {lang === 'ar'
              ? 'اختبر حركة الستائر الذكية واحسب مقاس نافذتك.'
              : 'Preview smart curtain motion & price your window span.'}
          </h2>
          <p className="text-base text-[#52525B] leading-relaxed">
            {lang === 'ar'
              ? 'حرّك شريط الفتح والإغلاق واختر القماش المناسب لتجربة العزل الحراري والضوئي قبل الحجز.'
              : 'Adjust the track position slider and fabric weave to preview solar heat blocking and pricing in SAR with Jeddah installation included.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Live Window Simulation */}
          <div className="lg:col-span-7 bg-white border border-[#E4E2DC] rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-[#E4E2DC]">
                <div className="flex items-center gap-1 p-1 bg-[#F4F2ED] rounded-lg">
                  <button
                    type="button"
                    onClick={() => setScene('morning')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      scene === 'morning'
                        ? 'bg-white text-[#18181B] shadow-xs'
                        : 'text-[#52525B] hover:text-[#18181B]'
                    }`}
                  >
                    <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{lang === 'ar' ? SCENE_CONFIG.morning.labelAr : SCENE_CONFIG.morning.labelEn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setScene('midday')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      scene === 'midday'
                        ? 'bg-white text-[#18181B] shadow-xs'
                        : 'text-[#52525B] hover:text-[#18181B]'
                    }`}
                  >
                    <Cloud className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{lang === 'ar' ? SCENE_CONFIG.midday.labelAr : SCENE_CONFIG.midday.labelEn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setScene('night')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      scene === 'night'
                        ? 'bg-white text-[#18181B] shadow-xs'
                        : 'text-[#52525B] hover:text-[#18181B]'
                    }`}
                  >
                    <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{lang === 'ar' ? SCENE_CONFIG.night.labelAr : SCENE_CONFIG.night.labelEn}</span>
                  </button>
                </div>

                <div className="flex items-center gap-2 text-xs text-[#52525B] font-mono tabular-nums">
                  <span>{widthCm} cm</span>
                  <span aria-hidden="true">·</span>
                  <span>{openness}%</span>
                </div>
              </div>

              {/* Architectural Window Frame */}
              <div className="relative h-72 sm:h-80 rounded-lg overflow-hidden border border-[#D4D0C7] bg-[#EAE7E0]">
                <div className="absolute top-0 inset-x-0 h-3.5 bg-[#18181B] z-30 flex items-center justify-between px-3">
                  <span className="w-4 h-1 rounded-xs bg-[#8C6239]" />
                  <span className="text-[9px] font-mono tracking-wider text-white/75 uppercase">
                    Smart Home Curtains
                  </span>
                </div>

                <div
                  className={`absolute inset-0 top-3.5 bg-gradient-to-b ${SCENE_CONFIG[scene].skyGradient} transition-colors duration-300`}
                >
                  <div
                    className={`absolute inset-x-0 bottom-0 h-20 transition-opacity duration-300 ${
                      scene === 'night' ? 'bg-[#090E1A]/90' : 'bg-[#6F7A68]/30'
                    }`}
                  />
                  <div
                    className="absolute inset-0 pointer-events-none transition-opacity duration-300"
                    style={{
                      background: `radial-gradient(circle at 65% 28%, ${SCENE_CONFIG[scene].sunGlow}, transparent 65%)`,
                    }}
                  />
                  <div className="absolute inset-0 grid grid-cols-3 pointer-events-none">
                    <div className="border-r border-[#18181B]/20 h-full" />
                    <div className="border-r border-[#18181B]/20 h-full" />
                    <div className="h-full" />
                  </div>
                </div>

                {draw === 'center' ? (
                  <>
                    <div
                      aria-hidden="true"
                      className="absolute top-3.5 bottom-0 left-0 z-20 border-r border-black/15 transition-all duration-200 ease-out"
                      style={{
                        width: `${splitPanelWidthPct}%`,
                        background: drapeColor,
                        backgroundSize: '28px 100%',
                        backdropFilter: fabric === 'sheer' ? 'blur(2px)' : undefined,
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute top-3.5 bottom-0 right-0 z-20 border-l border-black/15 transition-all duration-200 ease-out"
                      style={{
                        width: `${splitPanelWidthPct}%`,
                        background: drapeColor,
                        backgroundSize: '28px 100%',
                        backdropFilter: fabric === 'sheer' ? 'blur(2px)' : undefined,
                      }}
                    />
                  </>
                ) : (
                  <div
                    aria-hidden="true"
                    className={`absolute top-3.5 bottom-0 z-20 transition-all duration-200 ease-out ${
                      draw === 'left'
                        ? 'left-0 border-r border-black/15'
                        : 'right-0 border-l border-black/15'
                    }`}
                    style={{
                      width: `${singlePanelWidthPct}%`,
                      background: drapeColor,
                      backgroundSize: '28px 100%',
                      backdropFilter: fabric === 'sheer' ? 'blur(2px)' : undefined,
                    }}
                  />
                )}
              </div>

              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <label htmlFor="openness-slider" className="text-sm font-semibold text-[#18181B]">
                    {lang === 'ar' ? 'نسبة فتح الستارة' : 'Curtain Opening Position'}
                  </label>
                  <span className="font-mono text-sm font-medium text-[#18181B] tabular-nums">
                    {openness}% ({metrics.openWidthCm} cm)
                  </span>
                </div>
                <input
                  id="openness-slider"
                  type="range"
                  min={0}
                  max={100}
                  value={openness}
                  onChange={(e) => setOpenness(Number(e.target.value))}
                  className="w-full curtain-slider"
                />

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => handlePreset(0, 'night')}
                    className="px-3 py-1.5 text-xs font-medium rounded-md border border-[#E4E2DC] text-[#18181B] hover:bg-[#F4F2ED] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {lang === 'ar' ? 'إغلاق كامل ٠٪' : 'Full Privacy 0%'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handlePreset(35, 'midday')}
                    className="px-3 py-1.5 text-xs font-medium rounded-md border border-[#E4E2DC] text-[#18181B] hover:bg-[#F4F2ED] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {lang === 'ar' ? 'حماية من الشمس ٣٥٪' : 'Sun Shield 35%'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handlePreset(75, 'morning')}
                    className="px-3 py-1.5 text-xs font-medium rounded-md border border-[#E4E2DC] text-[#18181B] hover:bg-[#F4F2ED] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {lang === 'ar' ? 'إضاءة الصباح ٧٥٪' : 'Morning Wake 75%'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handlePreset(100)}
                    className="px-3 py-1.5 text-xs font-medium rounded-md border border-[#E4E2DC] text-[#18181B] hover:bg-[#F4F2ED] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {lang === 'ar' ? 'فتح كامل ١٠٠٪' : 'Full Open 100%'}
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#E4E2DC] grid grid-cols-3 gap-4">
              <div>
                <div className="text-xs text-[#52525B]">
                  {lang === 'ar' ? 'الإضاءة الداخلية' : 'Interior Light'}
                </div>
                <div className="font-mono text-base sm:text-lg font-medium text-[#18181B] tabular-nums">
                  {metrics.interiorLux.toLocaleString()} lux
                </div>
              </div>
              <div>
                <div className="text-xs text-[#52525B]">
                  {lang === 'ar' ? 'عزل حرارة الشمس' : 'Heat Blocked'}
                </div>
                <div className="font-mono text-base sm:text-lg font-medium text-[#18181B] tabular-nums">
                  {metrics.solarBlockedPct}%
                </div>
              </div>
              <div>
                <div className="text-xs text-[#52525B]">
                  {lang === 'ar' ? 'الضمان' : 'Warranty'}
                </div>
                <div className="font-mono text-base sm:text-lg font-medium text-[#18181B] tabular-nums">
                  {lang === 'ar' ? 'سنة كاملة' : '1 Year'}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Contiguous System Configurator */}
          <div className="lg:col-span-5 bg-white border border-[#E4E2DC] rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-[#18181B]">
                  {lang === 'ar' ? 'حاسبة تفصيل الستائر الذكية' : 'Custom Curtain & Track Builder'}
                </h3>
                <p className="text-sm text-[#52525B] mt-1">
                  {lang === 'ar'
                    ? 'السعر التقديري يشمل التفصيل والتركيب داخل جدة.'
                    : 'Includes custom tailoring and professional installation in Jeddah.'}
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="font-medium text-[#18181B]">
                    {lang === 'ar' ? 'عرض النافذة' : 'Window Width'}
                  </span>
                  <span className="font-mono font-medium text-[#18181B] tabular-nums">
                    {widthCm} cm ({(widthCm / 100).toFixed(1)} m)
                  </span>
                </div>
                <input
                  type="range"
                  aria-label="Window Width in centimeters"
                  min={100}
                  max={600}
                  step={10}
                  value={widthCm}
                  onChange={(e) => setWidthCm(Number(e.target.value))}
                  className="w-full curtain-slider"
                />
              </div>

              <div>
                <span className="block text-sm font-medium text-[#18181B] mb-2">
                  {lang === 'ar' ? 'نوع القماش' : 'Fabric Layer'}
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'sheer' as const, en: 'Wave (160/m)', ar: 'ويفي (١٦٠/م)' },
                    { id: 'blackout' as const, en: 'Blackout (210/m)', ar: 'بلاك أوت (٢١٠/م)' },
                    { id: 'none' as const, en: 'Track Only', ar: 'مسار فقط' },
                  ].map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setFabric(option.id)}
                      className={`px-3 py-2.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap truncate ${
                        fabric === option.id
                          ? 'bg-[#18181B] text-[#F8F7F4] border-[#18181B]'
                          : 'bg-[#F8F7F4] text-[#18181B] border-[#E4E2DC] hover:border-[#A1A1AA]'
                      }`}
                    >
                      {lang === 'ar' ? option.ar : option.en}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="block text-sm font-medium text-[#18181B] mb-2">
                  {lang === 'ar' ? 'طريقة الفتح' : 'Opening Draw'}
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'center' as const, en: 'Center Split', ar: 'من المنتصف' },
                    { id: 'left' as const, en: 'Stack Left', ar: 'لليسار' },
                    { id: 'right' as const, en: 'Stack Right', ar: 'لليمين' },
                  ].map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setDraw(option.id)}
                      className={`px-3 py-2.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap truncate ${
                        draw === option.id
                          ? 'bg-[#18181B] text-[#F8F7F4] border-[#18181B]'
                          : 'bg-[#F8F7F4] text-[#18181B] border-[#E4E2DC] hover:border-[#A1A1AA]'
                      }`}
                    >
                      {lang === 'ar' ? option.ar : option.en}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="block text-sm font-medium text-[#18181B] mb-2">
                    {lang === 'ar' ? 'التثبيت' : 'Mount Type'}
                  </span>
                  <div className="grid grid-cols-1 gap-2">
                    <button
                      type="button"
                      onClick={() => setMount('ceiling')}
                      className={`px-3 py-2 text-xs font-medium rounded-lg border text-start transition-colors cursor-pointer ${
                        mount === 'ceiling'
                          ? 'bg-[#18181B] text-[#F8F7F4] border-[#18181B]'
                          : 'bg-[#F8F7F4] text-[#18181B] border-[#E4E2DC]'
                      }`}
                    >
                      {lang === 'ar' ? 'سقفي مخفي (+٩٠ ر.س)' : 'Ceiling Rail (+90 SAR)'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setMount('wall')}
                      className={`px-3 py-2 text-xs font-medium rounded-lg border text-start transition-colors cursor-pointer ${
                        mount === 'wall'
                          ? 'bg-[#18181B] text-[#F8F7F4] border-[#18181B]'
                          : 'bg-[#F8F7F4] text-[#18181B] border-[#E4E2DC]'
                      }`}
                    >
                      {lang === 'ar' ? 'جداري (شامل)' : 'Wall Bracket (Included)'}
                    </button>
                  </div>
                </div>

                <div>
                  <span className="block text-sm font-medium text-[#18181B] mb-2">
                    {lang === 'ar' ? 'نظام التشغيل' : 'Drive System'}
                  </span>
                  <div className="grid grid-cols-1 gap-2">
                    <button
                      type="button"
                      onClick={() => setPower('smart')}
                      className={`px-3 py-2 text-xs font-medium rounded-lg border text-start transition-colors cursor-pointer ${
                        power === 'smart'
                          ? 'bg-[#18181B] text-[#F8F7F4] border-[#18181B]'
                          : 'bg-[#F8F7F4] text-[#18181B] border-[#E4E2DC]'
                      }`}
                    >
                      {lang === 'ar' ? 'محرك ذكي بالريموت' : 'Smart Motor + Remote'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setPower('manual')}
                      className={`px-3 py-2 text-xs font-medium rounded-lg border text-start transition-colors cursor-pointer ${
                        power === 'manual'
                          ? 'bg-[#18181B] text-[#F8F7F4] border-[#18181B]'
                          : 'bg-[#F8F7F4] text-[#18181B] border-[#E4E2DC]'
                      }`}
                    >
                      {lang === 'ar' ? 'مسار يدوي سلس' : 'Manual Easy-Glide'}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E4E2DC]">
              <div className="flex items-baseline justify-between mb-4">
                <div>
                  <div className="text-xs text-[#52525B]">
                    {lang === 'ar' ? 'السعر التقديري شامل التركيب' : 'Estimated Total (Installed)'}
                  </div>
                  <div className="text-xs text-[#52525B]">
                    {lang === 'ar' ? 'معاينة وقياس مجاني في جدة' : 'Free measurement in Jeddah'}
                  </div>
                </div>
                <div className="font-mono text-2xl font-medium text-[#18181B] tabular-nums">
                  SAR {pricing.toLocaleString()}
                </div>
              </div>

              <button
                type="button"
                onClick={handleAddSystem}
                className="w-full py-3.5 px-5 rounded-lg text-sm font-semibold text-[#F8F7F4] bg-[#8C6239] hover:bg-[#75512E] transition-colors flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18181B]"
              >
                {justAdded ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>{lang === 'ar' ? 'تمت الإضافة إلى السلة' : 'Added System to Bag'}</span>
                  </>
                ) : (
                  <span>
                    {lang === 'ar' ? 'أضف التفصيل إلى السلة' : 'Add Custom Order to Bag'}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
