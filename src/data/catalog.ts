export type ProductCategory = 'Smart Tracks' | 'Curtains' | 'Blinds' | 'Upholstery';
export type Lang = 'en' | 'ar';

export interface ProductVariant {
  id: string;
  label: string;
  labelAr: string;
  priceDelta: number;
  swatchHex: string;
}

export interface ProductItem {
  id: string;
  name: string;
  nameAr: string;
  category: ProductCategory;
  categoryAr: string;
  kicker: string;
  kickerAr: string;
  shortSpec: string;
  shortSpecAr: string;
  price: number;
  unitLabel: string;
  unitLabelAr: string;
  availability: string;
  availabilityAr: string;
  imageUrl: string;
  imageAlt: string;
  description: string;
  descriptionAr: string;
  specs: { label: string; labelAr: string; value: string }[];
  variants: ProductVariant[];
}

export interface CartItem {
  cartItemId: string;
  productId: string;
  name: string;
  variantLabel: string;
  specsSummary: string;
  unitPrice: number;
  quantity: number;
  imageUrl: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  titleAr: string;
  category: string;
  categoryAr: string;
  imageUrl: string;
}

export const BUSINESS_INFO = {
  brandEn: 'Smart Home Curtains',
  brandAr: 'بيت الذكية للستائر والكنب',
  ownerEn: 'Izahar Hussain',
  ownerAr: 'إظهار حسين',
  phonePrimary: '0551618206',
  phoneSecondary: '0531922010',
  whatsappPrimaryHref: 'https://wa.me/966551618206',
  whatsappSecondaryHref: 'https://wa.me/966531922010',
  mapsUrl: 'https://maps.app.goo.gl/kpgwDvBxcPpfCLyv9',
  email: 'izharhussainsaeed@gmail.com',
  addressEn: 'Jeddah · Al-Faisaliyah District · Mahmoud Saeed Market (Jwan Market / Bike Center, Entrance 11)',
  addressAr: 'جدة · حي الفيصلية · سوق محمد سعيد (سوق جوان / مركز الدراجات، بوابة ١١)',
  serviceAreaEn: 'Jeddah, Makkah & Surrounding Cities',
  serviceAreaAr: 'جدة ومكة المكرمة والمدن المجاورة',
};

export const HERO_IMAGE_URL = '/assets/aistudio/1000x750-1_-DcURFB1ZiriuCd.jpg-900_72b46f87.webp';
export const BUSINESS_CARD_IMAGE_URL = '/assets/aistudio/WhatsApp_Image_2026-12-16_at_7.45.38_PM_4aba44b0.jpeg';

