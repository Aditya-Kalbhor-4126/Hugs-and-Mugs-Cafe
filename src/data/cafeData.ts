/**
 * Hugs & Mugs (Ulwe, Navi Mumbai) — Single Source of Truth Data Module
 *
 * STRICT DATA INTEGRITY:
 * - Facts marked [VERIFIED] come directly from the public Google Maps listing.
 * - Items marked [PLACEHOLDER] / `priceLabel: '₹ TBD'` / `src: undefined` MUST be
 *   confirmed/supplied by the client before production launch.
 * - Do NOT invent prices, menu descriptions, founding stories, or reviews.
 */

export type DietaryType = 'veg' | 'nonveg' | 'confirm';

export interface MediaAsset {
  src?: string; // Drop real compressed WebP/AVIF into /public/images/ and wire path here
  alt: string;
  slotLabel: string;
  aspectHint: string;
  priority?: 'P0' | 'P1' | 'P2';
  tone: 'charcoal' | 'brick' | 'espresso' | 'linen' | 'amber' | 'stoneware';
}

export interface MenuItem {
  id: string;
  name: string;
  categoryId: string;
  description?: string; // Keep undefined until official menu copy is verified
  priceLabel: string; // e.g., '₹180' once supplied; '₹ TBD' placeholder until then
  dietary: DietaryType;
  badge?: string;
  verifiedSource?: string;
  media?: MediaAsset;
}

export interface MenuCategory {
  id: string;
  label: string;
  group: 'beverage' | 'food' | 'dessert';
  verified: boolean;
  note?: string;
}

export interface GuestReview {
  id: string;
  author: string;
  meta: string;
  rating: number;
  relativeDate: string;
  quote: string;
  verifiedNote?: string;
}

export interface GalleryItem {
  id: string;
  caption: string;
  category: string;
  layout: 'tall' | 'wide';
  media: MediaAsset;
}

