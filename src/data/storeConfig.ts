/**
 * Swara Enterprises — Central Store Configuration
 * ---------------------------------------------------------------------------
 * Update business contact details, product catalog, prices, reviews, and FAQs
 * in this single file before deploying or pitching to the client.
 */

export const STORE_INFO = {
  name: 'Swara Enterprises',
  shortTagline: 'Mobile & Accessories Store · Sawarde',
  phoneDisplay: '+91 84010 86725',
  phoneHref: 'tel:+918401086725',
  whatsappNumber: '918401086725', // Country code + number without + or spaces
  experienceYears: '26+',
  rating: '4.1',
  reviewLabel: '4.1★ Google Rating',
  hoursShort: 'Open daily until 9:00 PM',
  hoursFull: 'Monday – Sunday: 9:30 AM – 9:00 PM',
  addressLine1: '101 Near Dervan Patha / Dervan Fata',
  addressLine2: 'Near Riwaj Hotel, Tal. Chiplun',
  addressLine3: 'Sawarde, Ratnagiri - 415606, Maharashtra',
  fullAddress:
    '101 Near Dervan Patha / Dervan Fata, Near Riwaj Hotel, Tal. Chiplun, Sawarde, Ratnagiri - 415606, Maharashtra',
  // Replace with the client's verified Instagram handle before launch
  instagramUrl: 'https://www.instagram.com/swaraenterprises_sawarde/',
  instagramHandle: '@swaraenterprises_sawarde',
  // Google Maps embed URL centered on Dervan Fata, Sawarde, Ratnagiri
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Dervan+Fata,+Sawarde,+Ratnagiri,+Maharashtra+415606&t=&z=15&ie=UTF8&iwloc=&output=embed',
  mapDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Dervan+Fata+Near+Riwaj+Hotel+Sawarde+Ratnagiri+415606',
} as const;

/**
 * Generates a clean WhatsApp deep link with a URL-encoded pre-filled message.
 */
export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const HERO_IMAGE = '/src/assets/images/hero_mobile_showroom_1798541733613.jpg';

export type ProductCategory = 'smartphone' | 'accessory';
export type PriceRangeKey = 'all' | 'under-15k' | '15k-35k' | 'above-35k';

export interface ProductItem {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  accessoryType?: string;
  price: number;
  priceLabel: string;
  specLine: string;
  availability: string;
  image?: string;
  imageAlt?: string;
  accentTone?: string;
  /** Used when secondary slots render clean typographic product showcase visuals */
  visualCode?: string;
  whatsappNote?: string;
}

export const BRAND_FILTERS = ['All', 'Samsung', 'Apple', 'OnePlus', 'Vivo', 'Redmi'] as const;

