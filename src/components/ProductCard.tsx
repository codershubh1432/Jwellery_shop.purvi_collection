import { Eye, MessageCircle } from 'lucide-react';
import {
  JewelryProduct,
  buildWhatsAppUrl,
  formatINR,
} from '../data/products';
import { JewelryImage } from './JewelryImage';

interface ProductCardProps {
  product: JewelryProduct;
  onQuickView: (product: JewelryProduct) => void;
}

export function ProductCard({ product, onQuickView }: ProductCardProps) {
  return (
    <article className="group flex flex-col bg-white border border-[#E8E0D5] rounded-xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-[#C5A059]/60">
      {/* 4:5 Portrait Product Photo */}
      <button
        type="button"
        onClick={() => onQuickView(product)}
        aria-label={`View details for ${product.name}`}
        className="relative aspect-[4/5] w-full overflow-hidden bg-[#F5F0E8] text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#C5A059]"
      >
        <JewelryImage
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        {product.badge && (
          <span
            className={`absolute top-2.5 left-2.5 px-2.5 py-1 text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase rounded ${
              product.badge === 'Bestseller'
                ? 'bg-[#1E1E1E]/90 text-[#FAF7F2]'
                : 'bg-[#C5A059] text-[#1E1E1E]'
            }`}
          >
            {product.badge}
          </span>
        )}
      </button>

      {/* Card Body */}
      <div className="flex-1 flex flex-col justify-between p-3 sm:p-4 gap-3">
        <div>
          {/* Unboxed clean metadata line */}
          <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-[#665F57] truncate">
            <span className="uppercase tracking-wide font-medium truncate">
              {product.category}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums shrink-0">{product.code}</span>
          </div>

          <h3 className="mt-1 font-serif text-sm sm:text-base font-medium text-[#1E1E1E] leading-snug line-clamp-2 min-h-[2.4rem] sm:min-h-[2.75rem]">
            <button
              type="button"
              onClick={() => onQuickView(product)}
              className="text-left hover:text-[#A6823C] transition-colors focus-visible:outline-2 focus-visible:outline-[#C5A059] rounded"
            >
              {product.name}
            </button>
          </h3>

          <p className="mt-1.5 text-[15px] sm:text-base font-semibold text-[#1E1E1E] tabular-nums">
            {formatINR(product.price)}
          </p>
        </div>

        {/* Two clear, touch-friendly (min 44px) actions */}
        <div className="flex flex-col gap-2 pt-1">
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="w-full min-h-[44px] px-3 inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#E8E0D5] bg-[#FAF7F2] text-[#1E1E1E] text-xs font-medium hover:border-[#C5A059] hover:bg-[#F3ECE0] active:scale-[0.98] transition-all whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#C5A059]"
          >
            <Eye className="w-3.5 h-3.5 text-[#665F57] shrink-0" />
            <span>View Details</span>
          </button>

          <a
            href={buildWhatsAppUrl(product)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-[44px] px-2.5 sm:px-3 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#1E1E1E] text-[#FAF7F2] text-[11px] sm:text-xs font-medium hover:bg-[#33302C] active:scale-[0.98] transition-all whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#C5A059]"
          >
            <MessageCircle
              className="w-3.5 h-3.5 text-[#C5A059] shrink-0"
              strokeWidth={1.85}
            />
            <span>Inquire on WhatsApp</span>
          </a>
        </div>
      </div>
    </article>
  );
}
