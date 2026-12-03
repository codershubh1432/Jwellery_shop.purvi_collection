import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowDown,
  Award,
  Instagram,
  MapPin,
  MessageCircle,
  Palette,
  ShieldCheck,
} from 'lucide-react';
import {
  CATEGORIES,
  JewelryCategory,
  JewelryProduct,
  PRODUCTS,
  STORE_CONFIG,
  buildWhatsAppUrl,
} from './data/products';
import { Header } from './components/Header';
import { JewelryImage } from './components/JewelryImage';
import { ProductCard } from './components/ProductCard';
import { QuickViewModal } from './components/QuickViewModal';

export default function App() {
  const [selectedCategory, setSelectedCategory] =
    useState<JewelryCategory>('All');
  const [activeProduct, setActiveProduct] = useState<JewelryProduct | null>(
    null,
  );

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'All') return PRODUCTS;
    return PRODUCTS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const handleFooterCategoryClick = (category: JewelryCategory) => {
    setSelectedCategory(category);
    const section = document.getElementById('collection');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#1E1E1E]">
      {/* 1. Slim Announcement Bar */}
      <div className="bg-[#1E1E1E] text-[#FAF7F2] text-[11px] sm:text-xs py-2 px-4 text-center tracking-wide">
        <p className="max-w-7xl mx-auto truncate">
          {STORE_CONFIG.announcementText}
        </p>
      </div>

      {/* 2. Sticky Luxury Header */}
      <Header onSelectCategory={setSelectedCategory} />

      <main className="flex-1">
        {/* 3. Hero Banner (Compact on mobile so collection is immediately accessible) */}
        <section
          aria-label="Featured showcase"
          className="relative w-full h-[340px] sm:h-[430px] lg:h-[520px] overflow-hidden bg-[#1E1E1E]"
        >
          <JewelryImage
            src={STORE_CONFIG.heroImage}
            alt="Purvi Collection handcrafted 22K gold kundan necklace and ruby jhumka earrings"
            eager
            className="w-full h-full object-cover object-center"
          />

          {/* Measured contrast scrim for legible ivory typography */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#1E1E1E]/88 via-[#1E1E1E]/45 to-[#1E1E1E]/20"
          />

          <div className="absolute inset-0 flex items-end sm:items-center">
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-7 sm:pb-0">
              <div className="max-w-xl">
                <p className="text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#E6C98B] font-medium">
                  Jaipur Heritage Fine Jewelry
                </p>
                <h1 className="mt-2 font-serif text-3xl sm:text-5xl lg:text-6xl font-semibold text-[#FAF7F2] leading-[1.1] tracking-tight text-balance">
                  {STORE_CONFIG.heroTitle}
                </h1>
                <p className="mt-2.5 sm:mt-3 text-sm sm:text-base lg:text-lg text-[#FAF7F2]/90 max-w-md leading-relaxed">
                  {STORE_CONFIG.heroSubtitle}
                </p>

                <div className="mt-5 sm:mt-6 flex items-center gap-3">
                  <a
                    href="#collection"
                    className="min-h-[44px] px-6 py-2.5 inline-flex items-center justify-center gap-2 rounded-lg bg-[#C5A059] text-[#1E1E1E] text-sm font-semibold hover:bg-[#D4B16D] active:scale-[0.98] transition-all whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF7F2]"
                  >
                    <span>Explore Collection</span>
                    <ArrowDown className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Category Filter Bar & Product Catalog Grid */}
        <section
          id="collection"
          aria-labelledby="collection-heading"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16 scroll-mt-16"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-5 border-b border-[#E8E0D5]">
            <div>
              <h2
                id="collection-heading"
                className="font-serif text-2xl sm:text-3xl font-semibold text-[#1E1E1E] tracking-tight"
              >
                Curated Collection
              </h2>
              <p className="mt-1 text-sm text-[#665F57]">
                Select any piece to view purity specifications or inquire directly via WhatsApp.
              </p>
            </div>
            <p className="text-xs sm:text-sm text-[#665F57] tabular-nums shrink-0">
              Showing {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'piece' : 'pieces'}
            </p>
          </div>

          {/* Interactive Category Filter Strip (Horizontal scroll on mobile, wrap on desktop) */}
          <div
            role="tablist"
            aria-label="Filter jewelry by category"
            className="mt-5 -mx-4 px-4 sm:mx-0 sm:px-0 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[44px] px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C5A059] ${
                    isActive
                      ? 'bg-[#1E1E1E] text-[#FAF7F2] shadow-xs'
                      : 'bg-white border border-[#E8E0D5] text-[#4A453F] hover:border-[#C5A059] hover:text-[#1E1E1E]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Responsive Product Grid: 2 cols mobile, 3 cols tablet, 4 cols desktop */}
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5 lg:gap-6"
          >
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={setActiveProduct}
              />
            ))}
          </motion.div>
        </section>

        {/* 5. Trust & Brand Story Strip */}
        <section
          id="craftsmanship"
          aria-labelledby="assurance-heading"
          className="border-t border-b border-[#E8E0D5] bg-[#F5F0E8]/70 scroll-mt-16"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              <div className="flex items-start gap-4 p-5 rounded-xl bg-[#FAF7F2] border border-[#E8E0D5]">
                <div className="w-11 h-11 rounded-lg bg-[#C5A059]/15 border border-[#C5A059]/30 flex items-center justify-center text-[#A6823C] shrink-0">
                  <Award className="w-5 h-5" strokeWidth={1.75} />
                </div>
                <div>
                  <h3
                    id="assurance-heading"
                    className="font-serif text-lg font-semibold text-[#1E1E1E]"
                  >
                    Certified Quality
                  </h3>
                  <p className="mt-1 text-sm text-[#665F57] leading-relaxed">
                    Every gold ornament carries BIS hallmark certification and verified gemological provenance.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 rounded-xl bg-[#FAF7F2] border border-[#E8E0D5]">
                <div className="w-11 h-11 rounded-lg bg-[#C5A059]/15 border border-[#C5A059]/30 flex items-center justify-center text-[#A6823C] shrink-0">
                  <ShieldCheck className="w-5 h-5" strokeWidth={1.75} />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#1E1E1E]">
                    Insured Delivery
                  </h3>
                  <p className="mt-1 text-sm text-[#665F57] leading-relaxed">
                    Tamper-evident boutique packaging with 100% transit-insured pan-India courier dispatch.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 rounded-xl bg-[#FAF7F2] border border-[#E8E0D5]">
                <div className="w-11 h-11 rounded-lg bg-[#C5A059]/15 border border-[#C5A059]/30 flex items-center justify-center text-[#A6823C] shrink-0">
                  <Palette className="w-5 h-5" strokeWidth={1.75} />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#1E1E1E]">
                    Custom Designs Available
                  </h3>
                  <p className="mt-1 text-sm text-[#665F57] leading-relaxed">
                    Tailor bangle sizing, bridal color palettes, or bespoke heirloom commissions directly with our artisans.
                  </p>
                </div>
              </div>
            </div>

            {/* Concise Heritage Callout */}
            <div
              id="heritage"
              className="mt-8 sm:mt-10 pt-8 border-t border-[#E8E0D5] flex flex-col lg:flex-row lg:items-center justify-between gap-6 scroll-mt-20"
            >
              <div className="max-w-2xl">
                <p className="text-xs uppercase tracking-[0.18em] text-[#A6823C] font-semibold">
                  The Purvi Atelier
                </p>
                <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold text-[#1E1E1E] text-balance">
                  Hand-finished heirlooms with transparent WhatsApp concierge
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-[#4A453F] leading-relaxed">
                  {STORE_CONFIG.bio}
                </p>
              </div>
              <div className="shrink-0">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] px-6 inline-flex items-center justify-center gap-2 rounded-lg bg-[#1E1E1E] text-[#FAF7F2] text-sm font-medium hover:bg-[#33302C] active:scale-[0.98] transition-all whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059]"
                >
                  <MessageCircle className="w-4 h-4 text-[#C5A059]" />
                  <span>Book a Private Consultation</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 6. Store Footer */}
      <footer
        id="contact"
        className="bg-[#1E1E1E] text-[#FAF7F2] scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {/* Brand Bio */}
            <div className="sm:col-span-2 lg:col-span-1">
              <span className="font-serif text-2xl font-semibold text-[#FAF7F2]">
                {STORE_CONFIG.brandName}
              </span>
              <p className="mt-3 text-sm text-[#D1C9BE] leading-relaxed">
                {STORE_CONFIG.bio}
              </p>
            </div>

            {/* Quick Category Links */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C5A059]">
                Categories
              </h3>
              <ul className="mt-3 space-y-1.5">
                {CATEGORIES.map((category) => (
                  <li key={category}>
                    <button
                      type="button"
                      onClick={() => handleFooterCategoryClick(category)}
                      className="min-h-[36px] inline-flex items-center text-sm text-[#D1C9BE] hover:text-[#FAF7F2] transition-colors"
                    >
                      {category}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Store Address */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C5A059]">
                Boutique Atelier
              </h3>
              <div className="mt-3 space-y-2.5 text-sm text-[#D1C9BE]">
                <p className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                  <span>{STORE_CONFIG.addressLine}</span>
                </p>
                <p className="text-xs text-[#A8A095] pl-6">
                  {STORE_CONFIG.atelierHours}
                </p>
              </div>
            </div>

            {/* Social & Direct WhatsApp */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C5A059]">
                Direct Concierge
              </h3>
              <div className="mt-3 flex flex-col gap-2.5">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-4 inline-flex items-center justify-center gap-2 rounded-lg bg-[#C5A059] text-[#1E1E1E] text-sm font-semibold hover:bg-[#D4B16D] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Concierge</span>
                </a>
                <a
                  href={STORE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-4 inline-flex items-center justify-center gap-2 rounded-lg border border-[#38332E] text-[#FAF7F2] text-sm font-medium hover:border-[#C5A059] transition-colors whitespace-nowrap"
                >
                  <Instagram className="w-4 h-4 text-[#C5A059]" />
                  <span>{STORE_CONFIG.instagramHandle}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-[#332E2A] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#A8A095]">
            <p>
              &copy; {new Date().getFullYear()} {STORE_CONFIG.brandName}. All
              rights reserved.
            </p>
            <p>{STORE_CONFIG.city}</p>
          </div>
        </div>
      </footer>

      {/* Product Quick-View Modal / Mobile Bottom Sheet */}
      <QuickViewModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
      />
    </div>
  );
}