export const PRICE_FILTERS: { key: PriceRangeKey; label: string }[] = [
  { key: 'all', label: 'All Prices' },
  { key: 'under-15k', label: 'Under ₹15,000' },
  { key: '15k-35k', label: '₹15,000 – ₹35,000' },
  { key: 'above-35k', label: '₹35,000+' },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'samsung-s24-fe',
    name: 'Samsung Galaxy S24 FE 5G',
    brand: 'Samsung',
    category: 'smartphone',
    price: 49999,
    priceLabel: '₹49,999',
    specLine: '8 GB RAM · 256 GB · 50 MP Triple Camera',
    availability: 'In Store · Exchange Available',
    image: '/src/assets/images/product_flagship_titanium_1798541734028.jpg',
    imageAlt: 'Samsung Galaxy S24 FE 5G natural titanium finish resting on a clean studio surface',
  },
  {
    id: 'apple-iphone-16',
    name: 'Apple iPhone 16',
    brand: 'Apple',
    category: 'smartphone',
    price: 74900,
    priceLabel: '₹74,900',
    specLine: '128 GB · A18 Chip · Super Retina XDR',
    availability: 'In Store · EMI Available',
    image: '/src/assets/images/product_sleek_black_phone_1798541733927.jpg',
    imageAlt: 'Apple iPhone 16 matte black smartphone on a pale slate stone pedestal',
  },
  {
    id: 'oneplus-nord-ce4',
    name: 'OnePlus Nord CE4 5G',
    brand: 'OnePlus',
    category: 'smartphone',
    price: 24999,
    priceLabel: '₹24,999',
    specLine: '8 GB RAM · 128 GB · 100W Fast Charging',
    availability: 'In Store · Ready Pickup',
    image: '/src/assets/images/product_emerald_phone_1798541734058.jpg',
    imageAlt: 'OnePlus Nord CE4 5G in deep teal green glass finish',
  },
  {
    id: 'vivo-t3-5g',
    name: 'Vivo T3 5G',
    brand: 'Vivo',
    category: 'smartphone',
    price: 18499,
    priceLabel: '₹18,499',
    specLine: '8 GB RAM · 128 GB · 120 Hz AMOLED',
    availability: 'In Store · Popular Choice',
    accentTone: 'from-slate-100 via-blue-50 to-slate-200',
    visualCode: '5G · 120 Hz',
    whatsappNote: 'Please share available color options and exchange offer.',
  },
  {
    id: 'redmi-13-5g',
    name: 'Redmi 13 5G',
    brand: 'Redmi',
    category: 'smartphone',
    price: 12999,
    priceLabel: '₹12,999',
    specLine: '6 GB RAM · 128 GB · 108 MP Dual Camera',
    availability: 'In Store · Best Budget 5G',
    accentTone: 'from-zinc-100 via-emerald-50 to-slate-200',
    visualCode: '108 MP · 5G',
  },
  {
    id: 'samsung-a16-5g',
    name: 'Samsung Galaxy A16 5G',
    brand: 'Samsung',
    category: 'smartphone',
    price: 14999,
    priceLabel: '₹14,999',
    specLine: '6 GB RAM · 128 GB · 5000 mAh Battery',
    availability: 'In Store · 6 Years Updates',
    accentTone: 'from-slate-100 via-indigo-50 to-zinc-200',
    visualCode: 'AMOLED · 5000 mAh',
  },
  {
    id: 'anc-wireless-earbuds',
    name: 'True Wireless ANC Earbuds',
    brand: 'Original Audio',
    category: 'accessory',
    accessoryType: 'Earbuds',
    price: 1999,
    priceLabel: '₹1,999',
    specLine: '36h Playback · Fast Charge · Clear Calls',
    availability: 'Multiple Brands In Stock',
    image: '/src/assets/images/product_audio_earbuds_1798541736312.jpg',
    imageAlt: 'Pearl white wireless earbuds beside an open matte charging case',
  },
  {
    id: 'fast-charge-essentials',
    name: '65W GaN Fast Charger & Cable',
    brand: 'Chargers & Cables',
    category: 'accessory',
    accessoryType: 'Chargers',
    price: 1299,
    priceLabel: '₹1,299',
    specLine: 'USB-C PD · Braided Cable · Surge Protected',
    availability: 'In Store · Original Warranty',
    image: '/src/assets/images/product_charger_accessories_1798541736369.jpg',
    imageAlt: 'USB-C fast wall charger, braided cable, protective case, and tempered glass flat-lay',
  },
  {
    id: 'tempered-glass-combo',
    name: 'Edge-to-Edge Tempered Glass',
    brand: 'Screen Guards',
    category: 'accessory',
    accessoryType: 'Screen Guard',
    price: 299,
    priceLabel: 'From ₹299',
    specLine: '9H Hardness · Anti-Bubble Fit · All Models',
    availability: 'Free Store Installation',
    accentTone: 'from-slate-100 via-slate-50 to-blue-50',
    visualCode: '9H · Installed',
  },
  {
    id: 'protective-back-cases',
    name: 'Matte & Clear Shockproof Cases',
    brand: 'Back Covers',
    category: 'accessory',
    accessoryType: 'Cases',
    price: 349,
    priceLabel: 'From ₹349',
    specLine: 'Raised Camera Lip · Grip Finish · All Brands',
    availability: 'Try Fit Before You Buy',
    accentTone: 'from-stone-100 via-slate-100 to-zinc-200',
    visualCode: 'Drop Shield',
  },
];

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  highlight: string;
  ctaLabel: string;
  whatsappMessage: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'new-phones',
    number: '01',
    title: 'New Smartphone Sales',
    description:
      'Sealed-box 5G and 4G smartphones from Samsung, Apple, OnePlus, Vivo, Redmi, and Realme with genuine GST invoice, brand warranty, and data transfer help at the counter.',
    highlight: 'Official GST bill · Same-day setup',
    ctaLabel: 'Ask Today’s Stock',
    whatsappMessage:
      'Hello Swara Enterprises, I would like to check today’s smartphone stock and prices in Sawarde.',
  },
  {
    id: 'exchange',
    number: '02',
    title: 'Old Phone Exchange & Sell-Back',
    description:
      'Upgrade affordably by trading in your working smartphone. Bring your old device and original bill or ID to get a fair, instant on-spot valuation applied straight to your new phone.',
    highlight: 'Fair on-spot quote · Zero hidden cuts',
    ctaLabel: 'Get Exchange Value',
    whatsappMessage:
      'Hello Swara Enterprises, I want to exchange or sell my old phone. Can you help me with a valuation?',
  },
  {
    id: 'preorders',
    number: '03',
    title: 'Pre-Orders for Upcoming Launches',
    description:
      'Avoid waiting weeks for new flagship releases. Reserve upcoming smartphones through us with priority allotment and launch-day pickup right here at Dervan Fata.',
    highlight: 'Priority allotment · Sawarde pickup',
    ctaLabel: 'Reserve a Model',
    whatsappMessage:
      'Hello Swara Enterprises, I want to pre-order an upcoming smartphone launch. Please share booking details.',
  },
  {
    id: 'repair-install',
    number: '04',
    title: 'Repair & Installation Support',
    description:
      'Bubble-free tempered glass installation, camera lens protector fitting, SIM/eSIM setup, WhatsApp chat backup, and dependable local mobile repair coordination.',
    highlight: 'Careful fitting · Honest turnaround',
    ctaLabel: 'Book Quick Help',
    whatsappMessage:
      'Hello Swara Enterprises, I need help with mobile repair / tempered glass installation / phone setup.',
  },
];

