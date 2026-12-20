import { getPublishedProjects, type Project } from './projects';
import { services, type ServiceItem } from './services';

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  output: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface HeroShot {
  src: string;
  alt: string;
  width: number;
  height: number;
  frame: 'web' | 'mobile';
}

export interface Pillar {
  title: string;
  kicker: string;
  body: string;
  serviceSlugs: readonly string[];
}

export interface Industry {
  name: string;
  need: string;
  proofHref?: string;
}

export interface Commitment {
  title: string;
  body: string;
}

export interface CtaLink {
  label: string;
  href: string;
}

export interface HomeContent {
  hero: {
    eyebrow: string;
    headline: string;
    highlight: string;
    subtext: string;
    primaryCta: CtaLink;
    secondaryCta: CtaLink;
    assurances: readonly string[];
    shots: readonly HeroShot[];
  };
  platforms: {
    label: string;
    items: readonly string[];
  };
  services: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: readonly ServiceItem[];
    allLabel: string;
    allHref: string;
  };
  approach: {
    eyebrow: string;
    heading: string;
    intro: string;
    pillars: readonly Pillar[];
  };
  selectedWork: {
    eyebrow: string;
    heading: string;
    intro: string;
    viewAllLabel: string;
    viewAllHref: string;
    items: readonly Project[];
  };
  industries: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: readonly Industry[];
  };
  process: {
    eyebrow: string;
    heading: string;
    intro: string;
    steps: readonly ProcessStep[];
  };
  commitments: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: readonly Commitment[];
  };
  faq: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: readonly FaqItem[];
  };
  ctaBand: {
    eyebrow: string;
    heading: string;
    body: string;
    primary: CtaLink;
    secondary: CtaLink;
  };
}

