export type PortfolioServiceId =
  | 'web-development'
  | 'mobile-app-development'
  | 'seo'
  | 'virtual-assistant'
  | 'rpo-staffing'
  | 'content-writing'
  | 'digital-marketing';

export type PortfolioItemType = 'concept' | 'client';

export interface PortfolioImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Use 'mobile' for portrait app screenshots so they render inside a phone frame. */
  frame?: 'web' | 'mobile';
}

export interface PortfolioItem {
  id: string;
  title: string;
  service: PortfolioServiceId;
  category: string;
  description: string;
  image?: PortfolioImage;
  /** Defaults to 'concept' ("Concept build"). Set to 'client' to show "Client work". */
  type?: PortfolioItemType;
  /**
   * Optional link to a case study, live site, or proof document.
   * When omitted or empty, no link is rendered on the card.
   */
  proofUrl?: string;
}

export interface PortfolioServiceSection {
  id: PortfolioServiceId;
  label: string;
  description: string;
}

export const portfolioServices: readonly PortfolioServiceSection[] = [
  {
    id: 'web-development',
    label: 'Web Development',
    description:
      'Responsive storefronts, custom web applications, and structured content platforms built for speed and clarity.',
  },
  {
    id: 'mobile-app-development',
    label: 'Mobile App Development',
    description:
      'Intuitive iOS and Android app interfaces designed for everyday booking, browsing, and service workflows.',
  },
  {
    id: 'seo',
    label: 'SEO',
    description:
      'Technical audits, on-page structure, and local search optimisation built around clean, measurable fundamentals.',
  },
  {
    id: 'virtual-assistant',
    label: 'Virtual Assistant',
    description:
      'Structured executive, inbox, CRM, and research support delivered on predictable weekly turnarounds.',
  },
  {
    id: 'rpo-staffing',
    label: 'RPO / Staffing',
    description:
      'End-to-end hiring workflows, role scorecards, and targeted candidate shortlists across core business functions.',
  },
  {
    id: 'content-writing',
    label: 'Content Writing',
    description:
      'Clear, researched copy for blogs, landing pages, and product catalogues written to brief.',
  },
  {
    id: 'digital-marketing',
    label: 'Digital Marketing',
    description:
      'Structured social calendars, paid campaign architecture, and audience targeting frameworks.',
  },
];

/**
 * Portfolio items displayed on /portfolio ("Selected work").
 *
 * How to update later:
 * - Add a new card: append an object to `portfolioItems` with a unique `id` and a valid `service`.
 * - Attach proof: set `proofUrl` (e.g. '/portfolio/my-case-study' or 'https://...'). Leaving it
 *   empty or omitting it hides the "View project" link on the card.
 * - Attach a cover image: set `image: { src: '/portfolio/...', alt: '...', width, height, frame }`.
 *   Omit `image` to show the clean service-icon placeholder cover.
 * - Mark as client work: set `type: 'client'` to display the "Client work" badge instead of
 *   the default "Concept build" badge.
 */
