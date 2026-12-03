import { useEffect, useState } from 'react';
import { Menu, MessageCircle, X, Instagram, MapPin } from 'lucide-react';
import {
  CATEGORIES,
  JewelryCategory,
  STORE_CONFIG,
  buildWhatsAppUrl,
} from '../data/products';

interface HeaderProps {
  onSelectCategory: (category: JewelryCategory) => void;
}

export function Header({ onSelectCategory }: HeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [drawerOpen]);

  const handleMobileCategoryClick = (category: JewelryCategory) => {
    onSelectCategory(category);
    setDrawerOpen(false);
    const el = document.getElementById('collection');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 h-14 sm:h-16 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#E8E0D5]">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Brand wordmark + mobile menu trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              className="md:hidden -ml-2 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-[#1E1E1E] hover:bg-[#E8E0D5]/50 focus-visible:outline-2 focus-visible:outline-[#C5A059] transition-colors"
            >
              <Menu className="w-5 h-5" strokeWidth={1.75} />
            </button>
            <a
              href="#top"
              className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#1E1E1E] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C5A059] rounded"
            >
              {STORE_CONFIG.brandName}
            </a>
          </div>

          {/* Zone 2: Concise single-line desktop navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4A453F]"
          >
            <a
              href="#collection"
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#C5A059] hover:text-[#1E1E1E] transition-colors"
            >
              Collection
            </a>
            <a
              href="#craftsmanship"
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#C5A059] hover:text-[#1E1E1E] transition-colors"
            >
              Assurance
            </a>
            <a
              href="#heritage"
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#C5A059] hover:text-[#1E1E1E] transition-colors"
            >
              Heritage
            </a>
            <a
              href="#contact"
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#C5A059] hover:text-[#1E1E1E] transition-colors"
            >
              Contact
            </a>
          </nav>

          {/* Zone 3: Single primary WhatsApp inquiry CTA */}
          <div className="shrink-0">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-3.5 sm:px-5 inline-flex items-center justify-center gap-2 rounded-lg bg-[#1E1E1E] text-[#FAF7F2] text-xs sm:text-sm font-medium hover:bg-[#33302C] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059]"
            >
              <MessageCircle className="w-4 h-4 text-[#C5A059]" strokeWidth={1.85} />
              <span className="sm:hidden">WhatsApp</span>
              <span className="hidden sm:inline">WhatsApp Inquiry</span>
            </a>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div
            className="fixed inset-0 bg-[#1E1E1E]/50 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="fixed inset-y-0 left-0 w-[82%] max-w-xs bg-[#FAF7F2] border-r border-[#E8E0D5] flex flex-col justify-between shadow-xl">
            <div className="p-5 overflow-y-auto">
              <div className="flex items-center justify-between pb-4 border-b border-[#E8E0D5]">
                <span className="font-serif text-xl font-semibold text-[#1E1E1E]">
                  {STORE_CONFIG.brandName}
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center rounded-lg text-[#1E1E1E] hover:bg-[#E8E0D5]/60"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-5">
                <p className="text-xs font-semibold tracking-wider uppercase text-[#665F57] mb-2.5">
                  Browse Categories
                </p>
                <ul className="space-y-1">
                  {CATEGORIES.map((category) => (
                    <li key={category}>
                      <button
                        type="button"
                        onClick={() => handleMobileCategoryClick(category)}
                        className="w-full min-h-[44px] px-3 flex items-center justify-between rounded-lg text-left text-sm font-medium text-[#1E1E1E] hover:bg-[#E8E0D5]/50 transition-colors"
                      >
                        <span>{category}</span>
                        <span className="text-[#C5A059]" aria-hidden="true">
                          &rarr;
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-5 border-t border-[#E8E0D5]">
                <p className="text-xs font-semibold tracking-wider uppercase text-[#665F57] mb-2.5">
                  Boutique
                </p>
                <ul className="space-y-1">
                  <li>
                    <a
                      href="#craftsmanship"
                      onClick={() => setDrawerOpen(false)}
                      className="min-h-[44px] px-3 flex items-center rounded-lg text-sm text-[#4A453F] hover:bg-[#E8E0D5]/50"
                    >
                      Our Assurance
                    </a>
                  </li>
                  <li>
                    <a
                      href="#heritage"
                      onClick={() => setDrawerOpen(false)}
                      className="min-h-[44px] px-3 flex items-center rounded-lg text-sm text-[#4A453F] hover:bg-[#E8E0D5]/50"
                    >
                      Craftsmanship & Story
                    </a>
                  </li>
                  <li>
                    <a
                      href="#contact"
                      onClick={() => setDrawerOpen(false)}
                      className="min-h-[44px] px-3 flex items-center rounded-lg text-sm text-[#4A453F] hover:bg-[#E8E0D5]/50"
                    >
                      Boutique Contact
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="p-5 border-t border-[#E8E0D5] bg-[#F5F0E8] space-y-3">
              <div className="flex items-start gap-2.5 text-xs text-[#665F57]">
                <MapPin className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                <span>{STORE_CONFIG.city}</span>
              </div>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[44px] px-4 inline-flex items-center justify-center gap-2 rounded-lg bg-[#1E1E1E] text-[#FAF7F2] text-sm font-medium hover:bg-[#33302C] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#C5A059]" />
                <span>Chat on WhatsApp</span>
              </a>
              <a
                href={STORE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[44px] px-4 inline-flex items-center justify-center gap-2 rounded-lg border border-[#E8E0D5] bg-white text-[#1E1E1E] text-sm font-medium hover:border-[#C5A059] transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#C5A059]" />
                <span>{STORE_CONFIG.instagramHandle}</span>
              </a>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
