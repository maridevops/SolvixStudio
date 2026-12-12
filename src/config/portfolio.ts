export type PortfolioCategory =
  | 'All'
  | 'Food & Restaurants'
  | 'Product Photography'
  | 'Real Estate'
  | 'Beauty & Lifestyle'
  | 'Website Design'
  | 'Landing Pages';

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Food & Restaurants',
  'Product Photography',
  'Real Estate',
  'Beauty & Lifestyle',
  'Website Design',
  'Landing Pages',
];

export interface PhotoComparisonItem {
  id: string;
  kind: 'photo';
  category: Exclude<PortfolioCategory, 'All' | 'Website Design' | 'Landing Pages'>;
  label: 'Demonstration Sample';
  title: string;
  subtitle: string;
  imageUrl: string;
  alt: string;
  /** Realistic optical raw-capture grading applied to the "Before" layer so subject geometry stays 100% truthful */
  beforeFilter: string;
  beforeOverlayClass: string;
  enhancements: string[];
  serviceUsed: string;
}

export interface WebsiteMockupItem {
  id: string;
  kind: 'website';
  category: 'Website Design' | 'Landing Pages';
  label: 'Concept Project';
  title: string;
  industry: string;
  subtitle: string;
  brandName: string;
  domainPreview: string;
  heroHeadline: string;
  heroSubcopy: string;
  primaryCta: string;
  accentColor: string;
  heroImageUrl: string;
  heroImageAlt: string;
  navItems: string[];
  highlights: { label: string; value: string }[];
  deliverables: string[];
  serviceUsed: string;
}

export type PortfolioItem = PhotoComparisonItem | WebsiteMockupItem;

/**
 * Easy-to-update Solvix Studio Portfolio Catalog.
 * Replace imageUrl paths and change label to a client project title once authorized client work is ready.
 */