export const PRODUCTS: ProductItem[] = [
  {
    id: 'wave-wifey-curtains',
    name: 'Wave Curtains (WiFey Style)',
    nameAr: 'ستائر ويفي (تفصيل وتركيب)',
    category: 'Curtains',
    categoryAr: 'الستائر',
    kicker: '1 Meter Rate · Ceiling & Pelmet Ready',
    kickerAr: '١٦٠ ريال للمتر · مسار مخفي أو بيت ستارة',
    shortSpec: 'SAR 160 / meter · Precision S-wave pleats · Sheer or blackout',
    shortSpecAr: '١٦٠ ريال للمتر · كسرات ويفي متناسقة · شيفون أو بلاك أوت',
    price: 160,
    unitLabel: 'Per 1 meter (tailored)',
    unitLabelAr: 'للمتر الواحد (تفصيل)',
    availability: 'In Stock',
    availabilityAr: 'متوفر',
    imageUrl: '/assets/aistudio/739x1600_D65AF5FD-77A1-4785-8575-C5A43D710C8D.jpg-900_4ad93f5c.webp',
    imageAlt: 'Corner-to-corner recessed ceiling wave curtains in warm stone tone',
    description:
      'Custom wave (WiFey) curtains tailored at SAR 160 per meter with uniform S-fold pleats, recessed ceiling channels or upholstered pelmet boxes, and Turkish fabrics.',
    descriptionAr:
      'تفصيل ستائر ويفي بسعر ١٦٠ ريال للمتر الواحد مع كسرات متناسقة وأقمشة تركية عالية الجودة، مناسبة للمسارات السقفية المخفية أو الجدارية.',
    specs: [
      { label: 'Price Rate', labelAr: 'السعر للمتر', value: 'SAR 160 / 1 Meter' },
      { label: 'Track Options', labelAr: 'المسار', value: 'L-Shape · Curved · Straight' },
      { label: 'Fabric Layers', labelAr: 'الخامات', value: 'Sheer · Linen · Blackout' },
      { label: 'Lead Time', labelAr: 'مدة التنفيذ', value: '3–5 Days' },
    ],
    variants: [
      { id: 'warm-stone', label: 'Warm Stone', labelAr: 'حجري دافئ', priceDelta: 0, swatchHex: '#CEC8BE' },
      { id: 'ash-grey', label: 'Ash Grey & Sheer', labelAr: 'رمادي مع شيفون أبيض', priceDelta: 0, swatchHex: '#A6A4A0' },
      { id: 'champagne', label: 'Champagne Two-Tone', labelAr: 'شامبين درجتين', priceDelta: 20, swatchHex: '#CBB89D' },
    ],
  },
  {
    id: 'custom-sofa-majlis',
    name: 'Sofa Crafting & Majlis (SAR 350 / 1 m)',
    nameAr: 'تفصيل كنب ومجالس (٣٥٠ ريال / ١ متر)',
    category: 'Upholstery',
    categoryAr: 'الكنب والمجالس',
    kicker: 'Sofa 350 · Per 1 Meter · Custom Built',
    kickerAr: 'كنب ٣٥٠ ريال · للمتر الواحد · تفصيل كامل',
    shortSpec: 'SAR 350 / 1 meter · L-shape sofas, ottomans & matching cushions',
    shortSpecAr: '٣٥٠ ريال / ١ متر · كنب زاوية، مجالس أرضية، وبطرمة مع مساند',
    price: 350,
    unitLabel: 'Per 1 meter (custom built)',
    unitLabelAr: 'للمتر الواحد (تفصيل كامل)',
    availability: 'Made to Measure',
    availabilityAr: 'تفصيل حسب الطلب',
    imageUrl: '/assets/aistudio/750x1000-1_-TKkvYzbmwyNaJ5.jpg-900_f13418a7.webp',
    imageAlt: 'Taupe linen L-shaped sofa with walnut wood arm frame, ottomans and sheer curtains',
    description:
      'Custom sofas, L-sectionals, and Arabic or Batarma Majlis seating at SAR 350 per 1 meter, crafted with high-density foam, solid wood frames, and Turkish fabrics.',
    descriptionAr:
      'تفصيل الكنب والمجالس العربية والبطرمة بسعر ٣٥٠ ريال للمتر الواحد بإسفنج عالي الكثافة وهيكل خشبي متين وأقمشة تركية فاخرة.',
    specs: [
      { label: 'Price Rate', labelAr: 'السعر للمتر', value: 'SAR 350 / 1 Meter' },
      { label: 'Foam Density', labelAr: 'كثافة الإسفنج', value: 'High-Resilience D40' },
      { label: 'Styles', labelAr: 'الأنماط', value: 'Modern L-Sofa · Floor Majlis' },
      { label: 'Delivery', labelAr: 'التوصيل', value: 'All Jeddah & Makkah' },
    ],
    variants: [
      { id: 'taupe-linen', label: 'Taupe Linen + Wood', labelAr: 'كتان رمادي مع خشب', priceDelta: 0, swatchHex: '#9C948A' },
      { id: 'charcoal-velvet', label: 'Charcoal Velvet', labelAr: 'مخمل فحمي', priceDelta: 0, swatchHex: '#4E4F52' },
      { id: 'white-boucle', label: 'White Bouclé', labelAr: 'بوكليه أبيض', priceDelta: 40, swatchHex: '#EDEAE2' },
    ],
  },
  {
    id: 'moroccan-lattice-majlis',
    name: 'Moroccan Lattice & Classic Sofa (SAR 350 / 1 m)',
    nameAr: 'كنب ومجالس مغربية وكلاسيك (٣٥٠ ريال / ١ متر)',
    category: 'Upholstery',
    categoryAr: 'الكنب والمجالس',
    kicker: 'Sofa 350 · 1 m · Moroccan & Tufted Suites',
    kickerAr: 'كنب ٣٥٠ ريال / ١ متر · مغربي وكابتونيه',
    shortSpec: 'SAR 350 / 1 m · White lattice wood base, tufted velvet & matching tables',
    shortSpecAr: '٣٥٠ ريال / ١ متر · خشب مزخرف أبيض، مخمل كابتونيه وطاولات',
    price: 350,
    unitLabel: 'Per 1 meter (custom built)',
    unitLabelAr: 'للمتر الواحد (تفصيل كامل)',
    availability: 'Made to Measure',
    availabilityAr: 'تفصيل حسب الطلب',
    imageUrl: '/assets/aistudio/1280x960_2FCBE114-442B-4D99-B4F4-FDB84BA950D5.jpg-900_91cd7cdc.webp',
    imageAlt: 'Moroccan white lattice base L-shaped sofa in brown linen with matching curtains',
    description:
      'Custom Moroccan lattice-front sofas and tufted reception suites built to measure at SAR 350 per 1 meter, including corner tables and matching curtain drapery.',
    descriptionAr:
      'تفصيل كنب ومجالس مغربية بواجهات خشبية مزخرفة وكنب صالونات كابتونيه بسعر ٣٥٠ ريال للمتر الواحد مع إمكانية تنسيق الستائر والطاولات.',
    specs: [
      { label: 'Price Rate', labelAr: 'السعر للمتر', value: 'SAR 350 / 1 Meter' },
      { label: 'Frame Base', labelAr: 'القاعدة', value: 'Carved Lattice Wood / Tufted' },
      { label: 'Curtain Match', labelAr: 'تنسيق الستائر', value: 'Available at SAR 160 / 1 m' },
      { label: 'Delivery', labelAr: 'التوصيل', value: 'Jeddah & Makkah' },
    ],
    variants: [
      { id: 'mocha-lattice', label: 'Mocha + White Lattice', labelAr: 'موكا مع خشب أبيض', priceDelta: 0, swatchHex: '#7A685B' },
      { id: 'slate-camel', label: 'Slate Blue & Camel', labelAr: 'أزرق رمادي وجملي', priceDelta: 0, swatchHex: '#596A78' },
      { id: 'champagne-tuft', label: 'Champagne Gold Tuft', labelAr: 'شامبين كابتونيه', priceDelta: 0, swatchHex: '#B6A896' },
    ],
  },
  {
    id: 'sadu-floor-majlis',
    name: 'Sadu & Batarma Floor Majlis (SAR 350 / 1 m)',
    nameAr: 'مجالس سدو وبطرمة أرضية (٣٥٠ ريال / ١ متر)',
    category: 'Upholstery',
    categoryAr: 'الكنب والمجالس',
    kicker: 'Sofa 350 · 1 m · Traditional & Modern Sadu',
    kickerAr: '٣٥٠ ريال / ١ متر · مجالس سدو وبطرمة',
    shortSpec: 'SAR 350 / 1 m · Sadu striped cushions, bolsters & matching Roman blinds',
    shortSpecAr: '٣٥٠ ريال / ١ متر · مساند ومراكي سدو فاخرة مع ستائر متطابقة',
    price: 350,
    unitLabel: 'Per 1 meter (custom built)',
    unitLabelAr: 'للمتر الواحد (تفصيل كامل)',
    availability: 'Made to Measure',
    availabilityAr: 'تفصيل حسب الطلب',
    imageUrl: '/assets/aistudio/1080x779_F82A3B30-46EF-4628-A055-BEFD4279F9AB.jpg-900_3bdd3338.webp',
    imageAlt: 'Arabic floor Majlis in off-white fabric with traditional Sadu woven trim and Roman blinds',
    description:
      'Authentic Saudi Sadu and Batarma floor Majlis seating tailored at SAR 350 per 1 meter with firm orthopedic seating cushions, armrests, and matching Sadu Roman or roller blinds.',
    descriptionAr:
      'تفصيل مجالس عربية أرضية وبطرمة بنقشات السدو التراثية والعصرية بسعر ٣٥٠ ريال للمتر الواحد مع مراكي ومساند مريحة وستائر رول أو رومانية متناسقة.',
    specs: [
      { label: 'Price Rate', labelAr: 'السعر للمتر', value: 'SAR 350 / 1 Meter' },
      { label: 'Pattern Options', labelAr: 'النقشات', value: 'Cream · Navy · Grey Sadu' },
      { label: 'Foam Support', labelAr: 'الإسفنج', value: 'Firm Multi-Layer Foam' },
      { label: 'Turnaround', labelAr: 'مدة التنفيذ', value: '3–5 Days' },
    ],
    variants: [
      { id: 'ivory-sadu', label: 'Ivory & Maroon Sadu', labelAr: 'أوف وايت مع سدو عنابي', priceDelta: 0, swatchHex: '#E5DFD5' },
      { id: 'navy-sadu', label: 'Deep Navy Sadu', labelAr: 'كحلي مع سدو بيج', priceDelta: 0, swatchHex: '#253852' },
      { id: 'grey-sadu', label: 'Ash Grey & Burgundy Sadu', labelAr: 'رمادي مع سدو عنابي', priceDelta: 0, swatchHex: '#8E8F92' },
    ],
  },
  {
    id: 'modern-sectional-outdoor-sofa',
    name: 'Modern Sectional & Patio Sofa (SAR 350 / 1 m)',
    nameAr: 'كنب مودرن أمريكي وجلسات خارجية (٣٥٠ ريال / ١ متر)',
    category: 'Upholstery',
    categoryAr: 'الكنب والمجالس',
    kicker: 'Sofa 350 · 1 m · Indoor & Courtyard',
    kickerAr: 'كنب ٣٥٠ ريال / ١ متر · داخلي وخارجي',
    shortSpec: 'SAR 350 / 1 m · Deep plush lounge sectionals & weather-ready patio sets',
    shortSpecAr: '٣٥٠ ريال / ١ متر · كنب استرخاء عميق وجلسات حدائق وأحواش',
    price: 350,
    unitLabel: 'Per 1 meter (custom built)',
    unitLabelAr: 'للمتر الواحد (تفصيل كامل)',
    availability: 'Made to Measure',
    availabilityAr: 'تفصيل حسب الطلب',
    imageUrl: '/assets/aistudio/1170x1074_563715A4-C81D-4918-B9F1-8968CE0F9BD7.jpg-900_9352e9a6.webp',
    imageAlt: 'Modern light-grey deep sectional sofa with chaise lounge in contemporary living room',
    description:
      'Contemporary deep-seat sectional sofas and steel-frame outdoor patio seating tailored to your room or courtyard dimensions starting at SAR 350 per 1 meter.',
    descriptionAr:
      'تفصيل كنب مودرن عميق مع شيزلونج وجلسات حدائق خارجية بأقمشة مقاومة للبقع والشمس بسعر ٣٥٠ ريال للمتر الواحد.',
    specs: [
      { label: 'Price Rate', labelAr: 'السعر للمتر', value: 'SAR 350 / 1 Meter' },
      { label: 'Configuration', labelAr: 'التصميم', value: 'Chaise L-Sofa · Outdoor Set' },
      { label: 'Fabric', labelAr: 'الأقمشة', value: 'Stain-Guard / Outdoor Linen' },
      { label: 'Delivery', labelAr: 'التوصيل', value: 'All Jeddah & Makkah' },
    ],
    variants: [
      { id: 'mist-linen', label: 'Mist Grey Linen', labelAr: 'رمادي فاتح', priceDelta: 0, swatchHex: '#D1CFC9' },
      { id: 'patio-slate', label: 'Outdoor Slate Grey', labelAr: 'رمادي خارجي مقاوم', priceDelta: 0, swatchHex: '#6E747B' },
      { id: 'charcoal-plush', label: 'Charcoal Velvet', labelAr: 'مخمل فحمي', priceDelta: 0, swatchHex: '#4E4F52' },
    ],
  },
  {
    id: 'royal-majlis-set',
    name: 'Royal Emerald & Navy Tufted Majlis (SAR 350 / 1 m)',
    nameAr: 'مجالس ملكية كابتونيه ومجالس أرضية (٣٥٠ ريال / ١ متر)',
    category: 'Upholstery',
    categoryAr: 'الكنب والمجالس',
    kicker: 'Sofa 350 · 1 m · Gold Trim & Floor Frames',
    kickerAr: '٣٥٠ ريال / ١ متر · تنجيد كابتونيه وخشب مذهب',
    shortSpec: 'SAR 350 / 1 m · Button-tufted velvet backs & matching curtains available',
    shortSpecAr: '٣٥٠ ريال / ١ متر · تنجيد كابتونيه فاخر وتنسيق ستائر متطابقة',
    price: 350,
    unitLabel: 'Per 1 meter (custom built)',
    unitLabelAr: 'للمتر الواحد (تفصيل)',
    availability: 'Made to Measure',
    availabilityAr: 'تفصيل حسب الطلب',
    imageUrl: '/assets/aistudio/1000x750_F7CFBCFA-297C-4ABB-A87C-49F02D40294C.jpg-900_43881849.webp',
    imageAlt: 'Royal emerald green tufted Majlis seating with gold carved trim and matching curtains',
    description:
      'Tailored formal reception Majlis sets in emerald green, navy blue, or warm sand velvet—available as floor Batarma seating or carved-crown frames with matching curtains.',
    descriptionAr:
      'تفصيل مجالس استقبال فاخرة بتنجيد كابتونيه بألوان الزمردي والكحلي والبيج، مع خيار المجالس الأرضية أو الإطارات المزخرفة وتنسيق الستائر.',
    specs: [
      { label: 'Base Rate', labelAr: 'السعر للمتر', value: 'SAR 350 / 1 Meter' },
      { label: 'Upholstery', labelAr: 'التنجيد', value: 'Tufted Velvet / Jacquard' },
      { label: 'Matching Curtains', labelAr: 'تنسيق الستائر', value: 'Available at SAR 160/m' },
      { label: 'Turnaround', labelAr: 'مدة التنفيذ', value: '4–6 Days' },
    ],
    variants: [
      { id: 'royal-emerald', label: 'Emerald & Gold', labelAr: 'أخضر زمردي وذهبي', priceDelta: 0, swatchHex: '#1D4D42' },
      { id: 'deep-navy', label: 'Deep Navy Tufted', labelAr: 'كحلي كابتونيه', priceDelta: 0, swatchHex: '#283655' },
      { id: 'sand-blue', label: 'Sand & Blue Cushions', labelAr: 'بيج مع خداديات زرقاء', priceDelta: 0, swatchHex: '#C8B9A6' },
    ],
  },
  {
    id: 'smart-motorized-curtains',
    name: 'Smart Motorized Wave Curtains',
    nameAr: 'ستائر ذكية بمحرك وتحكم عن بُعد',
    category: 'Smart Tracks',
    categoryAr: 'المسارات الذكية',
    kicker: 'Remote & App Control · Whisper Motor',
    kickerAr: 'تحكم ذكي عن بُعد · محرك هادئ',
    shortSpec: 'Custom motorized track + wave drapery · 1-year warranty · Jeddah install',
    shortSpecAr: 'مسار ذكي مع ريموت + ستارة ويفي · ضمان سنة · تركيب في جدة',
    price: 1250,
    unitLabel: 'Complete 3m motorized kit',
    unitLabelAr: 'طقم مسار ذكي ٣ متر كامل',
    availability: 'In Stock',
    availabilityAr: 'متوفر',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_7.45.27_PM.jpeg_1_95dc1eca.jpeg',
    imageAlt: 'Smart motorized beige curtains with handheld remote control in a modern Jeddah living room',
    description:
      'Motorized smart curtain tracks operated by wireless remote, wall switch, or smartphone app. Tailored and installed cleanly across Jeddah and Makkah.',
    descriptionAr:
      'ستائر ذكية مزودة بمحرك هادئ مع جهاز تحكم عن بُعد أو عبر الجوال، مع خدمة التفصيل والتركيب الاحترافي في جدة ومكة المكرمة.',
    specs: [
      { label: 'Control', labelAr: 'طريقة التحكم', value: 'Remote · Wi-Fi App · Touch' },
      { label: 'Acoustic Level', labelAr: 'مستوى الصوت', value: 'Ultra-Quiet Brushless' },
      { label: 'Warranty', labelAr: 'الضمان', value: '1 Year Full Service' },
      { label: 'Installation', labelAr: 'التركيب', value: 'Jeddah & Makkah On-Site' },
    ],
    variants: [
      { id: 'champagne-beige', label: 'Champagne Beige', labelAr: 'بيج شامبين', priceDelta: 0, swatchHex: '#CBB89D' },
      { id: 'warm-ivory', label: 'Warm Ivory', labelAr: 'أبيض عاجي', priceDelta: 0, swatchHex: '#EAE4D7' },
      { id: 'slate-grey', label: 'Slate Grey', labelAr: 'رمادي داكن', priceDelta: 80, swatchHex: '#5A5D64' },
    ],
  },
  {
    id: 'smart-blackout-vertical-blinds',
    name: 'Vertical & Smart Roller Blinds',
    nameAr: 'ستائر عمودية ورول بلاك أوت ذكي',
    category: 'Blinds',
    categoryAr: 'ستائر الرول والعمودية',
    kicker: '100% Sun Block · Office & Home',
    kickerAr: 'عزل حراري وضوئي · للمكاتب والمنازل',
    shortSpec: 'Thermal blackout weave · Vertical & horizontal slats · Motorized ready',
    shortSpecAr: 'عازل للشمس والحرارة · شرائح عمودية وأفقية · قابل للتحكم الذكي',
    price: 290,
    unitLabel: 'Per square meter',
    unitLabelAr: 'للمتر المربع',
    availability: 'In Stock',
    availabilityAr: 'متوفر',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_7.45.39_PM.jpeg_26_2faf4d22.jpeg',
    imageAlt: 'Full-wall modern grey vertical blinds installed in a sunlit room',
    description:
      'Clean-lined vertical blinds, horizontal venetian blinds, and smart blackout roller shades engineered to cut intense Jeddah afternoon heat and glare.',
    descriptionAr:
      'ستائر عمودية وأفقية وستائر رول بلاك أوت مصممة لعزل حرارة الشمس وأشعتها المباشرة بفعالية عالية للمنازل والمكاتب.',
    specs: [
      { label: 'Heat Rejection', labelAr: 'العزل الحراري', value: 'Up to 92% UV & Heat' },
      { label: 'Options', labelAr: 'الأنواع', value: 'Vertical · Roller · Venetian' },
      { label: 'Motor Upgrade', labelAr: 'ترقية ذكية', value: 'Optional Smart Tube' },
      { label: 'Maintenance', labelAr: 'الصيانة', value: 'Wipe-Clean Dust Resistant' },
    ],
    variants: [
      { id: 'silver-slate', label: 'Silver Slate', labelAr: 'فضي رمادي', priceDelta: 0, swatchHex: '#8E9399' },
      { id: 'warm-stone', label: 'Warm Stone', labelAr: 'حجري دافئ', priceDelta: 0, swatchHex: '#C8BFAE' },
      { id: 'deep-charcoal', label: 'Deep Charcoal', labelAr: 'فحمي غامق', priceDelta: 35, swatchHex: '#33363A' },
    ],
  },
  {
    id: 'al-madan-venetian-blinds',
    name: 'Al-Madan 50mm Venetian Blinds (Wood & Metal)',
    nameAr: 'ستائر المعدن والخشب الأفقية (Al-Madan 50mm)',
    category: 'Blinds',
    categoryAr: 'ستائر الرول والعمودية',
    kicker: '50mm Slats · Decorative Tapes · Custom Cut',
    kickerAr: 'شرائح ٥٠ ملم معدن وخشب · شريط ديكور',
    shortSpec: '50mm Urban Grey, Sand & Dark Walnut slats · Precise light tilt control',
    shortSpecAr: 'شرائح أفقية معدن وخشب مقاس ٥٠ ملم · تحكم دقيق بدخول الإضاءة',
    price: 320,
    unitLabel: 'Per square meter (installed)',
    unitLabelAr: 'للمتر المربع مع التركيب',
    availability: 'In Stock',
    availabilityAr: 'متوفر',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-17_at_10.26.11_PM.jpeg___02d02982.jpeg',
    imageAlt: 'Al-Madan 50mm grey wooden and metal venetian blinds with vertical fabric tapes and pelmet valance',
    description:
      'Al-Madan 50mm horizontal Venetian blinds available in brushed metal aluminum and fine-grain faux wood slats with matching valance and decorative cloth tapes.',
    descriptionAr:
      'ستائر المعدن والخشب الأفقية (فينيسيا) بمقاس ٥٠ ملم مع شرائط قماشية أنيقة وعلبة علوية متناسقة للتحكم الكامل بالضوء والخصوصية في المنازل والمكاتب.',
    specs: [
      { label: 'Slat Size', labelAr: 'عرض الشريحة', value: '50mm Metal / Faux Wood' },
      { label: 'Tilt & Lift', labelAr: 'التحكم', value: 'Dual Cord or Motorized' },
      { label: 'Privacy', labelAr: 'الخصوصية', value: '180° Light Angle Control' },
      { label: 'Installation', labelAr: 'التركيب', value: 'Jeddah & Makkah On-Site' },
    ],
    variants: [
      { id: 'urban-grey', label: 'Urban Grey', labelAr: 'رمادي عصري', priceDelta: 0, swatchHex: '#8E8B88' },
      { id: 'dark-walnut', label: 'Dark Brown Walnut', labelAr: 'بني جوزي داكن', priceDelta: 25, swatchHex: '#4E392E' },
      { id: 'sand-beige', label: 'Sand Beige Wood', labelAr: 'بيج رملي خشبي', priceDelta: 0, swatchHex: '#C4B39D' },
    ],
  },
  {
    id: 'sofa-reupholstery-carpentry',
    name: 'Sofa Re-Upholstery & Carpentry (SAR 350 / 1 m)',
    nameAr: 'تنجيد وتلبيس الكنب والنجارة (٣٥٠ ريال / ١ متر)',
    category: 'Upholstery',
    categoryAr: 'الكنب والمجالس',
    kicker: 'Sofa 350 · 1 m · Re-Upholstery & Wardrobes',
    kickerAr: 'تنجيد ٣٥٠ ريال / ١ متر · نجارة الدواليب',
    shortSpec: 'SAR 350 / 1 m · Re-upholstery, slipcovers, and wardrobe/cabinet carpentry',
    shortSpecAr: '٣٥٠ ريال / ١ متر · تجديد الكنب، تلبيس، معلم نجار ودواليب',
    price: 350,
    unitLabel: 'Per 1 meter (re-upholstery)',
    unitLabelAr: 'للمتر الواحد (تنجيد)',
    availability: 'Fast Turnaround',
    availabilityAr: 'تنفيذ سريع',
    imageUrl: '/assets/aistudio/1000x750-1_-JsJ6uTO3KvCo4Q.jpg-900_e28e657f.webp',
    imageAlt: 'Re-upholstered charcoal velvet sectional sofa with teal and terracotta cushions',
    description:
      'Restore your existing sofa frames with expert wood carpentry, fresh foam cores, custom slipcovers, or Turkish velvet re-upholstery at SAR 350 per 1 meter.',
    descriptionAr:
      'خدمة تنجيد وتلبيس الكنب بسعر ٣٥٠ ريال للمتر الواحد وتحويل القديم إلى جديد مع معلم نجار محترف لإصلاح الهياكل وتفصيل الدواليب بأنواعها.',
    specs: [
      { label: 'Re-Upholstery', labelAr: 'التنجيد', value: 'SAR 350 / 1 Meter' },
      { label: 'Carpentry', labelAr: 'النجارة', value: 'Sofas · Wardrobes · Cabinets' },
      { label: 'Pickup & Drop', labelAr: 'النقل', value: 'Door-to-Door Jeddah' },
      { label: 'Turnaround', labelAr: 'مدة الإنجاز', value: '4–6 Business Days' },
    ],
    variants: [
      { id: 'charcoal-velvet', label: 'Charcoal Velvet', labelAr: 'مخمل فحمي', priceDelta: 0, swatchHex: '#4A4B4E' },
      { id: 'taupe-quilted', label: 'Taupe Quilted', labelAr: 'مخمل مبطن بيج', priceDelta: 0, swatchHex: '#A69D93' },
      { id: 'royal-blue-tuft', label: 'Tufted Royal Blue', labelAr: 'أزرق ملكي كابتونيه', priceDelta: 0, swatchHex: '#355A7A' },
    ],
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-charcoal-sectional',
    title: 'Sofa 350 SAR / 1 m · Charcoal Velvet Sectional Sofa',
    titleAr: 'كنب ٣٥٠ ريال / ١ متر · كنب زاوية مخمل فحمي عصري',
    category: 'Sofas 350/m',
    categoryAr: 'كنب ٣٥٠/م',
    imageUrl: '/assets/aistudio/1000x750-1_-JsJ6uTO3KvCo4Q.jpg-900_e28e657f.webp',
  },
  {
    id: 'gal-white-boucle-slat',
    title: 'Sofa 350 SAR / 1 m · White Bouclé Salon & Wave Curtains',
    titleAr: 'كنب ٣٥٠ ريال / ١ متر · كنب بوكليه أبيض مع ستائر ويفي',
    category: 'Sofas 350/m',
    categoryAr: 'كنب ٣٥٠/م',
    imageUrl: '/assets/aistudio/1000x750-1_-DcURFB1ZiriuCd.jpg-900_72b46f87.webp',
  },
  {
    id: 'gal-modern-grey-sectional',
    title: 'Sofa 350 SAR / 1 m · Modern Mist Grey Chaise Sectional',
    titleAr: 'كنب ٣٥٠ ريال / ١ متر · كنب مودرن رمادي فاتح مع شيزلونج',
    category: 'Sofas 350/m',
    categoryAr: 'كنب ٣٥٠/م',
    imageUrl: '/assets/aistudio/1170x1074_563715A4-C81D-4918-B9F1-8968CE0F9BD7.jpg-900_9352e9a6.webp',
  },
  {
    id: 'gal-moroccan-lattice-sofa',
    title: 'Sofa 350 SAR / 1 m · Moroccan Lattice Wood Base Majlis',
    titleAr: 'كنب ٣٥٠ ريال / ١ متر · مجلس مغربي خشب مزخرف أبيض',
    category: 'Sofas 350/m',
    categoryAr: 'كنب ٣٥٠/م',
    imageUrl: '/assets/aistudio/1280x960_2FCBE114-442B-4D99-B4F4-FDB84BA950D5.jpg-900_91cd7cdc.webp',
  },
  {
    id: 'gal-slate-camel-tufted',
    title: 'Sofa 350 SAR / 1 m · Slate Blue & Camel Tufted Salon Suite',
    titleAr: 'كنب ٣٥٠ ريال / ١ متر · طقم كنب كابتونيه أزرق وجملي',
    category: 'Sofas 350/m',
    categoryAr: 'كنب ٣٥٠/م',
    imageUrl: '/assets/aistudio/1280x960_3BE9A089-23A3-43F3-91E4-2383F953A8C7.jpg-900_864fda82.webp',
  },
  {
    id: 'gal-taupe-wood-sofa',
    title: 'Sofa 350 SAR / 1 m · Taupe Linen L-Sofa & Wood Frame',
    titleAr: 'كنب ٣٥٠ ريال / ١ متر · كنب كتان رمادي مع ذراع خشبي',
    category: 'Sofas 350/m',
    categoryAr: 'كنب ٣٥٠/م',
    imageUrl: '/assets/aistudio/750x1000-1_-TKkvYzbmwyNaJ5.jpg-900_f13418a7.webp',
  },
  {
    id: 'gal-champagne-tufted-majlis',
    title: 'Sofa 350 SAR / 1 m · Champagne Gold Majlis & Mirror Table',
    titleAr: 'كنب ٣٥٠ ريال / ١ متر · مجلس شامبين كابتونيه مع طاولة مرايا',
    category: 'Majlis 350/m',
    categoryAr: 'مجالس ٣٥٠/م',
    imageUrl: '/assets/aistudio/1032x581_8075D658-2125-42A1-80A2-DB550D8EEB03.jpg-900_cfb5b1cc.webp',
  },
  {
    id: 'gal-sadu-roman-majlis',
    title: 'Sofa 350 SAR / 1 m · Ivory Sadu Floor Majlis & Roman Blinds',
    titleAr: 'مجلس ٣٥٠ ريال / ١ متر · مجلس سدو أوف وايت مع ستائر متناسقة',
    category: 'Majlis 350/m',
    categoryAr: 'مجالس ٣٥٠/م',
    imageUrl: '/assets/aistudio/1080x779_F82A3B30-46EF-4628-A055-BEFD4279F9AB.jpg-900_3bdd3338.webp',
  },
  {
    id: 'gal-sadu-closeup',
    title: 'Sofa 350 SAR / 1 m · Woven Sadu Cushion & Floor Mattress',
    titleAr: 'مجلس ٣٥٠ ريال / ١ متر · تفصيل مساند ومراتب سدو فاخرة',
    category: 'Majlis 350/m',
    categoryAr: 'مجالس ٣٥٠/م',
    imageUrl: '/assets/aistudio/1080x807_BAD0F258-16B3-4A4B-A713-D81F9A662E33.jpg-900_b7e02194.webp',
  },
  {
    id: 'gal-navy-sadu-batarma',
    title: 'Sofa 350 SAR / 1 m · Deep Navy Sadu Batarma Majlis',
    titleAr: 'مجلس ٣٥٠ ريال / ١ متر · بطرمة كحلي بنقشة السدو الفاخرة',
    category: 'Majlis 350/m',
    categoryAr: 'مجالس ٣٥٠/م',
    imageUrl: '/assets/aistudio/1170x854_F2281E01-0EEE-4B70-9625-F893B865D189.jpg-900_9aea83bc.webp',
  },
  {
    id: 'gal-grey-sadu-roller',
    title: 'Sofa 350 SAR / 1 m · Grey Sadu Floor Majlis & Roller Blinds',
    titleAr: 'مجلس ٣٥٠ ريال / ١ متر · مجلس سدو رمادي مع ستائر رول',
    category: 'Majlis 350/m',
    categoryAr: 'مجالس ٣٥٠/م',
    imageUrl: '/assets/aistudio/1800x1012_3D80A23D-F2DF-4154-A80A-7953F803F2D1.jpg-900_4ad13e68.webp',
  },
  {
    id: 'gal-outdoor-patio-sofa',
    title: 'Sofa 350 SAR / 1 m · Outdoor Patio & Garden Seating Set',
    titleAr: 'كنب ٣٥٠ ريال / ١ متر · جلسة خارجية للحدائق والأحواش',
    category: 'Sofas 350/m',
    categoryAr: 'كنب ٣٥٠/م',
    imageUrl: '/assets/aistudio/1170x754_C388A4CF-CE7F-4BE2-86D4-2651698821DE.jpg-900_796389ec.webp',
  },
  {
    id: 'gal-beige-u-majlis',
    title: 'Sofa 350 SAR / 1 m · Warm Beige U-Shape Floor Majlis',
    titleAr: 'مجلس ٣٥٠ ريال / ١ متر · مجلس أرضي بيج كامل حرف U',
    category: 'Majlis 350/m',
    categoryAr: 'مجالس ٣٥٠/م',
    imageUrl: '/assets/aistudio/1024x492_15912656-DB9D-474F-BF76-506E10DC5E1F.jpg-900_6f595a2e.webp',
  },
  {
    id: 'gal-beige-u-majlis-2',
    title: 'Sofa 350 SAR / 1 m · Neutral Sand Floor Majlis & Bolsters',
    titleAr: 'مجلس ٣٥٠ ريال / ١ متر · مجلس أرضي بيج ناعم مع مراكي دائرية',
    category: 'Majlis 350/m',
    categoryAr: 'مجالس ٣٥٠/م',
    imageUrl: '/assets/aistudio/1024x492_73601832-AB9C-4CF1-B48E-37538F0BE723.jpg-900_81b2d8e3.webp',
  },
  {
    id: 'gal-white-embroidered-majlis',
    title: 'Sofa 350 SAR / 1 m · White Geometric Embroidered Majlis',
    titleAr: 'مجلس ٣٥٠ ريال / ١ متر · مجلس أرضي أبيض مطرز بنقوش هندسية',
    category: 'Majlis 350/m',
    categoryAr: 'مجالس ٣٥٠/م',
    imageUrl: '/assets/aistudio/1170x1160_162F4F2F-A26D-4937-9708-41695AEEC482.jpg-900_eab250f5.webp',
  },
  {
    id: 'gal-emerald-damask-majlis',
    title: 'Sofa 350 SAR / 1 m · Emerald Damask Floor Majlis & Tables',
    titleAr: 'مجلس ٣٥٠ ريال / ١ متر · مجلس عربي زمردي منقوش مع طاولات',
    category: 'Majlis 350/m',
    categoryAr: 'مجالس ٣٥٠/م',
    imageUrl: '/assets/aistudio/1170x1162_C8BC81D2-3A1E-459B-98D1-CE50A315C1E4.jpg-900_1e8b7300.webp',
  },
  {
    id: 'gal-navy-floor-majlis',
    title: 'Sofa 350 SAR / 1 m · Deep Navy Tufted Floor Majlis',
    titleAr: 'مجلس ٣٥٠ ريال / ١ متر · مجلس أرضي كحلي كابتونيه',
    category: 'Majlis 350/m',
    categoryAr: 'مجالس ٣٥٠/م',
    imageUrl: '/assets/aistudio/1024x768_B567BB85-488A-482F-9774-98D517313DCF.jpg-900_6c1747b4.webp',
  },
  {
    id: 'gal-sand-blue-majlis',
    title: 'Sofa 350 SAR / 1 m · Sand Floor Majlis & Blue Cushions',
    titleAr: 'مجلس ٣٥٠ ريال / ١ متر · مجلس أرضي بيج مع خداديات زرقاء',
    category: 'Majlis 350/m',
    categoryAr: 'مجالس ٣٥٠/م',
    imageUrl: '/assets/aistudio/1024x768_DA0EE408-881C-452B-AF16-64E6AF14931C.jpg-900_828067eb.webp',
  },
  {
    id: 'gal-brocade-majlis-curtains',
    title: 'Sofa 350 SAR / 1 m · Brocade Majlis & Matching Curtains',
    titleAr: 'مجلس ٣٥٠ ريال / ١ متر · مجلس عربي منقوش مع ستائر متناسقة',
    category: 'Majlis 350/m',
    categoryAr: 'مجالس ٣٥٠/م',
    imageUrl: '/assets/aistudio/1024x838_B552174C-066C-4C90-A112-EF2F300BF2C6.jpg-900_b003e0b0.webp',
  },
  {
    id: 'gal-emerald-majlis',
    title: 'Royal Emerald Green Tufted Majlis & Curtains',
    titleAr: 'مجلس ملكي أخضر زمردي كابتونيه مع ستائر متناسقة',
    category: 'Majlis 350/m',
    categoryAr: 'مجالس ٣٥٠/م',
    imageUrl: '/assets/aistudio/1000x750_F7CFBCFA-297C-4ABB-A87C-49F02D40294C.jpg-900_43881849.webp',
  },
  {
    id: 'gal-al-madan-blinds',
    title: 'Al-Madan 50mm Grey Venetian Blinds (Metal & Wood)',
    titleAr: 'ستائر المعدن والخشب الأفقية ٥٠ ملم (Al-Madan)',
    category: 'Al-Madan Blinds',
    categoryAr: 'ستائر معدن وخشب',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-17_at_10.26.11_PM.jpeg___02d02982.jpeg',
  },
  {
    id: 'gal-cream-recessed-wave',
    title: 'Wave Curtains (160 SAR/m) · Cream Recessed Ceiling Track',
    titleAr: 'ستائر ويفي ١٦٠ ريال/م · لون كريمي بمسار سقفي مخفي',
    category: 'Wave Curtains',
    categoryAr: 'ستائر ويفي',
    imageUrl: '/assets/aistudio/1080x1086_9FB26634-3FC5-48E7-9765-6BDC1D6F705D.jpg-900_602e41d3.webp',
  },
  {
    id: 'gal-two-tone-wave',
    title: 'Wave Curtains (160 SAR/m) · Two-Tone Ivory & Taupe Border',
    titleAr: 'ستائر ويفي ١٦٠ ريال/م · ستائر درجتين أبيض وترابي',
    category: 'Wave Curtains',
    categoryAr: 'ستائر ويفي',
    imageUrl: '/assets/aistudio/1200x1600_9765AAEE-2CFF-4448-86B4-19AC8233CC78.jpg-900_3de6d5c0.webp',
  },
  {
    id: 'gal-showroom-glass-wave',
    title: 'Wave Curtains (160 SAR/m) · Showroom Glass Door Display',
    titleAr: 'ستائر ويفي ١٦٠ ريال/م · عرض المعرض على الواجهة الزجاجية',
    category: 'Wave Curtains',
    categoryAr: 'ستائر ويفي',
    imageUrl: '/assets/aistudio/1200x1600_4205D4AB-8926-40FC-B7E9-15AAB91F4F02.jpg-900_4a310196.webp',
  },
  {
    id: 'gal-l-shape-wave',
    title: 'Wave Curtains (160 SAR/m) · L-Shape Recessed Ceiling Track',
    titleAr: 'ستائر ويفي ١٦٠ ريال/م · مسار سقفي مخفي حرف L',
    category: 'Wave Curtains',
    categoryAr: 'ستائر ويفي',
    imageUrl: '/assets/aistudio/739x1600_D65AF5FD-77A1-4785-8575-C5A43D710C8D.jpg-900_4ad93f5c.webp',
  },
  {
    id: 'gal-poster-cream-smart-sofa',
    title: 'Smart Home Curtains · Tufted Cream L-Sofa & Smart Sheer Wave',
    titleAr: 'بيت الذكية للستائر · كنب زاوية كابتونيه كريمي وستائر ذكية',
    category: 'Showroom & Posters',
    categoryAr: 'معرض وتصاميم بيت الذكية',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_7.45.32_PM.jpeg_4_41aad101.jpeg',
  },
  {
    id: 'gal-olive-wood-wall-sofa',
    title: 'Sofa 350 SAR / 1 m · Olive Tufted Sectional & Wood Paneling',
    titleAr: 'كنب ٣٥٠ ريال / ١ متر · كنب زاوية زيتي مع ديكور خشبي وستائر',
    category: 'Sofas 350/m',
    categoryAr: 'كنب ٣٥٠/م',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_7.45.32_PM.jpeg_5_8ff8cef8.jpeg',
  },
  {
    id: 'gal-poster-mustard-reupholstery',
    title: 'Smart Home Curtains · Mustard Yellow Sofa Re-Upholstery',
    titleAr: 'بيت الذكية للستائر · تنجيد وتجديد الكنب باللون الخردلي الفاخر',
    category: 'Showroom & Posters',
    categoryAr: 'معرض وتصاميم بيت الذكية',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_7.45.32_PM.jpeg3_614a9e32.jpeg',
  },
  {
    id: 'gal-poster-sky-blue-salon',
    title: 'Smart Home Curtains · Royal Sky-Blue Carved Wood Salon',
    titleAr: 'بيت الذكية للستائر · صالون كنب أزرق كلاسيك وستائر فاخرة',
    category: 'Showroom & Posters',
    categoryAr: 'معرض وتصاميم بيت الذكية',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_7.45.33_PM.jpeg_6_4427150d.jpeg',
  },
  {
    id: 'gal-poster-double-height-villa',
    title: 'Smart Home Curtains · Double-Height Villa Wave Curtains',
    titleAr: 'بيت الذكية للستائر · ستائر ويفي للصالات الدبل هايت والفلل',
    category: 'Showroom & Posters',
    categoryAr: 'معرض وتصاميم بيت الذكية',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_7.45.33_PM.jpeg_7_f7eb4002.jpeg',
  },
  {
    id: 'gal-poster-full-services',
    title: 'Smart Home for Curtains · Complete Curtains & Majlis Guide',
    titleAr: 'بيت الذكية للستائر · تفصيل الستائر والكنب المغربي والرول',
    category: 'Showroom & Posters',
    categoryAr: 'معرض وتصاميم بيت الذكية',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_7.45.33_PM.jpeg_8_ebfd7c2a.jpeg',
  },
  {
    id: 'gal-poster-smart-remote',
    title: 'Smart Home Curtains · Motorized Curtains & Remote Control',
    titleAr: 'بيت الذكية للستائر · ستائر ذكية بمحرك وتحكم عن بُعد',
    category: 'Showroom & Posters',
    categoryAr: 'معرض وتصاميم بيت الذكية',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_7.45.27_PM.jpeg_1_95dc1eca.jpeg',
  },
  {
    id: 'gal-poster-moroccan-gold',
    title: 'Smart Home Curtains · Gold Carved Moroccan Batarma Majlis',
    titleAr: 'بيت الذكية للستائر · مجلس مغربي وبطرمة خشب مذهب مع ستائر',
    category: 'Showroom & Posters',
    categoryAr: 'معرض وتصاميم بيت الذكية',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_7.45.35_PM.jpeg_14_95976256.jpeg',
  },
  {
    id: 'gal-poster-teal-cream-drapes',
    title: 'Smart Home Curtains · Teal & Cream Cross-Draped Curtains',
    titleAr: 'بيت الذكية للستائر · ستائر تركواز وكريمي كلاسيكية فاخرة',
    category: 'Showroom & Posters',
    categoryAr: 'معرض وتصاميم بيت الذكية',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_7.45.35_PM.jpeg_15_e7350da5.jpeg',
  },
  {
    id: 'gal-poster-corner-sheer-wave',
    title: 'Smart Home Curtains · Corner Sheer & Taupe Wave Drapes',
    titleAr: 'بيت الذكية للستائر · ستائر ويفي شيفون وترابي لزاوية المجلس',
    category: 'Showroom & Posters',
    categoryAr: 'معرض وتصاميم بيت الذكية',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_7.45.35_PM.jpeg_16_ac3e51dc.jpeg',
  },
  {
    id: 'gal-poster-white-boucle-daybed',
    title: 'Smart Home Curtains · White Bouclé Lounge & Two-Tone Drapes',
    titleAr: 'بيت الذكية للستائر · أريكة بوكليه بيضاء وستائر مخططة',
    category: 'Showroom & Posters',
    categoryAr: 'معرض وتصاميم بيت الذكية',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_7.45.34_PM.jpeg_10_5cc13738.jpeg',
  },
  {
    id: 'gal-poster-white-curved-salon',
    title: 'Smart Home Curtains · White Curved Salon Sofas & Wave',
    titleAr: 'بيت الذكية للستائر · طقم كنب صالون أبيض مع ستائر ويفي',
    category: 'Showroom & Posters',
    categoryAr: 'معرض وتصاميم بيت الذكية',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_7.45.34_PM.jpeg_12_4ebfbbf8.jpeg',
  },
  {
    id: 'gal-poster-white-sectional-slats',
    title: 'Smart Home Curtains · White Modular L-Sofa & Wood Insert',
    titleAr: 'بيت الذكية للستائر · تفصيل كنب أبيض مودرن مع طاولة خشبية',
    category: 'Showroom & Posters',
    categoryAr: 'معرض وتصاميم بيت الذكية',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_7.45.36_PM.jpeg_17_5ddfdb6f.jpeg',
  },
  {
    id: 'gal-poster-beige-sectional-living',
    title: 'Smart Home Curtains · Sand Tufted Sectional & Accent Chair',
    titleAr: 'بيت الذكية للستائر · كنب زاوية بيج كابتونيه مع كرسي مفرد',
    category: 'Showroom & Posters',
    categoryAr: 'معرض وتصاميم بيت الذكية',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_7.45.34_PM.jpeg_13_10d0e6a6.jpeg',
  },
  {
    id: 'gal-poster-beige-sofa-wave',
    title: 'Smart Home Curtains · Warm Beige Sofa & Full-Wall Wave',
    titleAr: 'بيت الذكية للستائر · كنب بيج مودرن مع ستائر ويفي كاملة',
    category: 'Showroom & Posters',
    categoryAr: 'معرض وتصاميم بيت الذكية',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_7.45.34_PM.jpeg_11_fcd5a333.jpeg',
  },
  {
    id: 'gal-poster-roman-tufted-turkish',
    title: 'Smart Home Curtains · Turkish Fabrics, Roman Blinds & Sofas',
    titleAr: 'بيت الذكية للستائر · أقمشة تركية، ستائر رومانية وتنجيد كنب',
    category: 'Showroom & Posters',
    categoryAr: 'معرض وتصاميم بيت الذكية',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_7.45.34_PM.jpeg_9_dd43ba48.jpeg',
  },
  {
    id: 'gal-poster-two-tone-grey-wave',
    title: 'Smart Home Curtains · Two-Tone Sheer & Grey Wave Curtains',
    titleAr: 'بيت الذكية للستائر · ستائر ويفي درجتين أبيض مع وسط رمادي',
    category: 'Showroom & Posters',
    categoryAr: 'معرض وتصاميم بيت الذكية',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_7.45.38_PM.jpeg_24_3e8728fd.jpeg',
  },
  {
    id: 'gal-poster-vertical-blinds-wall',
    title: 'Smart Home Curtains · Full-Wall Grey Vertical Blinds',
    titleAr: 'بيت الذكية للستائر · ستائر عمودية رمادي حديثة للمنازل والمكاتب',
    category: 'Showroom & Posters',
    categoryAr: 'معرض وتصاميم بيت الذكية',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_7.45.39_PM.jpeg_26_2faf4d22.jpeg',
  },
  {
    id: 'gal-poster-scalloped-pelmet',
    title: 'Smart Home Curtains · Scalloped Pelmet Pleated Curtains',
    titleAr: 'بيت الذكية للستائر · ستائر كلاسيكية مع بيت ستارة مقوس',
    category: 'Showroom & Posters',
    categoryAr: 'معرض وتصاميم بيت الذكية',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_7.45.36_PM.jpeg_21_f3166f69.jpeg',
  },
  {
    id: 'gal-poster-champagne-tieback',
    title: 'Smart Home Curtains · Champagne Tieback Drapes & Sofa',
    titleAr: 'بيت الذكية للستائر · ستائر كلاسيك ذهبية وكنب مجلس أنيق',
    category: 'Showroom & Posters',
    categoryAr: 'معرض وتصاميم بيت الذكية',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_7.45.36_PM.jpeg_18_4d13e1c6.jpeg',
  },
  {
    id: 'gal-poster-champagne-multi-blinds',
    title: 'Smart Home Curtains · Tieback, Roller & Vertical Showcase',
    titleAr: 'بيت الذكية للستائر · ستائر شيفون ورول وعمودية فاخرة',
    category: 'Showroom & Posters',
    categoryAr: 'معرض وتصاميم بيت الذكية',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_7.45.39_PM.jpeg_25_6a1b9f2e.jpeg',
  },
  {
    id: 'gal-poster-sand-majlis-full',
    title: 'Smart Home Curtains · Beige Damask Cushions Floor Majlis',
    titleAr: 'بيت الذكية للستائر · مجلس أرضي بيج مع خداديات منقوشة',
    category: 'Showroom & Posters',
    categoryAr: 'معرض وتصاميم بيت الذكية',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_7.45.37_PM.jpeg_23_ee748213.jpeg',
  },
  {
    id: 'gal-showroom-majlis-stacks',
    title: 'Showroom Display · Charcoal Batarma & Cushion Stacks',
    titleAr: 'صالة العرض · تفصيل مجالس بطرمة فحمي وتخزين مراتب',
    category: 'Majlis 350/m',
    categoryAr: 'مجالس ٣٥٠/م',
    imageUrl: '/assets/aistudio/Screenshot_2024-07-11-10-14-13-01_680d03679600f7af0b4c700c6b270fe7_fd52c2c1.jpg',
  },
  {
    id: 'gal-saudi-emblem-majlis',
    title: 'Sofa 350 SAR / 1 m · Green Saudi Emblem Floor Majlis',
    titleAr: 'مجلس ٣٥٠ ريال / ١ متر · مجلس أخضر بتطريز الشعار مع ستائر',
    category: 'Majlis 350/m',
    categoryAr: 'مجالس ٣٥٠/م',
    imageUrl: '/assets/aistudio/Screenshot_20200717_140414_017a3927.jpg',
  },
  {
    id: 'gal-rose-brocade-majlis',
    title: 'Sofa 350 SAR / 1 m · Olive & Rose Medallion Floor Majlis',
    titleAr: 'مجلس ٣٥٠ ريال / ١ متر · مجلس أرضي زيتوني منقوش مع مساند',
    category: 'Majlis 350/m',
    categoryAr: 'مجالس ٣٥٠/م',
    imageUrl: '/assets/aistudio/Screenshot_2024-07-11-10-13-55-14_680d03679600f7af0b4c700c6b270fe7_7fc7ac31.jpg',
  },
  {
    id: 'gal-poster-bedroom-headboard',
    title: 'Smart Home Curtains · Bedroom Upholstery, Curtains & Majlis',
    titleAr: 'بيت الذكية للستائر · تفصيل الستائر وتنجيد الكنب والمجالس',
    category: 'Showroom & Posters',
    categoryAr: 'معرض وتصاميم بيت الذكية',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_7.45.27_PM_f2043a75.jpeg',
  },
];

