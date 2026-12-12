export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  highlight?: string;
  pricingNote: string;
  description: string;
  deliverables: string[];
  disclaimer?: string;
  defaultFormService: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  priceLabel: string;
  billingSuffix?: string;
  badge?: string;
  featured?: boolean;
  summary: string;
  features: string[];
  ctaLabel: string;
  serviceValue: string;
  isFreeSample?: boolean;
  stripeLinkKey?: 'photoPackage' | 'businessWebsite' | 'businessTransformation' | 'maintenance';
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface DifferentiatorItem {
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const env = typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env : ({} as Record<string, string | undefined>);

const sanitizePublicUrl = (value?: string): string => {
  if (!value) return '';
  const trimmed = value.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return '';
};

const sanitizeEmail = (value?: string): string => {
  if (!value) return '';
  const trimmed = value.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed) ? trimmed : '';
};

export const SITE_CONFIG = {
  brandName: 'Solvix Studio',
  segment: 'Creative & Digital Solutions',
  signature: 'Creative solutions. Global reach. Real impact.',
  currency: 'USD',
  serviceModel: '100% Remote Worldwide',

  /**
   * Centralized Contact & Social Channels
   * Configure via environment variables (VITE_BUSINESS_EMAIL, VITE_INSTAGRAM_URL, VITE_WHATSAPP_URL)
   * or update directly here when your official accounts are active.
   * Empty strings automatically keep unconfigured buttons hidden—no fake details are invented.
   */
  contact: {
    email: sanitizeEmail(env.VITE_BUSINESS_EMAIL),
    instagramUrl: sanitizePublicUrl(env.VITE_INSTAGRAM_URL),
    whatsappUrl: sanitizePublicUrl(env.VITE_WHATSAPP_URL),
  },

  /**
   * International Stripe Payment Link Configuration (USD)
   * Disabled by default (enabled: false) per Solvix Studio commercial workflow:
   * Request -> Scope Confirmation -> Payment Link Sent -> Production -> Approval -> Delivery.
   * Set VITE_ENABLE_STRIPE_LINKS="true" and add your live Stripe Payment Links when ready.
   */
  payments: {
    enabled: env.VITE_ENABLE_STRIPE_LINKS === 'true',
    links: {
      photoPackage: sanitizePublicUrl(env.VITE_STRIPE_LINK_PHOTO_PACKAGE),
      businessWebsite: sanitizePublicUrl(env.VITE_STRIPE_LINK_BUSINESS_WEBSITE),
      businessTransformation: sanitizePublicUrl(env.VITE_STRIPE_LINK_BUSINESS_TRANSFORMATION),
      maintenance: sanitizePublicUrl(env.VITE_STRIPE_LINK_MAINTENANCE),
    },
    workflowSteps: [
      'Quote or package request',
      'Written scope confirmation',
      'Stripe USD payment link sent',
      'Creative production & quality review',
      'Client review & approval',
      'Final file delivery or launch',
    ],
    terms: [
      {
        label: 'Photo Enhancement Packages',
        detail: '100% payment upfront via Stripe USD link before final high-resolution file delivery.',
      },
      {
        label: 'Websites & Transformation Bundles',
        detail: '50% upfront to begin production and 50% upon approval prior to final publication.',
      },
      {
        label: 'Custom Projects & Redesigns',
        detail: 'Individual written proposal and milestone payment schedule agreed before work starts.',
      },
    ],
  },

  industries: [
    'Restaurants & Cafés',
    'Hotels & Boutique Stays',
    'Retail & Online Stores',
    'Real Estate',
    'Beauty & Aesthetics Clinics',
    'Independent Professionals',
    'Small Businesses',
    'Startups',
    'Service Providers',
  ],
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'photo-enhancement',
    number: '01',
    title: 'Professional Photo Enhancement',
    highlight: 'Professional-looking photos without an expensive photoshoot.',
    pricingNote: 'Starting at $30 · Free 1-photo sample available',
    description:
      'We transform your existing smartphone or camera photographs into crisp, commercial-grade imagery ready for websites, menus, listings, and online stores—while preserving the true appearance of every dish, product, or space.',
    deliverables: [
      'Food photography enhancement',
      'Product photo enhancement',
      'Real estate photo enhancement',
      'Lighting and color correction',
      'Background cleanup and distraction removal',
      'Image sharpness and quality improvement',
      'Social media-ready image exports',
      'E-commerce product visuals',
    ],
    disclaimer:
      'Visual authenticity commitment: we never alter essential characteristics of your products, food, or properties in a misleading way.',
    defaultFormService: 'Photo Enhancement ($30)',
  },
  {
    id: 'website-development',
    number: '02',
    title: 'Website & Landing Page Development',
    highlight: 'Beautiful websites designed to turn visitors into customers.',
    pricingNote: 'Starting at $150 · 7 business days',
    description:
      'Custom-built, fast, mobile-first websites and focused landing pages crafted to present your brand with international polish and guide visitors straight to inquiries, bookings, or orders.',
    deliverables: [
      'Business websites & landing pages',
      'Restaurant websites & digital menus',
      'Professional portfolios & service pages',
      'Contact forms & booking integrations',
      'Mobile-responsive optimization',
      'Basic on-page SEO structure',
      'Social media & messaging integration',
    ],
    defaultFormService: 'Business Website ($150)',
  },
  {
    id: 'website-redesign',
    number: '03',
    title: 'Website Redesign',
    pricingNote: 'Custom Quote',
    description:
      'Already have a website that looks outdated, loads slowly, or struggles on mobile? We modernize your layout, structure, and conversion paths without disrupting your business identity.',
    deliverables: [
      'Complete visual modernization',
      'Mobile experience & usability improvements',
      'Clearer content hierarchy and organization',
      'Simplified navigation structure',
      'Stronger, clearer calls to action',
      'Page speed and performance optimization',
    ],
    defaultFormService: 'Website Redesign (Custom Quote)',
  },
  {
    id: 'digital-content-design',
    number: '04',
    title: 'Digital Content & Creative Design',
    pricingNote: 'Complementary Service · Custom Quote',
    description:
      'Cohesive visual assets tailored to support your website launch, seasonal promotions, and product catalog across digital channels.',
    deliverables: [
      'Social media visuals',
      'Promotional graphics & announcements',
      'Digital banners for web & store headers',
      'Product presentation materials',
      'Business visual assets',
      'Creative content for digital channels',
    ],
    disclaimer:
      'Provided as a focused creative design service upon quote. Ongoing full social media account management and paid ad campaign management are not included.',
    defaultFormService: 'Digital Content & Creative Design (Custom Quote)',
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'free-sample',
    name: 'Free Sample',
    priceLabel: '$0',
    summary: 'See the difference on one of your own photos before deciding.',
    features: [
      'One photo enhancement',
      'Before and after comparison',
      'No commitment required',
      'Subject to studio availability',
    ],
    ctaLabel: 'Get My Free Sample',
    serviceValue: 'Free Sample ($0)',
    isFreeSample: true,
  },
  {
    id: 'photo-enhancement',
    name: 'Photo Enhancement',
    priceLabel: '$30',
    summary: 'Ideal for menus, product listings, galleries, and property showcases.',
    features: [
      '10 professionally enhanced photos',
      'Lighting and color correction',
      'High-resolution final files',
      'One revision round included',
      'Delivery within 3 business days',
    ],
    ctaLabel: 'Order Photo Package',
    serviceValue: 'Photo Enhancement ($30)',
    stripeLinkKey: 'photoPackage',
  },
  {
    id: 'business-website',
    name: 'Business Website',
    priceLabel: '$150',
    summary: 'A clean, modern online home built to convert visitors into inquiries.',
    features: [
      'One custom landing page',
      'Mobile-responsive design',
      'Business information & services',
      'Curated photo gallery',
      'Contact & social media links',
      'Basic SEO setup',
      'Two revision rounds included',
      'Delivery within 7 business days',
    ],
    ctaLabel: 'Get My Website',
    serviceValue: 'Business Website ($150)',
    stripeLinkKey: 'businessWebsite',
  },
  {
    id: 'business-transformation',
    name: 'Business Transformation',
    priceLabel: '$170',
    badge: 'Best Value',
    featured: true,
    summary: 'Save $10 by combining enhanced photography with a custom landing page.',
    features: [
      'Custom landing page',
      '10 professionally enhanced photos',
      'Mobile-responsive design',
      'Contact & inquiry integration',
      'Basic SEO setup',
      'Two website revisions',
      'One photo revision',
      'Delivery within 7 business days',
    ],
    ctaLabel: 'Transform My Business',
    serviceValue: 'Business Transformation ($170)',
    stripeLinkKey: 'businessTransformation',
  },
  {
    id: 'website-maintenance',
    name: 'Website Maintenance',
    priceLabel: '$20',
    billingSuffix: '/month',
    summary: 'Keep your existing Solvix website accurate without technical hassle.',
    features: [
      'Up to two minor content updates per month',
      'Business information updates',
      'Menu or price list updates',
      'Opening hours & seasonal updates',
    ],
    ctaLabel: 'Request Maintenance',
    serviceValue: 'Website Maintenance ($20/month)',
    stripeLinkKey: 'maintenance',
  },
  {
    id: 'custom-projects',
    name: 'Custom Projects',
    priceLabel: 'Custom',
    summary: "Tell us what you need. We'll create a personalized solution for your business.",
    features: [
      'Multi-page business websites',
      'Full website redesigns',
      'Larger photo catalog packages',
      'Digital content & promotional visuals',
      'Tailored delivery timeline & scope',
    ],
    ctaLabel: 'Request a Quote',
    serviceValue: 'Custom Project / Quote',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Tell Us About Your Business',
    description: 'Choose a service and share your business details.',
  },
  {
    number: '02',
    title: 'Send Your Materials',
    description: 'Provide your existing photos, branding and business information.',
  },
  {
    number: '03',
    title: 'We Create',
    description:
      'Our creative process combines modern technology, AI-assisted tools and quality review to produce your digital assets.',
  },
  {
    number: '04',
    title: 'Receive Your Results',
    description: 'Review, approve and receive your final files or website.',
  },
];

