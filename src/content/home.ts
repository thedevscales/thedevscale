import { getPublishedProjects, type Project } from './projects';
import { additionalServices, featuredServices, type ServiceItem } from './services';

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface HeroMedia {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface HomeContent {
  hero: {
    eyebrow: string;
    headline: string;
    subtext: string;
    primaryCta: {
      label: string;
      href: string;
    };
    secondaryCta: {
      label: string;
      href: string;
    };
    media: HeroMedia | null;
  };
  services: {
    eyebrow: string;
    heading: string;
    intro: string;
    featured: readonly ServiceItem[];
    moreHeading: string;
    additional: readonly ServiceItem[];
  };
  process: {
    eyebrow: string;
    heading: string;
    intro: string;
    steps: readonly ProcessStep[];
  };
  selectedWork: {
    eyebrow: string;
    heading: string;
    viewAllLabel: string;
    viewAllHref: string;
    items: readonly Project[];
  };
  faq: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: readonly FaqItem[];
  };
  ctaBand: {
    heading: string;
    body: string;
    buttonLabel: string;
    buttonHref: string;
  };
}

export const homeContent: HomeContent = {
  hero: {
    eyebrow: 'Digital agency, working with clients worldwide',
    headline: 'Websites, search and marketing that help your business grow.',
    subtext:
      'We build websites and apps, improve search visibility, and handle content and day-to-day support for businesses in any country. Clear scope, direct communication.',
    primaryCta: {
      label: 'Get a Free Consultation',
      href: '/contact',
    },
    secondaryCta: {
      label: 'See Our Work',
      href: '/portfolio',
    },
    media: null,
  },
  services: {
    eyebrow: 'Services',
    heading: 'Core services built around measurable business needs',
    intro:
      'Start with a single build or combine development, search, marketing, and operational support under one roof.',
    featured: featuredServices,
    moreHeading: 'More ways we can help',
    additional: additionalServices,
  },
  process: {
    eyebrow: 'How We Work',
    heading: 'A straightforward four-step delivery cadence',
    intro: 'Every engagement follows the same transparent sequence from kickoff to handover.',
    steps: [
      {
        number: '01',
        title: 'Discovery',
        description:
          'We review your current site, marketing channels, operational needs, and goals before proposing a scope.',
      },
      {
        number: '02',
        title: 'Plan',
        description:
          'You receive a written scope with clear milestones, deliverables, timelines, and responsibilities on both sides.',
      },
      {
        number: '03',
        title: 'Build',
        description:
          'We deliver work in regular increments—staging links for builds, drafts for content, or tracked tasks for support.',
      },
      {
        number: '04',
        title: 'Report',
        description:
          'You get plain-English summaries covering completed work, metrics or check results, and next priorities.',
      },
    ],
  },
  selectedWork: {
    eyebrow: 'Selected Work',
    heading: 'Recent projects',
    viewAllLabel: 'View all projects',
    viewAllHref: '/portfolio',
    items: getPublishedProjects().slice(0, 3),
  },
  faq: {
    eyebrow: 'FAQ',
    heading: 'Common questions before starting',
    intro: 'Straight answers on pricing, timelines, reporting, and how contracts work.',
    items: [
      {
        id: 'countries',
        question: 'Which countries do you work with?',
        answer: 'We work with clients worldwide and schedule calls across time zones.', // CONFIRM: Confirm worldwide coverage and call scheduling wording
      },
      {
        id: 'pricing',
        question: 'How do you structure project pricing?',
        answer:
          'Most website and app builds are scoped as fixed-price milestones based on agreed deliverables. Ongoing SEO, marketing, content, virtual assistant, and RPO support are billed on a predictable monthly retainer.', // CONFIRM: Confirm pricing structure (fixed-price milestones vs monthly retainers)
      },
      {
        id: 'timelines',
        question: 'How long does a typical build take?',
        answer:
          'A focused website usually takes four to six weeks from signed scope to launch. Larger web or mobile applications depend on integrations and content readiness, which we map out week by week during planning.', // CONFIRM: Confirm 4-6 week typical website timeline
      },
      {
        id: 'reporting',
        question: 'What does weekly communication and reporting look like?',
        answer:
          'You receive regular staging links or task updates, a short written summary covering completed work and upcoming priorities, and direct email access without extra account-management layers.',
      },
      {
        id: 'contracts',
        question: 'Are we locked into long-term contracts?',
        answer:
          'No. Project builds end cleanly at handover unless you choose ongoing support. Monthly retainers run on a rolling basis with a standard 30-day notice period.', // CONFIRM: Confirm 30-day notice period on retainers
      },
      {
        id: 'ownership',
        question: 'Who owns the code, content, and accounts?',
        answer:
          'You do. Upon final payment, full rights to deliverables, code repositories, and ad or hosting accounts belong to your business.', // CONFIRM: Confirm IP and account ownership terms
      },
    ],
  },
  ctaBand: {
    heading: 'Have a project in mind?',
    body: 'Send us a short note about what you need and your preferred time zone. We respond by email with practical next steps.',
    buttonLabel: 'Start a Conversation',
    buttonHref: '/contact',
  },
};