export const portfolioItems: readonly PortfolioItem[] = [
  // Web Development (existing cards first, followed by new builds)
  {
    id: 'uk-general-store',
    title: 'Multi-Category Retail Storefront & CMS',
    service: 'web-development',
    category: 'General Retail & Grocery',
    description:
      'Custom responsive retail storefront and structured CMS built for high-volume everyday essentials, seasonal offers, and local collection.',
    image: {
      src: '/projects/retail-storefront-cms/screen-1.png',
      alt: 'Desktop view of the multi-category retail storefront and category grid',
      width: 2880,
      height: 2116,
      frame: 'web',
    },
    type: 'concept',
    proofUrl: '/portfolio/retail-storefront-cms',
  },
  {
    id: 'roosy-cosmetics',
    title: 'Direct-to-Consumer Cosmetics Storefront',
    service: 'web-development',
    category: 'Beauty & Skincare',
    description:
      'Editorial e-commerce website and CMS built for shade discovery, seasonal collections, and mobile-first product browsing.',
    image: {
      src: '/projects/cosmetics-ecommerce-web/screen-1.png',
      alt: 'Desktop view of the direct-to-consumer cosmetics storefront',
      width: 2880,
      height: 1788,
      frame: 'web',
    },
    type: 'concept',
    proofUrl: '/portfolio/cosmetics-ecommerce-web',
  },
  {
    id: 'medalign-pharmacy',
    title: 'MedAlign Pharmacy: Online Pharmacy Storefront',
    service: 'web-development',
    category: 'Healthcare & E-commerce',
    description:
      'Responsive pharmacy storefront built by our team, featuring medicine search, prescription upload, category browsing, delivery-area selection and a cart-ready product catalogue.',
    image: {
      src: '/portfolio/web-medalign-pharmacy.png',
      alt: 'Desktop view of the MedAlign Pharmacy online storefront with medicine search, prescription upload, and product categories',
      width: 1586,
      height: 992,
      frame: 'web',
    },
    type: 'concept',
  },
  {
    id: 'wanderly-travel-web',
    title: 'Wanderly: Travel Booking Website',
    service: 'web-development',
    category: 'Travel & Hospitality',
    description:
      'Travel website designed and developed by our team, with trip, stay and activity search, trending destinations, curated packages and a clear offers section.',
    image: {
      src: '/portfolio/web-wanderly-travel.png',
      alt: 'Desktop view of the Wanderly travel booking website showing destination search, trending places, and curated offers',
      width: 1075,
      height: 1000,
      frame: 'web',
    },
    type: 'concept',
  },
  {
    id: 'brewcrate-coffee',
    title: 'BrewCrate: Coffee Subscription Storefront',
    service: 'web-development',
    category: 'Subscription E-commerce',
    description:
      'Subscription-based storefront built by our team, with plan selection and a customisation panel for delivery frequency, grind size and quantity.',
    image: {
      src: '/portfolio/web-brewcrate-coffee.png',
      alt: 'Browser view of the BrewCrate coffee subscription storefront featuring subscription plans and grind customisation',
      width: 1672,
      height: 941,
      frame: 'web',
    },
    type: 'concept',
  },

  // Mobile App Development
  {
    id: 'wanderly-travel-app',
    title: 'Wanderly: Travel Companion App',
    service: 'mobile-app-development',
    category: 'Travel & Hospitality',
    description:
      'Mobile app home experience designed and built by our team, covering flights, stays, experiences and transfers, with a wishlist, notifications and a bottom-tab navigation.',
    image: {
      src: '/portfolio/app-wanderly-travel.png',
      alt: 'Mobile app home screen for Wanderly showing flights, stays, experiences, trending destinations, and bottom-tab navigation',
      width: 852,
      height: 1846,
      frame: 'mobile',
    },
    type: 'concept',
  },
  {
    id: 'arden-studio-app',
    title: 'Arden Studio: Interior Consultation App',
    service: 'mobile-app-development',
    category: 'Interior Design & Services',
    description:
      'Consultation-booking app built by our team, with service categories, a recent projects gallery and designer profiles.',
    image: {
      src: '/portfolio/app-arden-studio.png',
      alt: 'Mobile app interface for Arden Studio interior consultation showing service categories, recent projects, and designer profiles',
      width: 852,
      height: 1846,
      frame: 'mobile',
    },
    type: 'concept',
  },
  {
    id: 'trailpeak-adventures-app',
    title: 'TrailPeak: Adventure Booking App',
    service: 'mobile-app-development',
    category: 'Travel & Outdoors',
    description:
      'Adventure booking app built by our team, featuring activity filters, featured trips with duration, difficulty and pricing, a custom-trip request flow and guide profiles.',
    image: {
      src: '/portfolio/app-trailpeak-adventures.png',
      alt: 'Mobile app screen for TrailPeak adventure booking with activity filters, featured trips, custom trip planner, and guide profiles',
      width: 852,
      height: 1846,
      frame: 'mobile',
    },
    type: 'concept',
  },

  // SEO (placeholder covers; attach `image` and `proofUrl` later)
  {
    id: 'technical-seo-audit-growth-plan',
    title: 'Technical SEO Audit & Growth Plan',
    service: 'seo',
    category: 'SEO',
    description:
      'Structured audit covering site speed, indexing, on-page issues and a keyword roadmap.',
    type: 'concept',
  },
  {
    id: 'on-page-local-seo-optimisation',
    title: 'On-Page & Local SEO Optimisation',
    service: 'seo',
    category: 'SEO',
    description: 'Page-level optimisation, metadata, schema and Google Business Profile setup.',
    type: 'concept',
  },

  // Virtual Assistant
  {
    id: 'inbox-calendar-crm-management',
    title: 'Inbox, Calendar & CRM Management',
    service: 'virtual-assistant',
    category: 'Virtual Assistant',
    description:
      'Executive-support workflow covering email triage, scheduling and CRM upkeep with weekly reporting.',
    type: 'concept',
  },
  {
    id: 'research-data-support-pack',
    title: 'Research & Data Support Pack',
    service: 'virtual-assistant',
    category: 'Virtual Assistant',
    description:
      'Market research, lead lists and clean, organised data sheets delivered on a fixed turnaround.',
    type: 'concept',
  },

  // RPO / Staffing
  {
    id: 'end-to-end-hiring-process',
    title: 'End-to-End Hiring Process',
    service: 'rpo-staffing',
    category: 'RPO / Staffing',
    description:
      'Sourcing, screening, shortlisting and onboarding workflow with job descriptions and candidate scorecards.',
    type: 'concept',
  },
  {
    id: 'role-based-talent-sourcing',
    title: 'Role-Based Talent Sourcing',
    service: 'rpo-staffing',
    category: 'RPO / Staffing',
    description:
      'Targeted sourcing for IT, sales, admin and support roles with structured shortlists.',
    type: 'concept',
  },

  // Content Writing
  {
    id: 'long-form-blog-article-writing',
    title: 'Long-Form Blog & Article Writing',
    service: 'content-writing',
    category: 'Content Writing',
    description: 'Researched, SEO-aware articles written to brief across multiple niches.',
    type: 'concept',
  },
  {
    id: 'website-landing-page-copy',
    title: 'Website & Landing Page Copy',
    service: 'content-writing',
    category: 'Content Writing',
    description:
      'Clear, conversion-focused copy for homepages, service pages and product descriptions.',
    type: 'concept',
  },

  // Digital Marketing
  {
    id: 'social-media-campaign-planning',
    title: 'Social Media Campaign Planning',
    service: 'digital-marketing',
    category: 'Digital Marketing',
    description:
      'Content calendars, creative direction and posting strategy across LinkedIn, Instagram and Facebook.',
    type: 'concept',
  },
  {
    id: 'paid-ads-lead-generation-strategy',
    title: 'Paid Ads & Lead Generation Strategy',
    service: 'digital-marketing',
    category: 'Digital Marketing',
    description: 'Google and Meta ad structure, audience targeting and reporting framework.',
    type: 'concept',
  },
];
