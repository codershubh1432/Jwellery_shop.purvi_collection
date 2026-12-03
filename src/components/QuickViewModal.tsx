import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, ShieldCheck, Sparkles, X } from 'lucide-react';
import {
  JewelryProduct,
  buildWhatsAppUrl,
  formatINR,
} from '../data/products';
import { JewelryImage } from './JewelryImage';

interface QuickViewModalProps {
  product: JewelryProduct | null;
  onClose: () => void;
}

export function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-view-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1E1E1E]/60 backdrop-blur-xs"
          />

          {/* Modal / Bottom Sheet Panel */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full sm:max-w-3xl max-h-[92vh] bg-[#FAF7F2] border border-[#E8E0D5] rounded-t-2xl sm:rounded-2xl shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Mobile Drag Handle */}
            <div className="sm:hidden pt-3 pb-1 flex justify-center bg-[#FAF7F2]">
              <div className="w-10 h-1 rounded-full bg-[#D8CFC2]" />
            </div>

            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="absolute top-3 right-3 z-20 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-white/90 border border-[#E8E0D5] text-[#1E1E1E] hover:border-[#C5A059] hover:bg-white transition-colors focus-visible:outline-2 focus-visible:outline-[#C5A059]"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Scrollable Body */}
            <div className="overflow-y-auto grid grid-cols-1 sm:grid-cols-2">
              {/* Left: Larger 4:5 Image */}
              <div className="relative aspect-[4/5] sm:aspect-auto sm:min-h-[440px] bg-[#F5F0E8]">
                <JewelryImage
                  src={product.image}
                  alt={product.name}
                  eager
                  className="w-full h-full object-cover"
                />
                {product.badge && (
                  <span
                    className={`absolute top-3 left-3 px-2.5 py-1 text-[11px] font-semibold tracking-wider uppercase rounded ${
                      product.badge === 'Bestseller'
                        ? 'bg-[#1E1E1E]/90 text-[#FAF7F2]'
                        : 'bg-[#C5A059] text-[#1E1E1E]'
                    }`}
                  >
                    {product.badge}
                  </span>
                )}
              </div>

              {/* Right: Details & Specifications */}
              <div className="p-5 sm:p-7 flex flex-col justify-between gap-5">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#665F57] uppercase tracking-wider font-medium pr-10">
                    <span>{product.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{product.code}</span>
                  </div>

                  <h2
                    id="quick-view-title"
                    className="mt-2 font-serif text-2xl sm:text-[26px] font-semibold text-[#1E1E1E] leading-tight"
                  >
                    {product.name}
                  </h2>

                  <p className="mt-2.5 text-xl font-semibold text-[#1E1E1E] tabular-nums">
                    {formatINR(product.price)}
                    <span className="ml-2 text-xs font-normal text-[#665F57]">
                      Incl. insured pan-India shipping
                    </span>
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[#4A453F]">
                    {product.description}
                  </p>

                  {/* Specifications */}
                  <dl className="mt-5 pt-4 border-t border-[#E8E0D5] space-y-3 text-xs sm:text-sm">
                    <div>
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#665F57]">
                        Metal &amp; Purity
                      </dt>
                      <dd className="mt-0.5 text-[#1E1E1E] font-medium">
                        {product.metalPurity}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#665F57]">
                        Weight &amp; Dimensions
                      </dt>
                      <dd className="mt-0.5 text-[#1E1E1E] font-medium tabular-nums">
                        {product.dimensions}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#665F57]">
                        Craftsmanship
                      </dt>
                      <dd className="mt-0.5 text-[#1E1E1E]">
                        {product.craftsmanship}
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Sticky / Bottom Action */}
                <div className="pt-4 border-t border-[#E8E0D5] space-y-2.5">
                  <a
                    href={buildWhatsAppUrl(product)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[48px] px-5 inline-flex items-center justify-center gap-2 rounded-xl bg-[#1E1E1E] text-[#FAF7F2] text-sm font-medium hover:bg-[#33302C] active:scale-[0.99] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059]"
                  >
                    <MessageCircle className="w-4 h-4 text-[#C5A059]" />
                    <span>Order / Inquire on WhatsApp</span>
                  </a>
                  <div className="flex items-center justify-center gap-4 text-[11px] text-[#665F57]">
                    <span className="inline-flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" />
                      BIS Hallmarked
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
                      Custom Sizing Available
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