export const DIFFERENTIATORS: DifferentiatorItem[] = [
  {
    title: 'Affordable Pricing',
    description:
      'Clear USD packages built for small and medium businesses—without traditional agency retainers or hidden fees.',
  },
  {
    title: 'Worldwide Service',
    description:
      '100% remote creative delivery serving clients across North America, Europe, Latin America, and beyond.',
  },
  {
    title: 'Personalized Solutions',
    description:
      'Every visual enhancement and website layout is tailored to your industry, brand tone, and customer journey.',
  },
  {
    title: 'Fast Turnaround',
    description:
      '3 business days for photo packages and 7 business days for custom landing pages once materials are confirmed.',
  },
  {
    title: 'No Complicated Meetings',
    description:
      'Simple, asynchronous communication by form and email so you can stay focused on running your business.',
  },
  {
    title: 'Modern Technology',
    description:
      'AI-assisted imaging workflows paired with clean, lightweight web code built for speed and mobile devices.',
  },
  {
    title: 'Human Quality Review',
    description:
      'Every photograph and webpage is carefully checked by hand for natural detail, legibility, and visual polish.',
  },
  {
    title: 'Transparent Pricing',
    description:
      'Written scope, clear revision counts, and upfront terms on hosting, domains, and add-ons before you commit.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'outside-us',
    question: 'Do you work with businesses outside the US?',
    answer:
      'Yes. Solvix Studio operates 100% remotely and works with businesses worldwide. All pricing is listed in USD and international payments are handled smoothly via Stripe.',
  },
  {
    id: 'business-types',
    question: 'What types of businesses do you work with?',
    answer:
      'We serve a wide range of small and medium businesses, including restaurants and cafés, hotels and boutique stays, retail and e-commerce stores, real estate professionals, beauty salons and aesthetics clinics, independent professionals, startups, and local service providers.',
  },
  {
    id: 'need-pro-photos',
    question: 'Do I need professional photos?',
    answer:
      'No. You do not need to book a studio or hire a photographer first. You can send clear photos you already have, and we will enhance them or build your website around your existing visuals.',
  },
  {
    id: 'smartphone-photos',
    question: 'Can you improve photos taken with a smartphone?',
    answer:
      'Yes. Most of our photo enhancement clients send smartphone captures. As long as the subject is reasonably in focus, we can improve lighting, color balance, clarity, framing, and background cleanliness.',
  },
  {
    id: 'use-ai',
    question: 'Do you use artificial intelligence?',
    answer:
      'Yes—responsibly. Our creative workflow combines modern AI-assisted tools with hands-on editing and human quality review so we can deliver refined visuals faster and at an accessible price point.',
  },
  {
    id: 'look-different',
    question: 'Will my products look different from reality?',
    answer:
      'No. We strictly preserve the true shape, ingredients, materials, and essential details of your food, products, or properties. Enhancement improves lighting, color accuracy, clarity, and presentation without misleading your customers.',
  },
  {
    id: 'delivery-time',
    question: 'How long does delivery take?',
    answer:
      'Photo Enhancement packages are delivered within 3 business days. Business Website and Business Transformation packages are delivered within 7 business days. All timelines start after we receive your required materials and confirm project scope and commercial terms.',
  },
  {
    id: 'revisions',
    question: 'Can I request revisions?',
    answer:
      'Yes. Photo Enhancement packages include 1 revision round, Business Websites include 2 revision rounds, and the Business Transformation bundle includes 2 website revisions plus 1 photo revision.',
  },
  {
    id: 'hosting-included',
    question: 'Is hosting included?',
    answer:
      'Paid hosting plans are not included in our base package prices. However, we can help you deploy to reliable free or low-cost hosting platforms such as Vercel or Netlify, or guide you on connecting your preferred host.',
  },
  {
    id: 'purchase-domain',
    question: 'Do I need to purchase a domain?',
    answer:
      'Domains are not included in our package prices, and you do not need to own one just to get started—we can publish to a public preview URL first. When you are ready for a custom domain (such as yourbusiness.com), you purchase it directly in your own name so you retain 100% ownership.',
  },
  {
    id: 'payments-work',
    question: 'How do payments work?',
    answer:
      'We keep payments straightforward and secure in USD through Stripe Payment Links after we confirm your project scope in writing. Photo packages are paid 100% upfront before final file delivery. Websites and bundles are 50% upfront to begin and 50% prior to final publication. Custom projects follow an individual quote.',
  },
  {
    id: 'custom-project',
    question: 'Can I request a custom project?',
    answer:
      'Absolutely. Whether you need a multi-page website, a full website redesign, a large batch of product images, or complementary digital promotional graphics, submit your requirements through our inquiry form and we will prepare a personalized quote.',
  },
  {
    id: 'free-sample',
    question: 'Can I see a free sample?',
    answer:
      'Yes. We offer one complimentary photo enhancement with a before-and-after comparison and no commitment, subject to studio availability. Select "Free Sample ($0)" in our inquiry form to request yours.',
  },
];

export const SERVICE_OPTIONS = [
  'Free Sample ($0)',
  'Photo Enhancement ($30)',
  'Business Website ($150)',
  'Business Transformation ($170)',
  'Website Maintenance ($20/month)',
  'Website Redesign (Custom Quote)',
  'Digital Content & Creative Design (Custom Quote)',
  'Custom Project / Quote',
];

export const INDUSTRY_OPTIONS = [
  'Restaurant / Café / Hospitality',
  'Hotel / Boutique Stay',
  'Retail / E-Commerce Store',
  'Real Estate / Property',
  'Beauty Salon / Aesthetics Clinic',
  'Independent Professional / Consultant',
  'Startup / Technology',
  'Local Service Provider',
  'Other Small or Medium Business',
];

export const BUDGET_OPTIONS = [
  'Free Sample ($0)',
  'Under $50',
  '$50 – $150',
  '$150 – $200',
  '$200 – $500',
  '$500+ (Custom Scope)',
  'Not sure yet — advise me',
];

export const DEADLINE_OPTIONS = [
  'Within 3 business days',
  'Within 7 business days',
  'Within 2–3 weeks',
  'Flexible timeline',
];