export const homeContent: HomeContent = {
  hero: {
    eyebrow: 'Digital marketing & web development agency',
    headline: 'We build the website, then bring',
    highlight: 'the right people to it.',
    subtext:
      'thedevscale is one remote team for web development, SEO, paid ads and content. Businesses worldwide work with us when they want a site that loads fast, ranks for the right searches and turns clicks into enquiries, without managing three separate vendors.',
    primaryCta: {
      label: 'Book a free consultation',
      href: 'https://calendly.com/thedevscales-info/30min',
    },
    secondaryCta: { label: 'See our work', href: '/portfolio' },
    assurances: [
      'Fixed, written scope before work starts',
      'You own the code, domains and ad accounts',
      'Reply to every enquiry within 1 business day',
    ],
    shots: [
      {
        src: '/projects/cosmetics-ecommerce-web/screen-1.png',
        alt: 'Cosmetics e-commerce storefront designed and built by thedevscale',
        width: 2880,
        height: 1788,
        frame: 'web',
      },
      {
        src: '/portfolio/web-medalign-pharmacy.png',
        alt: 'Online pharmacy storefront with medicine search and prescription upload built by thedevscale',
        width: 1586,
        height: 992,
        frame: 'web',
      },
      {
        src: '/portfolio/app-wanderly-travel.png',
        alt: 'Travel booking mobile app home screen built by thedevscale',
        width: 852,
        height: 1846,
        frame: 'mobile',
      },
    ],
  },
  platforms: {
    label: 'Platforms we work in every day',
    items: [
      'Google Ads',
      'Google Analytics 4',
      'Search Console',
      'Meta Ads Manager',
      'LinkedIn Campaign Manager',
      'Google Tag Manager',
      'Looker Studio',
      'Next.js',
      'Figma',
    ],
  },
  services: {
    eyebrow: 'What we do',
    heading: 'Digital marketing and development services, under one roof',
    intro:
      'Pick a single service or combine them. Every engagement starts with a written scope, so you know exactly what is being delivered, by when, and what it costs.',
    items: services,
    allLabel: 'Compare all services',
    allHref: '/services',
  },
  approach: {
    eyebrow: 'Why one team works better',
    heading: 'Most campaigns leak money in the gaps between agencies',
    intro:
      'Ads send traffic to a page the SEO agency cannot edit. The developer has moved on, so the tracking breaks and nobody owns the fix. We keep the build, the search work and the paid campaigns with the same people, so every change shows up in the same report.',
    pillars: [
      {
        kicker: '01 · Build',
        title: 'A site that is ready for traffic',
        body: 'Fast, accessible pages with clean structure, conversion tracking and forms that reach your inbox. We build the foundation everything else runs on.',
        serviceSlugs: ['website-design-development'],
      },
      {
        kicker: '02 · Be found',
        title: 'Visibility for searches that convert',
        body: 'Technical SEO, keyword-mapped pages and useful content, so the people searching for what you sell find you, not just anyone who searches.',
        serviceSlugs: ['seo', 'content-marketing'],
      },
      {
        kicker: '03 · Get chosen',
        title: 'Paid and social that pay for themselves',
        body: 'Google Ads and social campaigns pointed at landing pages we control, measured against enquiries and sales rather than impressions.',
        serviceSlugs: ['ppc-google-ads', 'social-media-marketing'],
      },
    ],
  },
  selectedWork: {
    eyebrow: 'Case studies',
    heading: 'Recent work, shown in full',
    intro:
      'Real screens from projects we designed and built. Some clients asked us to keep their names private, so we explain the problem, our approach and what we delivered instead.',
    viewAllLabel: 'Browse the full portfolio',
    viewAllHref: '/portfolio',
    items: getPublishedProjects().slice(0, 3),
  },
  industries: {
    eyebrow: 'Industries',
    heading: 'Sectors we have already built for',
    intro:
      'Each sector buys differently. These are the industries where we have shipped work, and what they needed most from their website.',
    items: [
      {
        name: 'Retail & grocery',
        need: 'Large catalogues people can browse in two taps, with delivery and collection rules up front.',
        proofHref: '/portfolio/retail-storefront-cms',
      },
      {
        name: 'Beauty & skincare',
        need: 'Visual product discovery and shade browsing that stays light on mobile data.',
        proofHref: '/portfolio/cosmetics-ecommerce-web',
      },
      {
        name: 'Healthcare & pharmacy',
        need: 'Trust signals, clear booking or prescription flows, and careful handling of sensitive forms.',
        proofHref: '/portfolio/healthcare-clinic-web',
      },
      {
        name: 'Travel & hospitality',
        need: 'Search-first layouts for trips, stays and activities, on web and in an app.',
        proofHref: '/portfolio#mobile-app-development',
      },
      {
        name: 'Subscription e-commerce',
        need: 'Plan comparison and checkout options that make repeat orders the easy choice.',
        proofHref: '/portfolio#web-development',
      },
      {
        name: 'Electronics & repair',
        need: 'Service and product catalogues that answer "can you fix it, and how much" fast.',
        proofHref: '/portfolio/electronics-catalogue-web',
      },
    ],
  },
  process: {
    eyebrow: 'How we work',
    heading: 'Four steps, the same on every project',
    intro:
      'No surprises between kickoff and handover. You always know what is happening this week and what comes next.',
    steps: [
      {
        number: '01',
        title: 'Discovery',
        description:
          'We review your current site, ad accounts, search data and goals, then ask the questions that decide the scope.',
        output: 'Short audit notes',
      },
      {
        number: '02',
        title: 'Written plan',
        description:
          'You get a fixed scope with milestones, deliverables, timeline and price. Nothing starts until you approve it.',
        output: 'Signed scope & timeline',
      },
      {
        number: '03',
        title: 'Build & launch',
        description:
          'Work ships in reviewable pieces: staging links for builds, drafts for content, live previews for campaigns.',
        output: 'Weekly staging links',
      },
      {
        number: '04',
        title: 'Measure & improve',
        description:
          'Plain-English reports built from your own Search Console, Analytics and ad accounts, with what we will change next.',
        output: 'Monthly report & next steps',
      },
    ],
  },
  commitments: {
    eyebrow: 'What you can hold us to',
    heading: 'Straight terms, written down',
    intro: 'Agencies win trust with promises. We would rather put these in the contract.',
    items: [
      {
        title: 'You own everything',
        body: 'Code, repositories, domains, analytics and ad accounts are set up in your business name from day one.',
      },
      {
        title: 'Numbers from your accounts',
        body: 'Reports pull from your own Search Console, GA4 and ad platforms. No screenshots of dashboards you cannot open.',
      },
      {
        title: 'No ranking guarantees',
        body: 'Nobody controls Google. We commit to the work and the fundamentals, and show you the trend honestly.',
      },
      {
        // CONFIRM: 30-day notice period on retainers (carried over from previous copy)
        title: 'No long lock-ins',
        body: 'Projects end cleanly at handover. Monthly retainers roll on a standard 30-day notice period.',
      },
    ],
  },
  faq: {
    eyebrow: 'FAQ',
    heading: 'Questions we hear before most projects',
    intro: 'Straight answers on pricing, timelines, reporting and contracts.',
    items: [
      {
        id: 'countries',
        question: 'Which countries do you work with?',
        answer:
          'We work with clients worldwide, fully remotely. Calls are scheduled in your time zone and decisions are confirmed in writing, so projects keep moving across time differences.',
      },
      {
        // CONFIRM: pricing structure (fixed-price milestones vs monthly retainers)
        id: 'pricing',
        question: 'How do you price projects?',
        answer:
          'Website and app builds are quoted as fixed-price milestones based on agreed deliverables. Ongoing SEO, paid ads, social, content and virtual assistant work runs on a predictable monthly retainer. Ad spend is paid by you directly to Google or Meta.',
      },
      {
        // CONFIRM: 4-6 week typical website timeline
        id: 'timelines',
        question: 'How long does a website take?',
        answer:
          'A focused marketing website usually takes four to six weeks from signed scope to launch. Larger stores and web apps depend on integrations and content readiness, which we plan week by week in the scope.',
      },
      {
        id: 'results',
        question: 'When will we see results from SEO or ads?',
        answer:
          'Paid campaigns produce data within the first weeks, and we optimise from there. SEO compounds more slowly: technical fixes can show in Search Console within weeks, while competitive rankings usually take several months. We will not promise a ranking position.',
      },
      {
        id: 'reporting',
        question: 'What does reporting look like?',
        answer:
          'You get regular staging links or task updates during builds, and a monthly plain-English summary for ongoing work covering what was done, what changed in your data and what we will do next. You talk directly to the people doing the work.',
      },
      {
        // CONFIRM: IP and account ownership terms
        id: 'ownership',
        question: 'Who owns the website, content and accounts?',
        answer:
          'You do. On final payment, full rights to deliverables, code repositories, and hosting, analytics and ad accounts belong to your business.',
      },
    ],
  },
  ctaBand: {
    eyebrow: 'Start with a conversation',
    heading: 'Tell us where growth is stuck. We will tell you honestly what we would fix first.',
    body: 'Send a short note about your business, your goals and your time zone. You will get a reply within one business day with practical next steps, not a sales sequence.',
    primary: {
      label: 'Book a free 30-min call',
      href: 'https://calendly.com/thedevscales-info/30min',
    },
    secondary: { label: 'Send a project brief', href: '/contact' },
  },
};