export interface TrustPillar {
  value: string;
  label: string;
  detail: string;
}

export const TRUST_PILLARS: TrustPillar[] = [
  {
    value: '26+ Years',
    label: 'Trusted in Sawarde',
    detail: 'Serving families across Sawarde, Dervan & Chiplun since 2000.',
  },
  {
    value: '4.1★ Rated',
    label: 'Polite & Helpful Staff',
    detail: 'Honest recommendations tailored to your budget, never pushy.',
  },
  {
    value: 'Instant',
    label: 'Exchange & Pre-Orders',
    detail: 'Transparent old-phone quotes and easy launch-day reservations.',
  },
  {
    value: 'Local Care',
    label: 'After-Sales Support',
    detail: 'Warranty guidance, screen guards, and setup help right nearby.',
  },
];

export interface CustomerReview {
  id: string;
  name: string;
  location: string;
  purchase: string;
  rating: number;
  quote: string;
  dateLabel: string;
}

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    name: 'Prashant Sawant',
    location: 'Sawarde, Ratnagiri',
    purchase: 'Samsung 5G & Tempered Glass',
    rating: 5,
    quote:
      'Very polite and patient staff. They transferred all my contacts and WhatsApp chats smoothly, and fitted the tempered glass cleanly without a single bubble. Easily our family’s go-to phone shop near Dervan Fata.',
    dateLabel: 'Verified Local Customer',
  },
  {
    id: 'rev-2',
    name: 'Snehal Kulkarni',
    location: 'Chiplun Taluka',
    purchase: 'Old Phone Exchange & Upgrade',
    rating: 5,
    quote:
      'I got a very fair exchange price for my three-year-old phone without any awkward bargaining. They clearly explained warranty terms and even helped me pick a durable cover and original fast charger.',
    dateLabel: 'Verified Local Customer',
  },
  {
    id: 'rev-3',
    name: 'Omkar Jadhav',
    location: 'Dervan Road, Sawarde',
    purchase: 'Pre-Order & Earbuds',
    rating: 5,
    quote:
      'Pre-ordered my new phone here instead of worrying about online delivery delays. Received a call on the exact day it arrived, checked the sealed box in person, and walked out completely set up.',
    dateLabel: 'Verified Local Customer',
  },
  {
    id: 'rev-4',
    name: 'Meenakshi Desai',
    location: 'Sawarde Bazaar',
    purchase: 'Screen Guard & Charger Installation',
    rating: 5,
    quote:
      'Small things like putting on a fresh screen guard or checking a faulty cable are handled with the same respect as buying a flagship phone. Trustworthy people who have been here for decades.',
    dateLabel: 'Verified Local Customer',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    id: 'faq-exchange',
    question: 'Can I sell or exchange my old smartphone at Swara Enterprises?',
    answer:
      'Yes. Bring your old working phone along with a valid government ID (and the original box or bill if available) to our Dervan Fata shop. Our team inspects the screen, battery, and condition in front of you and gives an instant exchange value you can deduct from your new purchase.',
  },
  {
    id: 'faq-preorder',
    question: 'How do pre-orders for upcoming smartphone launches work?',
    answer:
      'Simply tap any WhatsApp button or visit the store to tell us the model and storage variant you want. We reserve stock from official distributors, confirm pricing before billing, and notify you as soon as your sealed-box unit is ready for pickup in Sawarde.',
  },
  {
    id: 'faq-accessories',
    question: 'Do you keep original chargers, cables, cases, and screen guards in stock?',
    answer:
      'Yes. We stock fast wall adapters, Type-C and Lightning braided cables, wireless earbuds, matte and clear shockproof cases, and edge-to-edge tempered glass for popular Samsung, Apple, OnePlus, Vivo, Redmi, and Realme models—with careful on-the-spot fitting.',
  },
  {
    id: 'faq-hours',
    question: 'What are your shop timings and exact landmark near Dervan Fata?',
    answer:
      'We are open all 7 days of the week from 9:30 AM until 9:00 PM. You can find us at 101 Near Dervan Patha / Dervan Fata, right near Riwaj Hotel, Tal. Chiplun, Sawarde, Ratnagiri – 415606.',
  },
  {
    id: 'faq-warranty',
    question: 'Do new smartphones include a genuine GST bill and manufacturer warranty?',
    answer:
      'Every new phone sold at Swara Enterprises comes in a factory-sealed box with a proper GST invoice and official brand warranty valid across authorized service centers in India. If you ever need help claiming warranty later, feel free to drop by.',
  },
];