export const CAFE_INFO = {
  // [VERIFIED] Storefront signage & branding
  name: 'Hugs & Mugs',
  devanagariName: 'ह्यूग्स एंड मग्स',
  eyebrowTagline: 'COFFEE · ALL DAY DINE-IN · CONFECTIONERY',
  cityLabel: 'Ulwe, Navi Mumbai',

  // [VERIFIED] Exact address & Plus Code from Google Maps
  addressShort: 'Shop 37, Bhagwati Imperia, Sector 9, Ulwe',
  addressFull:
    'Shop No. 37, Bhagwati Imperia, Sector 9, Ulwe, Gavthan, Navi Mumbai, Maharashtra 410206',
  plusCode: 'X2F8+42 Gavthan, Maharashtra',

  // [VERIFIED] Phone & existing links from Google Maps
  phoneDisplay: '+91 80804 12141',
  phoneHref: 'tel:+918080412141',
  whatsappShortLink: 'https://wa.link/7d9xoz',
  whatsappNumber: '918080412141',
  linktreeUrl: 'https://linktr.ee/cafehugsandmugs',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Hugs+And+Mugs+Shop+37+Bhagwati+Imperia+Sector+9+Ulwe+Maharashtra+410206',
  googleReserveUrl: 'https://www.google.com/maps/reserve/v/dine/c/Kz74DG5tLR4',

  // [PLACEHOLDER] Confirm exact store URLs via client / Linktree before launch
  instagramHandle: '[INSTAGRAM HANDLE TBD]',
  instagramUrl: 'https://linktr.ee/cafehugsandmugs',
  zomatoUrl: '', // Paste verified Zomato store link
  swiggyUrl: '', // Paste verified Swiggy store link

  // [VERIFIED on Google Maps — confirm year-round & holiday hours with client]
  hoursSummary: 'Mon – Sun · 10:00 AM – 11:00 PM',
  hoursOpenHour24: 10,
  hoursCloseHour24: 23,
  hoursConfirmedByClient: false, // Flip to true after client signs off on year-round hours

  // [VERIFIED] Google Maps review summary
  googleRating: 4.4,
  googleReviewCount: 188,
  reviewTopics: [
    { label: 'Ambience', count: 35 },
    { label: 'Pasta', count: 11 },
    { label: 'Outdoor Seating', count: 4 },
    { label: 'Mojito', count: 4 },
    { label: 'Matcha', count: 4 },
    { label: 'Cold Brew', count: 3 },
    { label: 'Courteous Staff', count: 3 },
  ],

  // [VERIFIED] Google Maps About tab accessibility & parking notes
  parkingNote: 'Street parking available · Wheelchair-accessible car park',
  accessibilityHonestNote:
    'Note: Google Maps lists a wheelchair-accessible car park; entrance and seating accessibility are not marked accessible.',

  // [PLACEHOLDER] Replace with authentic owner/brand story copy (60–90 words)
  storyParagraphs: [
    '[CLIENT STORY PLACEHOLDER — Add 2–3 sentences about when Hugs & Mugs opened in Ulwe, what inspired the space, and your approach to coffee and all-day dining.]',
    'Designed around a dark charcoal corner facade, exposed brick walls, a warm espresso bar, and plant-lined outdoor tables in Sector 9, the cafe hosts everything from quiet weekday work sessions to evening catch-ups over hearty plates and thick freakshakes.',
  ],
  spacePillars: [
    { title: 'Outdoor Patio', detail: 'Plant-lined Sector 9 corner seating' },
    { title: 'All-Day Kitchen', detail: 'Coffee, hearty plates & desserts' },
    { title: 'Ulwe Regulars', detail: 'Dine-in · Zomato · Swiggy delivery' },
  ],
};

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${CAFE_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const HERO_MEDIA = {
  desktop: {
    src: '/images/hugs-mugs-storefront.jpeg',
    alt: 'Hugs & Mugs corner storefront with its sign, striped awning, and outdoor seating in Sector 9, Ulwe',
    slotLabel: 'Hero · Corner Storefront at Dusk',
    aspectHint: '16:9 · 2400×1350',
    priority: 'P0',
    tone: 'charcoal',
  } satisfies MediaAsset,
  aboutMain: {
    src: '/images/hugs-mugs-interior.png',
    alt: 'Hugs & Mugs interior with a warm brick wall, café counter, and seating area',
    slotLabel: 'Interior · Brick Wall & Seating',
    aspectHint: '4:5 · 1200×1500',
    priority: 'P0',
    tone: 'brick',
  } satisfies MediaAsset,
  aboutInset: {
    src: '/images/about-espresso-inset.png',
    alt: 'Hugs & Mugs storefront with illuminated signage, striped awning, and outdoor seating',
    slotLabel: 'Espresso Bar · Navy & Amber LED',
    aspectHint: '1:1 · 1000×1000',
    priority: 'P0',
    tone: 'espresso',
  } satisfies MediaAsset,
};

/**
 * Beverage categories verified directly on Hugs & Mugs' hanging overhead menu boards.
 * Food & dessert categories come from items explicitly named in photos/reviews and
 * should be reconciled with the official menu sheet.
 */
export const MENU_CATEGORIES: MenuCategory[] = [
  { id: 'specialty-coffee', label: 'Specialty Coffee', group: 'beverage', verified: true },
  { id: 'cold-brew', label: 'Cold Brew', group: 'beverage', verified: true },
  { id: 'frappes', label: 'Frappes', group: 'beverage', verified: true },
  { id: 'shakes', label: 'Shakes', group: 'beverage', verified: true },
  { id: 'hot-chocolate', label: 'Hot Chocolate', group: 'beverage', verified: true },
  { id: 'chai', label: 'Chai', group: 'beverage', verified: true },
  { id: 'smoothies', label: 'Smoothies', group: 'beverage', verified: true },
  { id: 'protein-shakes', label: 'Protein Shakes', group: 'beverage', verified: true },
  { id: 'mojito', label: 'Mojito', group: 'beverage', verified: true },
  {
    id: 'plates-mains',
    label: 'Plates & Mains',
    group: 'food',
    verified: false,
    note: 'Category title placeholder — confirm exact menu sections (Pizzas, Pasta, Sizzlers, Soups, Platters) from official menu.',
  },
  {
    id: 'confectionery',
    label: 'Confectionery',
    group: 'dessert',
    verified: false,
    note: 'Category title placeholder — confirm full dessert & bakery lineup from official menu.',
  },
];

/**
 * ONLY items explicitly seen in Google Maps signage/captions/review excerpts are listed.
 * Prices remain strictly '₹ TBD' and descriptions omitted until client provides the official menu.
 */
export const MENU_ITEMS: MenuItem[] = [
  // Featured / Beverages
  {
    id: 'biscoff-freakshake',
    name: 'Lotus Biscoff Chocolate Freakshake',
    categoryId: 'shakes',
    priceLabel: '₹ TBD',
    dietary: 'veg',
    description: 'Thick, chocolatey, and loaded with Lotus Biscoff bliss in every sip.',
    badge: 'Featured',
    verifiedSource: 'Verified promo photo (Freak Shakes)',
    media: {
      src: '/images/biscoff-shake.png',
      alt: 'Lotus Biscoff Chocolate Freakshake served in a heavy glass mason mug with whipped cream and biscuit',
      slotLabel: 'Lotus Biscoff Freakshake',
      aspectHint: '4:3 · 1400×1050',
      priority: 'P0',
      tone: 'amber',
    },
  },
  {
    id: 'iced-chocolate-milkshake',
    name: 'Iced Chocolate Milkshake',
    categoryId: 'shakes',
    priceLabel: '₹ TBD',
    dietary: 'confirm',
    verifiedSource: 'Google Maps photo caption',
  },
  {
    id: 'mocha-cold-coffee',
    name: 'Mocha Cold Coffee',
    categoryId: 'frappes',
    priceLabel: '₹ TBD',
    dietary: 'veg',
    badge: 'Guest Mentioned',
    verifiedSource: 'Google Maps review summary',
  },
  {
    id: 'cafe-latte',
    name: 'Cafe Latte',
    categoryId: 'specialty-coffee',
    priceLabel: '₹ TBD',
    dietary: 'veg',
    verifiedSource: 'Google Maps review summary',
  },
  {
    id: 'cinnamon-cappuccino',
    name: 'Cinnamon Cappuccino',
    categoryId: 'specialty-coffee',
    priceLabel: '₹ TBD',
    dietary: 'veg',
    verifiedSource: 'Google Maps review summary',
  },
  {
    id: 'biscoff-matcha',
    name: 'Biscoff Matcha',
    categoryId: 'specialty-coffee',
    priceLabel: '₹ TBD',
    dietary: 'confirm',
    badge: 'Guest Mentioned',
    verifiedSource: 'Google Maps review (Saee Gunjikar)',
  },
  {
    id: 'caramel-hot-chocolate',
    name: 'Caramel Hot Chocolate',
    categoryId: 'hot-chocolate',
    priceLabel: '₹ TBD',
    dietary: 'confirm',
    verifiedSource: 'Google Maps photo caption',
  },
  {
    id: 'cold-brew-placeholder',
    name: 'House Cold Brew [Confirm Variants]',
    categoryId: 'cold-brew',
    priceLabel: '₹ TBD',
    dietary: 'veg',
    verifiedSource: 'Overhead board heading + review topic chip',
  },
  {
    id: 'chai-placeholder',
    name: '[Add Chai Varieties from Official Menu]',
    categoryId: 'chai',
    priceLabel: '₹ TBD',
    dietary: 'veg',
    verifiedSource: 'Overhead board heading',
  },
  {
    id: 'smoothies-placeholder',
    name: '[Add Smoothie Varieties from Official Menu]',
    categoryId: 'smoothies',
    priceLabel: '₹ TBD',
    dietary: 'confirm',
    verifiedSource: 'Overhead board heading',
  },
  {
    id: 'protein-shakes-placeholder',
    name: '[Add Protein Shake Varieties from Official Menu]',
    categoryId: 'protein-shakes',
    priceLabel: '₹ TBD',
    dietary: 'confirm',
    verifiedSource: 'Overhead board heading',
  },
  {
    id: 'mojito-placeholder',
    name: '[Add Mojito Flavors from Official Menu]',
    categoryId: 'mojito',
    priceLabel: '₹ TBD',
    dietary: 'veg',
    verifiedSource: 'Overhead board heading + review topic chip',
  },

  // Food & Mains (explicitly named in reviews/photos)
  {
    id: 'bbq-pizza',
    name: 'BBQ Pizza',
    categoryId: 'plates-mains',
    priceLabel: '₹ TBD',
    dietary: 'confirm',
    description: 'Smoky flavours, golden cheese, and happiness in every slice',
    badge: 'Featured',
    verifiedSource: 'Review + photo (kaushik Sawant)',
    media: {
      src: '/images/bbq-pizza.jpeg',
      alt: 'BBQ Pizza on a round wooden board at Hugs & Mugs Ulwe',
      slotLabel: 'BBQ Pizza · Wood Platter',
      aspectHint: '4:3 · 1400×1050',
      priority: 'P0',
      tone: 'brick',
    },
  },
  {
    id: 'red-sauce-pasta',
    name: 'Red Sauce Pasta',
    categoryId: 'plates-mains',
    priceLabel: '₹ TBD',
    dietary: 'confirm',
    description: 'A bowl full of comfort, coated in rich flavours and love',
    badge: 'Featured',
    verifiedSource: 'Review + photo (kaushik Sawant)',
    media: {
      src: '/images/red-sauce-pasta.jpeg',
      alt: 'Red sauce pasta served in a dark stoneware bowl at Hugs & Mugs Ulwe',
      slotLabel: 'Red Sauce Pasta · Stoneware',
      aspectHint: '4:3 · 1400×1050',
      priority: 'P0',
      tone: 'stoneware',
    },
  },
  {
    id: 'aglio-olio-sizzler',
    name: 'Spaghetti Aglio e Olio (Sizzler)',
    categoryId: 'plates-mains',
    priceLabel: '₹ TBD',
    dietary: 'confirm',
    verifiedSource: 'Review + photo (kalpesh ahire)',
  },
  {
    id: 'cream-of-mushroom-soup',
    name: 'Cream of Mushroom Soup',
    categoryId: 'plates-mains',
    priceLabel: '₹ TBD',
    dietary: 'confirm',
    verifiedSource: 'Review (Saee Gunjikar)',
  },
  {
    id: 'italian-platter',
    name: 'Italian Platter',
    categoryId: 'plates-mains',
    priceLabel: '₹ TBD',
    dietary: 'confirm',
    verifiedSource: 'Google Maps review summary',
  },
  {
    id: 'chicken-italian-platter',
    name: 'Chicken Italian Platter',
    categoryId: 'plates-mains',
    priceLabel: '₹ TBD',
    dietary: 'nonveg',
    verifiedSource: 'Google Maps review topic chip',
  },

  // Desserts / Confectionery
  {
    id: 'cheesecake',
    name: 'Cheesecake [Confirm Flavor Variants]',
    categoryId: 'confectionery',
    priceLabel: '₹ TBD',
    dietary: 'confirm',
    verifiedSource: 'Google Maps review topic chip',
  },
];

export const FEATURED_ITEM_IDS = [
  'biscoff-freakshake',
  'bbq-pizza',
  'red-sauce-pasta',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-storefront',
    caption: "Your seat is waiting, your cravings are calling. All that's missing is you!",
    category: 'Your Seat Awaits',
    layout: 'tall',
    media: {
      src: '/images/gallery-storefront-replacement.png',
      alt: 'Hugs & Mugs dining area with a table of food, a chair, and warm pendant lights',
      slotLabel: 'Gallery 01 · Storefront & Awning',
      aspectHint: '4:5',
      priority: 'P1',
      tone: 'charcoal',
    },
  },
  {
    id: 'gal-brick-interior',
    caption: 'Exposed brick wall, framed posters & checkered floor',
    category: 'Interior',
    layout: 'wide',
    media: {
      src: '/images/gallery-interior.jpeg',
      alt: 'Hugs & Mugs interior with dining tables, upholstered chairs, checkerboard flooring, and the service counter',
      slotLabel: 'Gallery 02 · Brick Interior',
      aspectHint: '4:3',
      priority: 'P1',
      tone: 'brick',
    },
  },
  {
    id: 'gal-espresso-bar',
    caption: 'Dark navy espresso bar with warm amber strip lighting',
    category: 'Coffee Bar',
    layout: 'wide',
    media: {
      src: '/images/gallery-espresso-bar.jpeg',
      alt: 'Espresso machine and glassware on the dark navy service bar',
      slotLabel: 'Gallery 03 · Espresso Bar',
      aspectHint: '4:3',
      priority: 'P1',
      tone: 'espresso',
    },
  },
  {
    id: 'gal-patio',
    caption: 'Plant-lined outdoor seating along Sector 9',
    category: 'Outdoor Patio',
    layout: 'tall',
    media: {
      src: '/images/gallery-outdoor-patio.png',
      alt: 'Paved outdoor patio with light wood tables, white folding chairs and palms',
      slotLabel: 'Gallery 04 · Outdoor Patio',
      aspectHint: '4:5',
      priority: 'P1',
      tone: 'linen',
    },
  },
  {
    id: 'gal-stoneware',
    caption: 'All-day plates served on speckled stoneware & wood boards',
    category: 'A View from Your Seat',
    layout: 'wide',
    media: {
      src: '/images/gallery-seat-view.png',
      alt: 'View from a café table toward the striped awning and outdoor scenery through the window',
      slotLabel: 'Gallery 05 · Stoneware Table Spread',
      aspectHint: '4:3',
      priority: 'P1',
      tone: 'stoneware',
    },
  },
  {
    id: 'gal-freakshake',
    caption: 'Signature shakes & cold pours in heavy glass mugs',
    category: 'Beverages',
    layout: 'wide',
    media: {
      // src: '/images/gallery-shakes.webp',
      alt: 'Chilled chocolate freakshake and coffee pours at the bar',
      slotLabel: 'Gallery 06 · Shakes & Cold Pours',
      aspectHint: '4:3',
      priority: 'P1',
      tone: 'amber',
    },
  },
];

