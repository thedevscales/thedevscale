import { blogPosts } from '@/content/blog';
import { getPublishedProjects } from '@/content/projects';
import { googleReviews } from '@/content/reviews';
import { services, type ServiceItem } from '@/content/services';

export type SocialPlatform = 'github' | 'linkedin' | 'x' | 'instagram';

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  href: string;
}

export interface NavChildItem {
  label: string;
  href: string;
  featured?: boolean;
}

export interface NavItem {
  label: string;
  href: string;
  children?: readonly NavChildItem[];
}

// Featured services first, followed by additional services
const orderedServices: readonly ServiceItem[] = [
  ...services.filter((service) => service.featured),
  ...services.filter((service) => !service.featured),
];

const serviceLinks: NavChildItem[] = orderedServices.map((service) => ({
  label: service.title,
  href: `/services/${service.slug}`,
  featured: service.featured,
}));

const navItems: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  {
    label: 'Services',
    href: '/services',
    children: [{ label: 'All Services', href: '/services' }, ...serviceLinks],
  },
  ...(getPublishedProjects().length > 0 ? [{ label: 'Portfolio', href: '/portfolio' }] : []),
  ...(googleReviews.length > 0 ? [{ label: 'Reviews', href: '/reviews' }] : []),
  ...(blogPosts.length > 0 ? [{ label: 'Blog', href: '/blog' }] : []),
  { label: 'Contact', href: '/contact' },
];

export const siteConfig = {
  name: 'thedevscale',
  tagline: 'Digital marketing & web development agency',
  description:
    'thedevscale is a remote digital marketing and web development agency. We build fast websites, then grow them with SEO, Google Ads, social media and content marketing for businesses worldwide.',
  aboutSummary:
    'thedevscale is a digital agency building websites, search visibility, digital marketing, and operational support for businesses worldwide. We focus on clear scope, direct communication, and reliable delivery.',
  worldwideLine: 'Working with clients worldwide',
  url: 'https://thedevscales.online',
  // CONFIRM: this mailbox is still on thedevscale.online (no 's'); switch once info@thedevscales.online receives mail
  email: 'info@thedevscale.online',
  googleReviewUrl: process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL ?? process.env.GOOGLE_REVIEW_URL ?? '',
  logos: {
    worded: '/brand/thedevscale-worded.png',
    square: '/brand/thedevscale-square.png',
  },
  // Social profiles shown in the top bar and footer.
  // TODO: paste the real profile URLs into `href`. While `href` is empty the icon is shown
  // but not clickable, and it is left out of the structured data (sameAs).
  social: [
    { platform: 'instagram', label: 'thedevscale on Instagram', href: '' },
    { platform: 'linkedin', label: 'thedevscale on LinkedIn', href: '' },
  ] satisfies SocialLink[],
  // Team inboxes listed in the footer
  contactEmails: [
    { label: 'Business enquiries', email: 'business@thedevscales.online' },
    { label: 'Japjyot (direct)', email: 'japjyot@thedevscales.online' },
    { label: 'Support', email: 'support@thedevscales.online' },
  ],
  // 30-minute discovery call booking page
  calendlyUrl: 'https://calendly.com/thedevscales-info/30min',
  announcement: {
    text: 'Now booking new projects: get a free website & marketing consultation',
    shortText: 'Free website & marketing consultation',
    linkLabel: 'Book a call',
    href: 'https://calendly.com/thedevscales-info/30min',
  },
  services: serviceLinks,
  nav: navItems,
  cta: {
    label: 'Get a Proposal',
    href: '/contact',
  },
  legalNav: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms', href: '/terms' },
  ] satisfies NavChildItem[],
} as const;
