import { ShoppingBag, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { BUSINESS_INFO, Lang } from '../data/catalog';

interface NavbarProps {
  bagCount: number;
  lang: Lang;
  onOpenBag: () => void;
}

export function Navbar({ bagCount, lang, onOpenBag }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks =
    lang === 'ar'
      ? [
          { label: 'المحاكاة الذكية', href: '#studio' },
          { label: 'الكنب والستائر', href: '#collection' },
          { label: 'معرض الأعمال', href: '#gallery' },
          { label: 'المعرض والموقع', href: '#engineering' },
          { label: 'احجز معاينة', href: '#consult' },
        ]
      : [
          { label: 'Studio', href: '#studio' },
          { label: 'Sofas & Curtains', href: '#collection' },
          { label: 'Gallery', href: '#gallery' },
          { label: 'Showroom', href: '#engineering' },
          { label: 'Book Visit', href: '#consult' },
        ];

  return (
    <header className="sticky top-0 z-40 bg-[#F8F7F4]/95 backdrop-blur-md border-b border-[#E4E2DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#18181B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C6239]"
        >
          {lang === 'ar' ? BUSINESS_INFO.brandAr : BUSINESS_INFO.brandEn}
        </a>

        {/* Zone 2: 5 clean single-line text links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#52525B]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#18181B] hover:underline underline-offset-4 decoration-[#8C6239] transition-colors whitespace-nowrap shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C6239]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBag}
            aria-label={`Open order bag with ${bagCount} items`}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#F8F7F4] bg-[#18181B] rounded-lg hover:bg-[#27272A] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6239]"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span>{lang === 'ar' ? 'السلة' : 'Bag'}</span>
            <span className="font-mono text-xs tabular-nums opacity-85">({bagCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden p-2.5 text-[#18181B] rounded-lg hover:bg-[#EAE7E0] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#E4E2DC] bg-[#F8F7F4] px-4 py-3 flex flex-col gap-1"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 text-sm font-medium text-[#18181B] rounded-md hover:bg-[#EAE7E0] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
