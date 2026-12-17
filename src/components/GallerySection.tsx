import { Expand, X } from 'lucide-react';
import { useState } from 'react';
import { GALLERY_PHOTOS, GalleryPhoto, Lang } from '../data/catalog';

interface GallerySectionProps {
  lang: Lang;
}

type GalleryCategory =
  | 'All'
  | 'Showroom & Posters'
  | 'Sofas 350/m'
  | 'Majlis 350/m'
  | 'Wave Curtains'
  | 'Al-Madan Blinds';

export function GallerySection({ lang }: GallerySectionProps) {
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');

  const categories: { id: GalleryCategory; en: string; ar: string }[] = [
    { id: 'All', en: 'All Photos', ar: 'جميع الصور' },
    { id: 'Showroom & Posters', en: 'Smart Home Posters', ar: 'تصاميم بيت الذكية' },
    { id: 'Sofas 350/m', en: 'Sofas 350/m', ar: 'كنب ٣٥٠/م' },
    { id: 'Majlis 350/m', en: 'Majlis 350/m', ar: 'مجالس ٣٥٠/م' },
    { id: 'Wave Curtains', en: 'Wave Curtains 160/m', ar: 'ستائر ويفي ١٦٠/م' },
    { id: 'Al-Madan Blinds', en: 'Al-Madan Blinds', ar: 'ستائر معدن وخشب' },
  ];

  const visiblePhotos =
    activeCategory === 'All'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((photo) => photo.category === activeCategory);

  return (
    <section id="gallery" className="py-16 lg:py-24 border-b border-[#E4E2DC] bg-[#F8F7F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#8C6239] mb-2">
              {lang === 'ar' ? '٠٣. معرض أعمالنا في جدة' : '03. Real Installations & Showcase'}
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-medium text-[#18181B] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              {lang === 'ar'
                ? 'نماذج حقيقية من تفصيل الستائر والمجالس.'
                : 'Completed curtains, blinds & Majlis upholstery.'}
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div
              role="tablist"
              aria-label="Filter gallery by category"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EFECE6] rounded-lg border border-[#E4E2DC]"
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
            <p className="text-xs font-mono text-[#52525B] tabular-nums whitespace-nowrap">
              {visiblePhotos.length} {lang === 'ar' ? 'صورة' : 'photos'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visiblePhotos.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setSelectedPhoto(photo)}
              className="group relative text-left bg-white border border-[#E4E2DC] rounded-xl overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-[#8C6239] transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="aspect-[4/3] w-full bg-[#EAE7E0] overflow-hidden relative">
                <img
                  src={photo.imageUrl}
                  alt={lang === 'ar' ? photo.titleAr : photo.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute top-3 right-3 p-2 rounded-lg bg-black/55 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <Expand className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
              <div className="p-4">
                <div className="text-[11px] font-medium text-[#8C6239] mb-1">
                  {lang === 'ar' ? photo.categoryAr : photo.category}
                </div>
                <div className="text-sm font-semibold text-[#18181B] leading-snug">
                  {lang === 'ar' ? photo.titleAr : photo.title}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'ar' ? selectedPhoto.titleAr : selectedPhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#F8F7F4] rounded-xl overflow-hidden border border-[#E4E2DC] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedPhoto(null)}
              aria-label="Close photo preview"
              className="absolute top-3 right-3 z-10 p-2 rounded-lg bg-white/90 text-[#18181B] hover:bg-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <img
              src={selectedPhoto.imageUrl}
              alt={lang === 'ar' ? selectedPhoto.titleAr : selectedPhoto.title}
              referrerPolicy="no-referrer"
              className="w-full max-h-[78vh] object-contain bg-[#18181B]"
            />
            <div className="p-4 bg-white flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-semibold text-[#18181B]">
                {lang === 'ar' ? selectedPhoto.titleAr : selectedPhoto.title}
              </span>
              <span className="text-xs text-[#8C6239] font-medium">
                {lang === 'ar' ? selectedPhoto.categoryAr : selectedPhoto.category}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
