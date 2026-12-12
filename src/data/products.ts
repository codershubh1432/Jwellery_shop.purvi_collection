/**
 * ============================================================================
 * PURVI COLLECTION — CENTRAL STORE & PRODUCT CONFIGURATION
 * ============================================================================
 * Edit this single file to update:
 *   1. Your WhatsApp concierge phone number (WHATSAPP_NUMBER)
 *   2. Store details, announcement copy, and hero banner image
 *   3. Product titles, prices (INR), categories, descriptions, and image paths
 *
 * IMAGE PATH GUIDE (GitHub Pages & Local):
 *   All images live inside `/public/images/`.
 *   To replace a photo, simply overwrite the matching file in `/public/images/`
 *   or update the `image` path below (e.g. './images/necklace-1.jpg').
 * ============================================================================
 */

/**
 * Single WhatsApp configuration variable.
 * Format: Country code + 10-digit mobile number with NO '+' or spaces.
 * Example for India (+91 98765 43210): '919876543210'
 */
export const WHATSAPP_NUMBER = '919876543210';

export const STORE_CONFIG = {
  brandName: 'Purvi Collection',
  heroTitle: 'Purvi Collection',
  heroSubtitle: 'Timeless Craftsmanship for Every Occasion',
  heroImage: './images/hero-showcase.jpg',
  announcementText:
    'Handcrafted Elegance • Pan-India Insured Shipping • Direct WhatsApp Orders',
  instagramHandle: '@purvicollection.in',
  instagramUrl: 'https://instagram.com',
  addressLine: 'Johari Bazaar Heritage Lane, Jaipur, Rajasthan 302003',
  city: 'Jaipur, Rajasthan',
  atelierHours: 'Mon – Sat, 10:30 AM – 7:30 PM IST',
  bio: 'Purvi Collection curates heirloom Indian fine jewelry crafted by master karigars in Jaipur. Each piece balances heritage kundan, polki, and temple artistry with effortless modern wearability.',
};

export type JewelryCategory =
  | 'All'
  | 'Necklaces'
  | 'Earrings'
  | 'Bangles & Bracelets'
  | 'Rings'
  | 'Bridal Sets';

export const CATEGORIES: JewelryCategory[] = [
  'All',
  'Necklaces',
  'Earrings',
  'Bangles & Bracelets',
  'Rings',
  'Bridal Sets',
];

export interface JewelryProduct {
  id: string;
  code: string;
  name: string;
  category: Exclude<JewelryCategory, 'All'>;
  price: number;
  badge?: 'New' | 'Bestseller';
  image: string;
  shortDescription: string;
  description: string;
  metalPurity: string;
  dimensions: string;
  craftsmanship: string;
}

/**
 * Formats an integer price in Indian Rupees (e.g., 48500 -> "₹48,500").
 */
export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Builds a pre-filled WhatsApp click-to-chat URL for either a specific product
 * or a general concierge inquiry.
 */