export const PERFORMANCE_METRICS = [
  {
    value: 'SAR 160 / m',
    label: 'Wave Curtains (WiFey)',
    labelAr: 'ستائر ويفي للمتر',
    detail: 'Custom cut, S-wave pleats & Turkish cloth',
    detailAr: 'تفصيل ستائر ويفي بأقمشة تركية ١٦٠ ريال للمتر',
  },
  {
    value: 'SAR 350 / m',
    label: 'Sofas & Majlis Crafting',
    labelAr: 'تفصيل الكنب والمجالس',
    detail: 'Custom L-sofas, floor Majlis & re-upholstery',
    detailAr: 'تفصيل وتنجيد الكنب والمجالس ٣٥٠ ريال للمتر',
  },
  {
    value: '0551618206',
    label: 'Direct WhatsApp & Call',
    labelAr: 'واتساب واتصال مباشر',
    detail: 'Free home measurement in Jeddah & Makkah',
    detailAr: 'معاينة وقياس مجاني في جدة ومكة المكرمة',
  },
  {
    value: 'Jeddah · Makkah',
    label: 'Showroom & Workshop',
    labelAr: 'المعرض والورشة',
    detail: 'Al-Faisaliyah, Mahmoud Saeed Market',
    detailAr: 'جدة · حي الفيصلية · سوق محمد سعيد',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'Izahar Hussain and his team measured our entire villa in Al-Shati and installed smart motorized wave curtains in four days. The finish and ceiling track alignment are spotless.',
    quoteAr:
      'قام إظهار حسين وفريقه بأخذ مقاسات الفيلا في حي الشاطئ وتركيب ستائر الويفي الذكية خلال أربعة أيام. التشطيب ومستوى التركيب السقفي ممتاز جداً.',
    name: 'Abdullah Al-Ghamdi',
    nameAr: 'عبدالله الغامدي',
    role: 'Villa Owner',
    roleAr: 'مالك فيلا سكنية',
    organization: 'Al-Shati District, Jeddah',
    organizationAr: 'حي الشاطئ، جدة',
    metric: '12 windows · Wave & smart tracks',
    metricAr: '١٢ نافذة · ستائر ويفي ومسارات ذكية',
  },
  {
    quote:
      'We ordered both a Moroccan L-shaped Majlis and matching blackout curtains from their Al-Faisaliyah showroom. The Turkish fabric quality and foam firmness exceeded expectations.',
    quoteAr:
      'طلبنا تفصيل مجلس مغربي حرف L مع ستائر بلاك أوت متناسقة من معرضهم في الفيصلية. جودة القماش التركي وكثافة الإسفنج فاقت التوقعات.',
    name: 'Faisal Al-Harbi',
    nameAr: 'فيصل الحربي',
    role: 'Residential Client',
    roleAr: 'عميل سكن خاص',
    organization: 'Al-Rawdah, Jeddah',
    organizationAr: 'حي الروضة، جدة',
    metric: 'Full Majlis + 4 blackout spans',
    metricAr: 'مجلس متكامل + ٤ نوافذ بلاك أوت',
  },
];
