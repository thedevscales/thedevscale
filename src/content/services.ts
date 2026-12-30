export type ServiceIconName =
  'code' | 'search' | 'megaphone' | 'share' | 'file-text' | 'headphones' | 'grid';

export interface ServiceProcessStep {
  step: string;
  detail: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  summary: string;
  featured: boolean;
  icon: ServiceIconName;
  whoItsFor: string;
  whatsIncluded: readonly string[];
  deliverables: readonly string[];
  process: readonly ServiceProcessStep[];
  tools: readonly string[];
  faqs: readonly ServiceFaq[];
}

export const services: readonly ServiceItem[] = [
  {
    slug: 'website-design-development',
    title: 'Website Design & Development',
    summary:
      'Custom responsive websites and web applications built with clean code, fast load times, and accessible markup.',
    featured: true,
    icon: 'code',
    whoItsFor:
      'Businesses replacing a slow or outdated website, launching a new product, or needing a custom web application without template bloat.',
    whatsIncluded: [
      'Information architecture, wireframes, and responsive UI design tailored to your brand',
      'Front-end and back-end development using modern frameworks (such as Next.js and TypeScript)', // CONFIRM: Confirm preferred tech stack wording
      'WCAG AA keyboard navigation, semantic HTML, and color-contrast verification',
      'On-page technical SEO foundations: clean URLs, metadata, XML sitemaps, and JSON-LD',
      'Staging preview environment and production deployment support',
    ],
    deliverables: [
      'Production-ready codebase in your Git repository', // CONFIRM: Confirm Git repository handover terms
      'Component library and design tokens (SCSS / CSS Modules)',
      'Typed content files or CMS integration for page updates',
      'Cross-browser and mobile (360px+) QA checklist',
      'Launch checklist, redirects map, and handover documentation',
    ],
    process: [
      {
        step: 'Discovery & Scope',
        detail:
          'We audit your existing site, define page goals, and agree on a fixed milestone scope before design or coding starts.',
      },
      {
        step: 'Design & Architecture',
        detail:
          'We structure key templates, typography, and component states so every screen works cleanly on mobile and desktop.',
      },
      {
        step: 'Iterative Build',
        detail:
          'Features ship to a private staging URL each week so you can review real pages in your browser early.',
      },
      {
        step: 'QA & Launch',
        detail:
          'We verify Core Web Vitals, accessibility, and redirects before pointing your domain live.',
      },
    ],
    tools: ['Next.js', 'React', 'TypeScript', 'SCSS Modules', 'Figma', 'Lighthouse'], // CONFIRM: Confirm listed tools match your actual stack
    faqs: [
      {
        question: 'Do we own the code and design files after launch?',
        answer:
          'Yes. Upon final milestone payment, full source code, repository access, and hosting setup belong to your business.', // CONFIRM: Confirm IP transfer terms
      },
      {
        question: 'Can you redesign our existing site without losing search rankings?',
        answer:
          'Yes. We map existing URLs, set up 301 redirects where paths change, and preserve page titles, headings, and structured data.',
      },
      {
        question: 'How long does a typical website build take?',
        answer:
          'A focused marketing site usually takes four to six weeks from signed scope to launch, depending on content readiness and integrations.', // CONFIRM: Confirm 4-6 week timeline
      },
    ],
  },
  {
    slug: 'seo',
    title: 'SEO',
    summary:
      'Technical audits, on-page structure, and search visibility improvements grounded in how search engines crawl your site.',
    featured: true,
    icon: 'search',
    whoItsFor:
      'Organisations whose websites are slow to index, poorly structured for search, or missing qualified organic traffic.',
    whatsIncluded: [
      'Full technical crawl and indexing audit (broken links, redirect chains, canonicals, robots.txt, sitemaps)',
      'Core Web Vitals and page-speed diagnostics with concrete engineering fixes',
      'Keyword research and page-level mapping aligned to commercial and informational intent', // CONFIRM: Confirm whether keyword research is included in base SEO scope
      'Title tags, meta descriptions, heading hierarchy, and internal linking improvements',
      'Schema markup (Organization, Service, FAQ, Article) where relevant',
    ],
    deliverables: [
      'Prioritised technical SEO audit report with clear severity levels',
      'Keyword-to-URL mapping spreadsheet',
      'On-page copy and metadata update recommendations (or direct implementation)',
      'Monthly search performance summary (impressions, clicks, indexed pages, completed fixes)',
    ],
    process: [
      {
        step: 'Crawl & Diagnostics',
        detail:
          'We inspect Google Search Console, crawl data, and site templates to locate indexing and speed bottlenecks.',
      },
      {
        step: 'Technical Fixes',
        detail:
          'Blocking crawl errors, duplicate URLs, and structural issues are resolved in priority order.',
      },
      {
        step: 'On-Page Optimisation',
        detail:
          'We refine headings, internal links, metadata, and structured data across priority landing pages.',
      },
      {
        step: 'Monthly Review',
        detail:
          'We report plain-English progress from Search Console and plan the next month’s updates.',
      },
    ],
    tools: [
      'Google Search Console',
      'Google Analytics 4',
      'Screaming Frog',
      'PageSpeed Insights',
      'Ahrefs / Semrush', // CONFIRM: Confirm SEO tools used
    ],
    faqs: [
      {
        question: 'Do you guarantee first-page rankings?',
        answer:
          'No. Search algorithms and competition are outside any agency’s control, so we focus on sound technical foundations, clear content, and measurable Search Console trends.', // CONFIRM: Confirm stance on ranking guarantees
      },
      {
        question: 'Can you work directly with our development team?',
        answer:
          'Yes. We can either implement technical fixes in the codebase or write clear, reproducible tickets for your engineers.',
      },
    ],
  },
  {
    slug: 'ppc-google-ads',
    title: 'PPC / Google Ads',
    summary:
      'Structured Google Ads search and performance campaigns focused on qualified leads and transparent spend.',
    featured: true,
    icon: 'megaphone',
    whoItsFor:
      'Businesses ready to capture high-intent search demand without wasting budget on broad, unmeasured clicks.',
    whatsIncluded: [
      'Account structure and keyword research focused on commercial intent and negative keyword lists',
      'Ad copywriting, responsive search ads, and relevant ad extensions',
      'Conversion tracking setup via Google Tag Manager and GA4 (forms, calls, key actions)', // CONFIRM: Confirm GTM/GA4 conversion tracking scope
      'Landing-page review to align ad messaging with what visitors see after clicking',
      'Ongoing bid, budget, and search-term hygiene',
    ],
    deliverables: [
      'Campaign and ad-group architecture inside your own Google Ads account',
      'Negative keyword and exclusion lists',
      'Verified conversion tracking and attribution setup',
      'Monthly spend, click, conversion, and cost-per-lead report',
    ],
    process: [
      {
        step: 'Account & Offer Audit',
        detail:
          'We review historical campaign data, margins, target locations, and landing pages before spending.',
      },
      {
        step: 'Tracking & Build',
        detail:
          'Conversion events are tested first, then tightly themed campaigns and negative keywords are configured.',
      },
      {
        step: 'Search-Term Pruning',
        detail: 'We review actual search terms regularly to cut wasted spend and refine ad copy.',
      },
      {
        step: 'Reporting & Scaling',
        detail:
          'Budget shifts toward campaigns producing qualified enquiries, with clear monthly summaries.',
      },
    ],
    tools: ['Google Ads', 'Google Tag Manager', 'Google Analytics 4', 'Looker Studio'], // CONFIRM: Confirm PPC tooling
    faqs: [
      {
        question: 'Is ad spend included in your management fee?',
        answer:
          'No. You pay Google directly from your own billing account so you keep 100% visibility and ownership of your data.', // CONFIRM: Confirm direct ad-spend billing model
      },
      {
        question: 'Do you require long-term ad contracts?',
        answer: 'No. Management retainers run monthly with a standard 30-day notice period.', // CONFIRM: Confirm 30-day notice period
      },
    ],
  },
  {
    slug: 'social-media-marketing',
    title: 'Social Media Marketing',
    summary:
      'Consistent organic and paid social campaigns tailored to the platforms where your buyers actually pay attention.',
    featured: false,
    icon: 'share',
    whoItsFor:
      'Brands that want a reliable, consistent presence on LinkedIn, Instagram, or Meta without generic filler posts.',
    whatsIncluded: [
      'Channel selection and content calendar aligned with your offers and sales cycle',
      'Post copywriting, visual direction, and scheduling',
      'Paid social campaign setup and audience testing (Meta / LinkedIn Ads)', // CONFIRM: Confirm supported paid social platforms
      'Community comment/inbox triage guidelines and monthly performance review',
    ],
    deliverables: [
      'Monthly content calendar for approval before publishing',
      'Published posts and ad creatives across agreed channels',
      'Audience and conversion tracking setup for paid campaigns',
      'Monthly engagement, reach, and lead/traffic report',
    ],
    process: [
      {
        step: 'Channel & Audience Fit',
        detail:
          'We focus on the 1–2 platforms that fit your buyers rather than spreading effort thinly everywhere.',
      },
      {
        step: 'Calendar & Creative',
        detail:
          'Posts and campaign creatives are batched and shared in advance for straightforward sign-off.',
      },
      {
        step: 'Publish & Monitor',
        detail:
          'Scheduled posts go live consistently and paid ad sets are monitored for cost and relevance.',
      },
      {
        step: 'Review & Adjust',
        detail:
          'Monthly reporting highlights which topics and formats drove real site visits or enquiries.',
      },
    ],
    tools: ['Meta Ads Manager', 'LinkedIn Campaign Manager', 'Google Analytics 4', 'Figma'], // CONFIRM: Confirm social media tools
    faqs: [
      {
        question: 'Do we approve posts before they go live?',
        answer:
          'Yes. You review and approve each scheduled batch in a shared calendar before anything is published.',
      },
    ],
  },
  {
    slug: 'content-marketing',
    title: 'Content Marketing',
    summary:
      'Clear, researched articles, service pages, and guides written for human readers and search intent.',
    featured: false,
    icon: 'file-text',
    whoItsFor:
      'Teams that need accurate, plain-spoken website copy, educational articles, and product documentation.',
    whatsIncluded: [
      'Topic and keyword planning tied to real customer questions',
      'Long-form blog articles, comparison guides, and landing-page copy',
      'Rewriting and restructuring of existing pages for clarity',
      'SEO-ready headings, meta descriptions, and internal link suggestions',
    ],
    deliverables: [
      'Editorial topic plan with target search intent',
      'Edited, fact-checked drafts delivered in shared docs or CMS-ready format',
      'Metadata and internal-linking checklist for each piece',
    ],
    process: [
      {
        step: 'Brief & Subject Input',
        detail:
          'We gather product details, customer questions, and tone guidelines from your team.',
      },
      {
        step: 'Outline & Draft',
        detail:
          'Each piece starts with a clear outline before full drafting so structure is agreed early.',
      },
      {
        step: 'Review & Revise',
        detail: 'Your team reviews for domain accuracy and we incorporate edits cleanly.',
      },
      {
        step: 'Publish & Track',
        detail: 'Articles are formatted for the web and tracked in Search Console over time.',
      },
    ],
    tools: ['Google Docs', 'Google Search Console', 'Notion', 'Markdown / MDX'], // CONFIRM: Confirm content workflow tools
    faqs: [
      {
        question: 'How do you write accurately about technical or niche industries?',
        answer:
          'We work from short interviews, your existing documentation, and subject-matter review so claims are never guessed.',
      },
    ],
  },
  {
    slug: 'virtual-assistant-services',
    title: 'Virtual Assistant Services',
    summary:
      'Dependable day-to-day administrative, inbox, scheduling, and operational support for founders and teams.',
    featured: false,
    icon: 'headphones',
    whoItsFor:
      'Founders, executives, and small teams spending too much time on routine coordination, inbox triage, and data upkeep.',
    whatsIncluded: [
      'Inbox triage, calendar coordination, and meeting follow-up notes',
      'CRM updates, spreadsheet maintenance, and routine data entry',
      'Vendor research, travel or event coordination, and document formatting',
      'Documented standard operating procedures (SOPs) as workflows are handed over',
    ],
    deliverables: [
      'Dedicated recurring support hours aligned to your working window', // CONFIRM: Confirm dedicated vs shared VA hours model
      'Written SOPs for repeatable tasks',
      'Concise daily or weekly task completion summaries',
    ],
    process: [
      {
        step: 'Task Audit',
        detail: 'We list recurring weekly tasks, required tools, and clear escalation rules.',
      },
      {
        step: 'Secure Onboarding',
        detail: 'Least-privilege access and checklists are set up before day-to-day work begins.',
      },
      {
        step: 'Daily Execution',
        detail:
          'Tasks are handled on an agreed cadence with updates in your preferred task board or email.',
      },
    ],
    tools: ['Google Workspace', 'Microsoft 365', 'Slack', 'Notion', 'Asana / Trello'], // CONFIRM: Confirm supported VA tools
    faqs: [
      {
        question: 'How are tasks assigned and tracked?',
        answer:
          'Inside your existing project tool or a shared task board, with concise written updates by email or chat.',
      },
    ],
  },
];

export const featuredServices = services.filter((service) => service.featured);
export const additionalServices = services.filter((service) => !service.featured);

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return services.find((service) => service.slug === slug);
}
