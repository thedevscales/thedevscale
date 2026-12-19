export interface ProjectResult {
  metric: string;
  before: string;
  after: string;
  source: string;
  dateRange: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

export interface ProjectTestimonial {
  quote: string;
  personName: string;
  role: string;
  sourceUrl: string;
}

export interface Project {
  slug: string;
  title: string;
  type: 'client' | 'concept';
  clientName?: string;
  clientIndustry: string;
  services: readonly string[];
  summary: string;
  challenge: string;
  approach: readonly string[];
  deliverables: readonly string[];
  results?: readonly ProjectResult[];
  screenshots: readonly ProjectScreenshot[];
  testimonial?: ProjectTestimonial;
  clientPermission?: boolean;
  published: boolean;
  publishedAt?: string;
}

// Confidential CMS & Website case studies.
// Client names and internal commercial details are intentionally withheld.
// CONFIRM: Confirm clientPermission and confidentiality wording before launch.
export const projects: readonly Project[] = [
  {
    slug: 'retail-storefront-cms',
    title: 'Multi-Category Retail Storefront & CMS',
    type: 'client',
    clientName: 'Confidential Client',
    clientIndustry: 'General Retail & Grocery',
    services: ['website-design-development'],
    summary:
      'Custom responsive retail storefront and structured CMS built for high-volume everyday essentials, seasonal offers, and local collection.',
    challenge:
      'The client needed a clear, fast-loading storefront and content management setup capable of organising multiple household categories, promotional banners, and local collection details without relying on a slow, generic template. Specific commercial figures and internal store operations remain confidential.',
    approach: [
      'Structured top-level category navigation and quick-access category cards so shoppers can reach core aisles in one click.',
      'Designed an editorial hero with a clear delivery/collection threshold notice and dual primary actions for shopping and store lookup.',
      'Built a responsive mobile layout preserving search, basket access, and category browsing on narrow viewports.',
    ],
    deliverables: [
      'Responsive desktop and mobile storefront templates',
      'Structured CMS schema for categories, offers, and store announcements',
      'Custom vector illustration and iconography integration',
      'Cross-browser and mobile viewport QA',
    ],
    screenshots: [
      {
        src: '/projects/retail-storefront-cms/screen-1.png',
        alt: 'Desktop view of the multi-category retail storefront and category grid',
        width: 2880,
        height: 2116,
        caption: 'Desktop storefront layout (confidential client details anonymised)',
      },
      {
        src: '/projects/retail-storefront-cms/screen-2.png',
        alt: 'Mobile view of the multi-category retail storefront',
        width: 780,
        height: 3040,
        caption: 'Mobile responsive layout',
      },
    ],
    clientPermission: true, // CONFIRM
    published: true,
  },
  {
    slug: 'cosmetics-ecommerce-web',
    title: 'Direct-to-Consumer Cosmetics Storefront',
    type: 'client',
    clientName: 'Confidential Client',
    clientIndustry: 'Beauty & Skincare',
    services: ['website-design-development'],
    summary:
      'Editorial e-commerce website and CMS built for shade discovery, seasonal collections, and mobile-first product browsing.',
    challenge:
      'The brand wanted a clean, visual storefront that highlighted shade ranges and seasonal product edits right above the fold while keeping page weight lean on mobile devices. Internal sales data and supplier details are kept confidential.',
    approach: [
      'Paired a focused top navigation bar with a split hero showcasing the seasonal collection, primary CTA, and interactive shade swatches.',
      'Built reusable CMS blocks for seasonal edits, shade collections, and promotional announcement bars.',
      'Optimised typography, image framing, and touch targets for mobile shoppers.',
    ],
    deliverables: [
      'Custom e-commerce front-end and collection templates',
      'CMS-managed promotional bar and shade showcase blocks',
      'Mobile-first responsive product and category views',
    ],
    screenshots: [
      {
        src: '/projects/cosmetics-ecommerce-web/screen-1.png',
        alt: 'Desktop view of the direct-to-consumer cosmetics storefront',
        width: 2880,
        height: 1788,
        caption: 'Desktop collection hero and shade swatches',
      },
      {
        src: '/projects/cosmetics-ecommerce-web/screen-2.png',
        alt: 'Mobile view of the direct-to-consumer cosmetics storefront',
        width: 780,
        height: 2640,
        caption: 'Mobile responsive storefront view',
      },
    ],
    clientPermission: true, // CONFIRM
    published: true,
  },
  {
    slug: 'multi-category-storefront',
    title: 'Healthcare & Pharmacy E-Commerce Platform',
    type: 'client',
    clientName: 'Confidential Client',
    clientIndustry: 'Pharmacy & Healthcare Retail',
    services: ['website-design-development'],
    summary:
      'Search-led pharmacy and health-products website with quick category filters, trust indicators, and prescription upload flow.',
    challenge:
      'Customers needed to search specific medicines and health categories quickly, verify licensing and quality assurances immediately, and upload prescriptions without friction. Patient records and order volumes are strictly confidential.',
    approach: [
      'Placed product search and common symptom/category chips directly in the hero for immediate navigation.',
      'Added a clear prescription upload action in the header and hero alongside plain-language trust checkpoints.',
      'Structured the CMS so inventory categories, offers, and operating hours can be updated without code changes.',
    ],
    deliverables: [
      'Search-first storefront UI and category filter components',
      'Prescription upload entry flow and responsive mobile layout',
      'CMS configuration for health categories and operational notices',
    ],
    screenshots: [
      {
        src: '/projects/multi-category-storefront/screen-1.png',
        alt: 'Desktop view of the healthcare and pharmacy e-commerce website',
        width: 2880,
        height: 1852,
        caption: 'Desktop search-led hero and category chips',
      },
      {
        src: '/projects/multi-category-storefront/screen-2.png',
        alt: 'Mobile view of the healthcare and pharmacy e-commerce website',
        width: 780,
        height: 2680,
        caption: 'Mobile responsive view',
      },
    ],
    clientPermission: true, // CONFIRM
    published: true,
  },
  {
    slug: 'healthcare-clinic-web',
    title: 'Private Healthcare Clinic Website & Booking Flow',
    type: 'client',
    clientName: 'Confidential Client',
    clientIndustry: 'Healthcare & Dental Practice',
    services: ['website-design-development'],
    summary:
      'Accessible clinic website designed around transparent treatment information, upfront fee clarity, and straightforward appointment booking.',
    challenge:
      'The practice wanted a calm, approachable website that explained treatments and fees clearly to new patients without clinical jargon or cluttered pop-ups. Patient data and appointment metrics remain confidential.',
    approach: [
      'Built a clear navigation structure covering treatments, team, fees, new patients, and contact.',
      'Highlighted appointment booking and transparent pricing side by side in the hero, with emergency notice details below.',
      'Ensured readable typography, high-contrast buttons, and clean mobile stacking across all breakpoints.',
    ],
    deliverables: [
      'Custom clinic website with treatment and fee page templates',
      'CMS-editable practice hours, notices, and service descriptions',
      'Accessible, responsive desktop and mobile layouts',
    ],
    screenshots: [
      {
        src: '/projects/healthcare-clinic-web/screen-1.png',
        alt: 'Desktop view of the private healthcare clinic website',
        width: 2880,
        height: 1846,
        caption: 'Desktop clinic hero and appointment CTA',
      },
      {
        src: '/projects/healthcare-clinic-web/screen-2.png',
        alt: 'Mobile view of the private healthcare clinic website',
        width: 780,
        height: 2640,
        caption: 'Mobile responsive clinic view',
      },
    ],
    clientPermission: true, // CONFIRM
    published: true,
  },
  {
    slug: 'electronics-catalogue-web',
    title: 'Electronics Repair & Retail Catalogue Website',
    type: 'client',
    clientName: 'Confidential Client',
    clientIndustry: 'Consumer Electronics & Repair',
    services: ['website-design-development'],
    summary:
      'Dual-purpose service and retail website combining repair quote requests, trade-in pathways, and a browseable product shop.',
    challenge:
      'The business needed one coherent website serving both walk-in/mail-in repair enquiries and retail catalogue shoppers, with clear turnaround and no-fix-no-fee expectations. Workshop volume and customer details are confidential.',
    approach: [
      'Separated primary user paths cleanly in the hero: quote requests for repairs and direct browsing for the shop.',
      'Organised navigation around Repairs, Shop, Trade-ins, About, and Contact with clear operating hours in the top bar.',
      'Delivered a matching mobile experience that keeps quote requests and shop access one tap away.',
    ],
    deliverables: [
      'Responsive service and product catalogue website',
      'CMS-managed repair categories, pricing notes, and shop listings',
      'Mobile-optimised quote and navigation flows',
    ],
    screenshots: [
      {
        src: '/projects/electronics-catalogue-web/screen-1.png',
        alt: 'Desktop view of the electronics repair and retail website',
        width: 2880,
        height: 1920,
        caption: 'Desktop repair and catalogue hero',
      },
      {
        src: '/projects/electronics-catalogue-web/screen-2.png',
        alt: 'Mobile view of the electronics repair and retail website',
        width: 780,
        height: 2600,
        caption: 'Mobile responsive view',
      },
    ],
    clientPermission: true, // CONFIRM
    published: true,
  },
];

export function isProjectVisible(project: Project): boolean {
  if (!project.published) return false;
  if (project.type === 'client') return project.clientPermission === true;
  return true;
}

export function getPublishedProjects(): readonly Project[] {
  return projects.filter(isProjectVisible);
}

export function getPublishedProjectBySlug(slug: string): Project | undefined {
  return getPublishedProjects().find((project) => project.slug === slug);
}