export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'demo-food-bistro',
    kind: 'photo',
    category: 'Food & Restaurants',
    label: 'Demonstration Sample',
    title: 'Artisanal Bistro Dish Enhancement',
    subtitle: 'Natural warm lighting recovery, appetizing color balance, and slate texture clarity for menus and delivery apps.',
    imageUrl: '/src/assets/images/portfolio_food_bistro_1797088353313.jpg',
    alt: 'Enhanced commercial food photography of seared salmon on sourdough toast with charred asparagus and herbs on a dark ceramic plate',
    beforeFilter: 'brightness(0.76) contrast(0.78) saturate(0.55) sepia(0.14) hue-rotate(-8deg) blur(0.4px)',
    beforeOverlayClass: 'bg-slate-900/20',
    enhancements: [
      'Balanced warm restaurant lighting',
      'Natural herb and glaze color restoration',
      'Crisp detail without altering portion or dish',
    ],
    serviceUsed: 'Photo Enhancement ($30)',
  },
  {
    id: 'demo-product-skincare',
    kind: 'photo',
    category: 'Product Photography',
    label: 'Demonstration Sample',
    title: 'Botanical Skincare E-Commerce Visual',
    subtitle: 'Studio contrast, clean dark stone surface tone, and sharp label legibility tailored for online store product pages.',
    imageUrl: '/src/assets/images/portfolio_product_skincare_1797088352999.jpg',
    alt: 'Enhanced e-commerce product photo of a frosted glass botanical facial serum bottle on dark honed stone',
    beforeFilter: 'brightness(0.84) contrast(0.72) saturate(0.58) sepia(0.1) blur(0.35px)',
    beforeOverlayClass: 'bg-zinc-700/20',
    enhancements: [
      'Clean studio highlight and shadow separation',
      'Background cleanup and surface refinement',
      'True-to-life frosted glass and label clarity',
    ],
    serviceUsed: 'Photo Enhancement ($30)',
  },
  {
    id: 'demo-real-estate',
    kind: 'photo',
    category: 'Real Estate',
    label: 'Demonstration Sample',
    title: 'Contemporary Residence Interior',
    subtitle: 'Balanced window daylight, warm wood grain accuracy, and clean architectural contrast for property listings.',
    imageUrl: '/src/assets/images/portfolio_real_estate_1797088355081.jpg',
    alt: 'Enhanced real estate interior photography of a sunlit modern living room with floor-to-ceiling windows and oak flooring',
    beforeFilter: 'brightness(0.78) contrast(0.76) saturate(0.62) hue-rotate(-10deg) blur(0.35px)',
    beforeOverlayClass: 'bg-slate-800/18',
    enhancements: [
      'Balanced exterior window & interior exposure',
      'Neutral white wall color correction',
      'Warm natural wood floor accuracy',
    ],
    serviceUsed: 'Photo Enhancement ($30)',
  },
  {
    id: 'demo-beauty-salon',
    kind: 'photo',
    category: 'Beauty & Lifestyle',
    label: 'Demonstration Sample',
    title: 'Aesthetics Studio Environment',
    subtitle: 'Soft diffused daylight grading and serene travertine tones designed to convey calm professionalism online.',
    imageUrl: '/src/assets/images/portfolio_beauty_salon_1797088356498.jpg',
    alt: 'Enhanced editorial photograph of a minimalist luxury beauty and aesthetics studio treatment room with travertine counter',
    beforeFilter: 'brightness(0.8) contrast(0.74) saturate(0.58) sepia(0.15) blur(0.35px)',
    beforeOverlayClass: 'bg-stone-800/18',
    enhancements: [
      'Warm neutral plaster and stone color calibration',
      'Soft shadow recovery in interior arches',
      'Clean editorial polish for booking pages',
    ],
    serviceUsed: 'Photo Enhancement ($30)',
  },
  {
    id: 'concept-restaurant-site',
    kind: 'website',
    category: 'Website Design',
    label: 'Concept Project',
    title: 'Terra Nostra — Bistro & Digital Menu Website',
    industry: 'Food & Hospitality',
    subtitle: 'Responsive restaurant website concept pairing enhanced culinary photography with an instant mobile menu and table reservation link.',
    brandName: 'Terra Nostra',
    domainPreview: 'terranostra-bistro.example',
    heroHeadline: 'Handmade Pasta & Seasonal Wine in the Heart of Town.',
    heroSubcopy: 'Freshly rolled daily. Browse our seasonal digital menu or reserve your evening table in seconds.',
    primaryCta: 'Reserve a Table',
    accentColor: '#D9A15B',
    heroImageUrl: '/src/assets/images/mockup_restaurant_hero_1797088354339.jpg',
    heroImageAlt: 'Terra Nostra concept restaurant website hero showing handmade pasta and sourdough bread on a stone table',
    navItems: ['Menu', 'Story', 'Private Dining', 'Hours'],
    highlights: [
      { label: 'Digital Menu', value: 'Mobile-first' },
      { label: 'Table Booking', value: 'Direct link' },
      { label: 'SEO Setup', value: 'Local ready' },
    ],
    deliverables: [
      'Desktop & smartphone responsive layout',
      'Interactive digital menu structure',
      'Enhanced hero & dish gallery integration',
    ],
    serviceUsed: 'Business Transformation ($170)',
  },
  {
    id: 'concept-hotel-landing',
    kind: 'website',
    category: 'Landing Pages',
    label: 'Concept Project',
    title: 'The Alcove — Boutique Stay Direct-Booking Page',
    industry: 'Hotels & Boutique Stays',
    subtitle: 'Conversion-focused hospitality landing page designed to showcase suites, twilight architecture, and direct guest inquiries.',
    brandName: 'The Alcove',
    domainPreview: 'thealcove-stays.example',
    heroHeadline: 'A Quiet Courtyard Retreat Built for Slow Mornings.',
    heroSubcopy: 'Twelve limestone suites surrounded by olive trees and still water. Check availability directly with our concierge.',
    primaryCta: 'Check Availability',
    accentColor: '#00D9E7',
    heroImageUrl: '/src/assets/images/mockup_boutique_hotel_1797088357236.jpg',
    heroImageAlt: 'The Alcove boutique hotel concept landing page showing twilight courtyard pool and limestone architecture',
    navItems: ['Suites', 'Courtyard', 'Location', 'Inquire'],
    highlights: [
      { label: 'Booking Path', value: '1-click CTA' },
      { label: 'Gallery', value: 'HDR visuals' },
      { label: 'Page Speed', value: 'Lightweight' },
    ],
    deliverables: [
      'Focused single-page conversion flow',
      'Mobile booking & inquiry CTA bar',
      'Clean architectural typography & spacing',
    ],
    serviceUsed: 'Business Website ($150)',
  },
  {
    id: 'concept-aesthetics-landing',
    kind: 'website',
    category: 'Landing Pages',
    label: 'Concept Project',
    title: 'Atelier Solis — Skincare & Aesthetics Landing Page',
    industry: 'Beauty & Aesthetics Clinics',
    subtitle: 'Minimalist service presentation page built to organize treatments clearly, highlight studio visuals, and capture appointment requests.',
    brandName: 'Atelier Solis',
    domainPreview: 'ateliersolis-clinic.example',
    heroHeadline: 'Tailored Skin Treatments in a Calm Private Studio.',
    heroSubcopy: 'Evidence-based facials and restorative rituals designed around your skin barrier. Book an introductory consultation online.',
    primaryCta: 'Book Consultation',
    accentColor: '#E2C6A5',
    heroImageUrl: '/src/assets/images/portfolio_beauty_salon_1797088356498.jpg',
    heroImageAlt: 'Atelier Solis beauty clinic concept landing page showing minimalist treatment studio',
    navItems: ['Treatments', 'Studio', 'Pricing', 'Book'],
    highlights: [
      { label: 'Service Menu', value: 'Clear tiers' },
      { label: 'Consultations', value: 'Integrated form' },
      { label: 'Mobile UX', value: 'Thumb-friendly' },
    ],
    deliverables: [
      'Service presentation & pricing layout',
      'Appointment request form integration',
      'Cohesive photo enhancement matching brand tone',
    ],
    serviceUsed: 'Business Transformation ($170)',
  },
];
