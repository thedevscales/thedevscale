import { blogPosts } from '@/content/blog';
import { getPublishedProjects } from '@/content/projects';
import { googleReviews } from '@/content/reviews';
import { services, type ServiceItem } from '@/content/services';

export type SocialPlatform = 'github' | 'linkedin' | 'x';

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
  tagline: 'Websites, search, marketing, and operational support for businesses worldwide.',
  description:
    'thedevscale is a digital agency offering website development, SEO, digital marketing, mobile app development, content writing, virtual assistant support, and RPO staffing for clients worldwide.',
  aboutSummary:
    'thedevscale is a digital agency building websites, search visibility, digital marketing, and operational support for businesses worldwide. We focus on clear scope, direct communication, and reliable delivery.',
  worldwideLine: 'Working with clients worldwide',
  url: 'https://thedevscale.online',
  email: 'info@thedevscale.online',
  googleReviewUrl: process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL ?? process.env.GOOGLE_REVIEW_URL ?? '',
  logos: {
    worded: '/brand/thedevscale-worded.png',
    square: '/brand/thedevscale-square.png',
  },
  social: [] satisfies SocialLink[],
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