/**
 * STRICTLY Ulwe-verified Google Maps reviews (verbatim excerpts).
 * Excluded: Smita Patil's review (text names "Hug & Mug Café, Kharghar").
 */
export const VERIFIED_REVIEWS: GuestReview[] = [
  {
    id: 'rev-saee',
    author: 'Saee Gunjikar',
    meta: '14 reviews · Google',
    rating: 5,
    relativeDate: '1 week ago',
    quote:
      "Literally my best go to place! I've tried almost everything on their menu, nothing has disappointed me. If not physically in the cafe, I always tend to order from them online. I will vouch for the cafe being the best one in Ulwe. Their Cream of Mushroom Soup and Biscoff Matcha is heavenly and must try.",
  },
  {
    id: 'rev-raviraj',
    author: 'Raviraj Arora',
    meta: 'Local Guide · 44 reviews · Google',
    rating: 5,
    relativeDate: '4 months ago',
    quote:
      "I visit thrice or sometimes 5 time a week and never been disappointed with the food and service. Ulwe's undisputed best cafe right now. My go to place if I want to work in peace whole enjoying tasty food",
    verifiedNote: 'Exact verbatim text — confirm punctuation/typo handling with client.',
  },
  {
    id: 'rev-kaushik',
    author: 'kaushik Sawant',
    meta: 'Local Guide · 92 reviews · Google',
    rating: 5,
    relativeDate: '6 months ago',
    quote:
      'Hugs And Mugs is easily one of the best cafés in Ulwe that I have visited so far. The café has a warm and welcoming vibe, making it a great place to relax, catch up with friends, or simply enjoy some good food. What truly stands out about this place is the staff behavior, which is a perfect 10/10.',
  },
  {
    id: 'rev-kalpesh',
    author: 'kalpesh ahire',
    meta: 'Local Guide · 22 reviews · Google',
    rating: 4,
    relativeDate: '3 months ago',
    quote:
      'One of the best cafe in town with cleanliness and hygeine. I like the nature of staffs and the suggestion and order cheese cottage sizzler withe aglio e olio pasta with barbeque sauce and thank me later.',
  },
];