export function buildWhatsAppUrl(product?: JewelryProduct): string {
  if (!product) {
    const generalMsg =
      'Hello Purvi Collection, I would like to explore your handcrafted jewelry collection and custom order options.';
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(generalMsg)}`;
  }

  const formattedPrice = formatINR(product.price);
  const message = [
    `Hello Purvi Collection,`,
    `I would like to inquire about / order the following piece:`,
    ``,
    `• Product: ${product.name}`,
    `• Code: ${product.code}`,
    `• Category: ${product.category}`,
    `• Price: ${formattedPrice}`,
    ``,
    `Please share availability and dispatch details.`,
  ].join('\n');

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/**
 * ============================================================================
 * PRODUCT CATALOG ARRAY
 * Add, reorder, or edit pieces below. Keep image aspect ratios close to 4:5.
 * ============================================================================
 */
export const PRODUCTS: JewelryProduct[] = [
  {
    id: 'pc-nk-01',
    code: 'PC-NK-101',
    name: 'Aaradhya Polki Kundan Choker',
    category: 'Necklaces',
    price: 64500,
    badge: 'Bestseller',
    image: './images/1.jpeg',
    shortDescription: 'Hand-set uncut polki choker finished with Basra-style pearl drops.',
    description:
      'Sculpted in hallmarked 22K gold over a structured collar silhouette, the Aaradhya Choker frames luminous uncut polki stones and delicate ruby-emerald accents with hand-strung freshwater pearl drops and an adjustable silk dori.',
    metalPurity: '22K BIS Hallmarked Gold, Uncut Polki & Freshwater Pearls',
    dimensions: 'Weight: 42.6 g · Adjustable Collar Length: 14"–18"',
    craftsmanship: 'Handcrafted Bikaneri Jadau setting with reverse floral meenakari',
  },
  {
    id: 'pc-er-01',
    code: 'PC-ER-204',
    name: 'Noorani Filigree Pearl Jhumkas',
    category: 'Necklaces',
    price: 28900,
    badge: 'New',
    image: './images/2.jpeg',
    shortDescription: '22K gold bell jhumkas with fine filigree domes and pearl tassels.',
    description:
      'Lightweight yet richly detailed, these temple-inspired bell jhumkas feature hand-granulated gold filigree domes suspended from floral ruby tops and finished with a cascading cluster of seed pearls.',
    metalPurity: '22K BIS Hallmarked Gold, Natural Rubies & Seed Pearls',
    dimensions: 'Weight: 18.4 g (Pair) · Drop Height: 5.2 cm',
    craftsmanship: 'Traditional hollow-filigree goldsmithing for all-day comfort',
  },
  {
    id: 'pc-bg-01',
    code: 'PC-BG-308',
    name: 'Meher Meenakari Kundan Kadas',
    category: 'Necklaces',
    price: 54000,
    badge: 'Bestseller',
    image: './images/3.jpeg',
    shortDescription: 'Pair of hinged bridal kadas with floral enamel and polki clusters.',
    description:
      'Designed as an heirloom pair, the Meher Kadas pair deep forest-green and crimson Jaipur meenakari with faceted kundan blossoms. Fitted with concealed screw clasps for effortless wrist sizing.',
    metalPurity: '22K Gold, Jaipur Meenakari Enamel & Kundan Stones',
    dimensions: 'Weight: 38.0 g (Pair) · Sizes Available: 2.4, 2.6, 2.8',
    craftsmanship: 'Hand-painted kiln-fired meenakari with screw-lock hinge',
  },
  {
    id: 'pc-rg-01',
    code: 'PC-RG-412',
    name: 'Ira Solitaire Polki Statement Ring',
    category: 'Earrings',
    price: 24500,
    badge: 'New',
    image: './images/4.jpeg',
    shortDescription: 'Center-cut rose polki diamond bezel-set in beaded 22K gold.',
    description:
      'An architectural heirloom ring featuring a luminous rose-cut polki centerpiece surrounded by micro-pavé diamond accents, intricate rawa granulation, and carved botanical shoulders.',
    metalPurity: '22K Yellow Gold, Rose-Cut Polki & Accent Diamonds (0.35 ct)',
    dimensions: 'Weight: 9.2 g · Face Diameter: 1.8 cm · Custom Sizing',
    craftsmanship: 'Hand-beaded rawa border with comfort-fit inner shank',
  },
  {
    id: 'pc-br-01',
    code: 'PC-BR-501',
    name: 'Rajkumari Layered Bridal Rani Haar Set',
    category: 'Bridal Sets',
    price: 148000,
    badge: 'Bestseller',
    image: './images/5.jpeg',
    shortDescription: 'Two-piece bridal ensemble with pearl-strand rani haar & choker.',
    description:
      'Our signature bridal heirloom uniting a five-strand freshwater pearl and jadau kundan rani haar with a contoured collar choker. Designed to cascade gracefully over silk lehengas and Kanjeevaram sarees.',
    metalPurity: '22K BIS Hallmarked Gold, Jadau Kundan & Cultured Pearls',
    dimensions: 'Total Weight: 96.5 g · Long Haar: 26" · Choker: 14.5"',
    craftsmanship: 'Master-artisan Jaipur bridal suite (85+ hours of hand setting)',
  },
  {
    id: 'pc-nk-02',
    code: 'PC-NK-115',
    name: 'Suhani Meenakari Haseeli Necklace',
    category: 'Necklaces',
    price: 58900,
    image: './images/6.jpeg',
    shortDescription: 'Curved kundan bib necklace with crimson enamel drops and pearls.',
    description:
      'Featuring articulated floral rosettes accented in deep crimson and forest-green meenakari, the Suhani Haseeli sits flush along the collarbone and shimmers softly with every movement.',
    metalPurity: '22K Gold, Uncut Kundan, Enamel & Freshwater Pearls',
    dimensions: 'Weight: 41.2 g · Adjustable Silk Dori',
    craftsmanship: 'Articulated multi-link collar with hand-knotted pearl edging',
  },
  {
    id: 'pc-er-02',
    code: 'PC-ER-219',
    name: 'Kaveri Ruby Pearl Jhumka Drops',
    category: 'Earrings',
    price: 31500,
    image: './images/7.jpeg',
    shortDescription: 'Teardrop polki tops paired with ruby-beaded gold jhumkis.',
    description:
      'Inspired by royal court earrings, the Kaveri drops pair an elongated polki floral stud with compact 22K gold bells fringed in Burmese-toned ruby drops and seed pearls.',
    metalPurity: '22K BIS Hallmarked Gold, Polki, Ruby Beads & Pearls',
    dimensions: 'Weight: 19.8 g (Pair) · Drop Height: 4.8 cm',
    craftsmanship: 'Secure push-back post with upper-ear support clip',
  },
  {
    id: 'pc-br-02',
    code: 'PC-BR-509',
    name: 'Zoya Heritage Dulhan Suite',
    category: 'Bridal Sets',
    price: 112000,
    badge: 'New',
    image: './images/8.jpeg',
    shortDescription: 'Coordinated kundan collar necklace & matching ruby jhumka set.',
    description:
      'A curated festive and wedding suite pairing our signature meenakari-kundan collar necklace with perfectly matched pearl-and-ruby jhumka earrings—crafted to transition effortlessly from sangeet to reception.',
    metalPurity: '22K BIS Hallmarked Gold, Polki Kundan & Semi-Precious Rubies',
    dimensions: 'Combined Weight: 68.4 g · Necklace + Pair of Earrings',
    craftsmanship: 'Matched stone grading & coordinated Jaipur enamel palette',
  },
  // new cards 
  {
    id: 'pc-nk-01',
    code: 'PC-NK-101',
    name: 'Aaradhya Polki Kundan Choker',
    category: 'Necklaces',
    price: 64500,
    badge: 'Bestseller',
    image: './images/9.jpeg',
    shortDescription: 'Hand-set uncut polki choker finished with Basra-style pearl drops.',
    description:
      'Sculpted in hallmarked 22K gold over a structured collar silhouette, the Aaradhya Choker frames luminous uncut polki stones and delicate ruby-emerald accents with hand-strung freshwater pearl drops and an adjustable silk dori.',
    metalPurity: '22K BIS Hallmarked Gold, Uncut Polki & Freshwater Pearls',
    dimensions: 'Weight: 42.6 g · Adjustable Collar Length: 14"–18"',
    craftsmanship: 'Handcrafted Bikaneri Jadau setting with reverse floral meenakari',
  },
  {
    id: 'pc-er-01',
    code: 'PC-ER-204',
    name: 'Noorani Filigree Pearl Jhumkas',
    category: 'Necklaces',
    price: 28900,
    badge: 'New',
    image: './images/10.png',
    shortDescription: '22K gold bell jhumkas with fine filigree domes and pearl tassels.',
    description:
      'Lightweight yet richly detailed, these temple-inspired bell jhumkas feature hand-granulated gold filigree domes suspended from floral ruby tops and finished with a cascading cluster of seed pearls.',
    metalPurity: '22K BIS Hallmarked Gold, Natural Rubies & Seed Pearls',
    dimensions: 'Weight: 18.4 g (Pair) · Drop Height: 5.2 cm',
    craftsmanship: 'Traditional hollow-filigree goldsmithing for all-day comfort',
  },
  {
    id: 'pc-bg-01',
    code: 'PC-BG-308',
    name: 'Meher Meenakari Kundan Kadas',
    category: 'Necklaces',
    price: 54000,
    badge: 'Bestseller',
    image: './images/11.png',
    shortDescription: 'Pair of hinged bridal kadas with floral enamel and polki clusters.',
    description:
      'Designed as an heirloom pair, the Meher Kadas pair deep forest-green and crimson Jaipur meenakari with faceted kundan blossoms. Fitted with concealed screw clasps for effortless wrist sizing.',
    metalPurity: '22K Gold, Jaipur Meenakari Enamel & Kundan Stones',
    dimensions: 'Weight: 38.0 g (Pair) · Sizes Available: 2.4, 2.6, 2.8',
    craftsmanship: 'Hand-painted kiln-fired meenakari with screw-lock hinge',
  },
  {
    id: 'pc-rg-01',
    code: 'PC-RG-412',
    name: 'Ira Solitaire Polki Statement Ring',
    category: 'Earrings',
    price: 24500,
    badge: 'New',
    image: './images/12.png',
    shortDescription: 'Center-cut rose polki diamond bezel-set in beaded 22K gold.',
    description:
      'An architectural heirloom ring featuring a luminous rose-cut polki centerpiece surrounded by micro-pavé diamond accents, intricate rawa granulation, and carved botanical shoulders.',
    metalPurity: '22K Yellow Gold, Rose-Cut Polki & Accent Diamonds (0.35 ct)',
    dimensions: 'Weight: 9.2 g · Face Diameter: 1.8 cm · Custom Sizing',
    craftsmanship: 'Hand-beaded rawa border with comfort-fit inner shank',
  },
  {
    id: 'pc-br-01',
    code: 'PC-BR-501',
    name: 'Rajkumari Layered Bridal Rani Haar Set',
    category: 'Bridal Sets',
    price: 148000,
    badge: 'Bestseller',
    image: './images/13.png',
    shortDescription: 'Two-piece bridal ensemble with pearl-strand rani haar & choker.',
    description:
      'Our signature bridal heirloom uniting a five-strand freshwater pearl and jadau kundan rani haar with a contoured collar choker. Designed to cascade gracefully over silk lehengas and Kanjeevaram sarees.',
    metalPurity: '22K BIS Hallmarked Gold, Jadau Kundan & Cultured Pearls',
    dimensions: 'Total Weight: 96.5 g · Long Haar: 26" · Choker: 14.5"',
    craftsmanship: 'Master-artisan Jaipur bridal suite (85+ hours of hand setting)',
  },
  {
    id: 'pc-nk-02',
    code: 'PC-NK-115',
    name: 'Suhani Meenakari Haseeli Necklace',
    category: 'Necklaces',
    price: 58900,
    image: './images/14.png',
    shortDescription: 'Curved kundan bib necklace with crimson enamel drops and pearls.',
    description:
      'Featuring articulated floral rosettes accented in deep crimson and forest-green meenakari, the Suhani Haseeli sits flush along the collarbone and shimmers softly with every movement.',
    metalPurity: '22K Gold, Uncut Kundan, Enamel & Freshwater Pearls',
    dimensions: 'Weight: 41.2 g · Adjustable Silk Dori',
    craftsmanship: 'Articulated multi-link collar with hand-knotted pearl edging',
  },
  {
    id: 'pc-er-02',
    code: 'PC-ER-219',
    name: 'Kaveri Ruby Pearl Jhumka Drops',
    category: 'Earrings',
    price: 31500,
    image: './images/15.png',
    shortDescription: 'Teardrop polki tops paired with ruby-beaded gold jhumkis.',
    description:
      'Inspired by royal court earrings, the Kaveri drops pair an elongated polki floral stud with compact 22K gold bells fringed in Burmese-toned ruby drops and seed pearls.',
    metalPurity: '22K BIS Hallmarked Gold, Polki, Ruby Beads & Pearls',
    dimensions: 'Weight: 19.8 g (Pair) · Drop Height: 4.8 cm',
    craftsmanship: 'Secure push-back post with upper-ear support clip',
  },
  {
    id: 'pc-br-02',
    code: 'PC-BR-509',
    name: 'Zoya Heritage Dulhan Suite',
    category: 'Bridal Sets',
    price: 112000,
    badge: 'New',
    image: './images/16.png',
    shortDescription: 'Coordinated kundan collar necklace & matching ruby jhumka set.',
    description:
      'A curated festive and wedding suite pairing our signature meenakari-kundan collar necklace with perfectly matched pearl-and-ruby jhumka earrings—crafted to transition effortlessly from sangeet to reception.',
    metalPurity: '22K BIS Hallmarked Gold, Polki Kundan & Semi-Precious Rubies',
    dimensions: 'Combined Weight: 68.4 g · Necklace + Pair of Earrings',
    craftsmanship: 'Matched stone grading & coordinated Jaipur enamel palette',
  },
  {
    id: 'pc-nk-01',
    code: 'PC-NK-101',
    name: 'Aaradhya Polki Kundan Choker',
    category: 'Necklaces',
    price: 64500,
    badge: 'Bestseller',
    image: './images/17.png',
    shortDescription: 'Hand-set uncut polki choker finished with Basra-style pearl drops.',
    description:
      'Sculpted in hallmarked 22K gold over a structured collar silhouette, the Aaradhya Choker frames luminous uncut polki stones and delicate ruby-emerald accents with hand-strung freshwater pearl drops and an adjustable silk dori.',
    metalPurity: '22K BIS Hallmarked Gold, Uncut Polki & Freshwater Pearls',
    dimensions: 'Weight: 42.6 g · Adjustable Collar Length: 14"–18"',
    craftsmanship: 'Handcrafted Bikaneri Jadau setting with reverse floral meenakari',
  },
  {
    id: 'pc-er-01',
    code: 'PC-ER-204',
    name: 'Noorani Filigree Pearl Jhumkas',
    category: 'Necklaces',
    price: 28900,
    badge: 'New',
    image: './images/18.png',
    shortDescription: '22K gold bell jhumkas with fine filigree domes and pearl tassels.',
    description:
      'Lightweight yet richly detailed, these temple-inspired bell jhumkas feature hand-granulated gold filigree domes suspended from floral ruby tops and finished with a cascading cluster of seed pearls.',
    metalPurity: '22K BIS Hallmarked Gold, Natural Rubies & Seed Pearls',
    dimensions: 'Weight: 18.4 g (Pair) · Drop Height: 5.2 cm',
    craftsmanship: 'Traditional hollow-filigree goldsmithing for all-day comfort',
  },
  {
    id: 'pc-bg-01',
    code: 'PC-BG-308',
    name: 'Meher Meenakari Kundan Kadas',
    category: 'Necklaces',
    price: 54000,
    badge: 'Bestseller',
    image: './images/19.jpeg',
    shortDescription: 'Pair of hinged bridal kadas with floral enamel and polki clusters.',
    description:
      'Designed as an heirloom pair, the Meher Kadas pair deep forest-green and crimson Jaipur meenakari with faceted kundan blossoms. Fitted with concealed screw clasps for effortless wrist sizing.',
    metalPurity: '22K Gold, Jaipur Meenakari Enamel & Kundan Stones',
    dimensions: 'Weight: 38.0 g (Pair) · Sizes Available: 2.4, 2.6, 2.8',
    craftsmanship: 'Hand-painted kiln-fired meenakari with screw-lock hinge',
  },
  {
    id: 'pc-rg-01',
    code: 'PC-RG-412',
    name: 'Ira Solitaire Polki Statement Ring',
    category: 'Earrings',
    price: 24500,
    badge: 'New',
    image: './images/20.jpeg',
    shortDescription: 'Center-cut rose polki diamond bezel-set in beaded 22K gold.',
    description:
      'An architectural heirloom ring featuring a luminous rose-cut polki centerpiece surrounded by micro-pavé diamond accents, intricate rawa granulation, and carved botanical shoulders.',
    metalPurity: '22K Yellow Gold, Rose-Cut Polki & Accent Diamonds (0.35 ct)',
    dimensions: 'Weight: 9.2 g · Face Diameter: 1.8 cm · Custom Sizing',
    craftsmanship: 'Hand-beaded rawa border with comfort-fit inner shank',
  },
  {
    id: 'pc-br-01',
    code: 'PC-BR-501',
    name: 'Rajkumari Layered Bridal Rani Haar Set',
    category: 'Bridal Sets',
    price: 148000,
    badge: 'Bestseller',
    image: './images/21.png',
    shortDescription: 'Two-piece bridal ensemble with pearl-strand rani haar & choker.',
    description:
      'Our signature bridal heirloom uniting a five-strand freshwater pearl and jadau kundan rani haar with a contoured collar choker. Designed to cascade gracefully over silk lehengas and Kanjeevaram sarees.',
    metalPurity: '22K BIS Hallmarked Gold, Jadau Kundan & Cultured Pearls',
    dimensions: 'Total Weight: 96.5 g · Long Haar: 26" · Choker: 14.5"',
    craftsmanship: 'Master-artisan Jaipur bridal suite (85+ hours of hand setting)',
  },
  {
    id: 'pc-nk-02',
    code: 'PC-NK-115',
    name: 'Suhani Meenakari Haseeli Necklace',
    category: 'Necklaces',
    price: 58900,
    image: './images/22.png',
    shortDescription: 'Curved kundan bib necklace with crimson enamel drops and pearls.',
    description:
      'Featuring articulated floral rosettes accented in deep crimson and forest-green meenakari, the Suhani Haseeli sits flush along the collarbone and shimmers softly with every movement.',
    metalPurity: '22K Gold, Uncut Kundan, Enamel & Freshwater Pearls',
    dimensions: 'Weight: 41.2 g · Adjustable Silk Dori',
    craftsmanship: 'Articulated multi-link collar with hand-knotted pearl edging',
  },
  {
    id: 'pc-er-02',
    code: 'PC-ER-219',
    name: 'Kaveri Ruby Pearl Jhumka Drops',
    category: 'Earrings',
    price: 31500,
    image: './images/24.jpeg',
    shortDescription: 'Teardrop polki tops paired with ruby-beaded gold jhumkis.',
    description:
      'Inspired by royal court earrings, the Kaveri drops pair an elongated polki floral stud with compact 22K gold bells fringed in Burmese-toned ruby drops and seed pearls.',
    metalPurity: '22K BIS Hallmarked Gold, Polki, Ruby Beads & Pearls',
    dimensions: 'Weight: 19.8 g (Pair) · Drop Height: 4.8 cm',
    craftsmanship: 'Secure push-back post with upper-ear support clip',
  },
];
