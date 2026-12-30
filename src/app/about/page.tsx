import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { getVisibleTeamMembers } from '@/content/team';
import styles from './AboutPage.module.scss';

export const metadata: Metadata = {
  title: 'About Us: A Remote Digital Marketing & Web Team',
  description: `Learn about ${siteConfig.name} — how we work, what we do, what we don't do, and how to reach our team.`,
  alternates: { canonical: '/about' },
  openGraph: {
    images: [siteConfig.ogImage],
    url: `${siteConfig.url}/about`,
    title: `About ${siteConfig.name}: A Remote Digital Marketing & Web Team`,
    description: `Learn about ${siteConfig.name} — how we work, what we do, what we don't do, and how to reach our team.`,
  },
};

const OPERATING_PRINCIPLES = [
  {
    label: 'Direct access',
    detail: 'You communicate directly with the people designing, building, and managing your work.',
  },
  {
    label: 'Full ownership',
    detail: 'Source code, repositories, domains, and ad accounts stay under your business name.',
  },
  {
    label: 'Global time zones',
    detail: 'Working remotely with clients worldwide across overlapping call windows.',
  },
  {
    label: 'Transparent reporting',
    detail: 'Weekly staging links, Search Console trends, and plain-English progress summaries.',
  },
] as const;

const WHAT_WE_DO = [
  'Scope every project in plain English with fixed milestones before work begins.',
  'Build fast, accessible websites and web applications without template bloat.',
  'Share live staging links, drafts, and tracked deliverables every week.',
  'Report real Search Console, analytics, and ad-spend figures from your own accounts.',
] as const;

const WHAT_WE_DONT_DO = [
  'We don’t guarantee first-page Google rankings or overnight traffic spikes.',
  'We don’t lock clients into long-term retainers or withhold code, domains, or ad accounts.',
  'We don’t pad reports with vanity impressions disconnected from real enquiries.',
  'We don’t invent client names, testimonials, metrics, or badges we haven’t earned.',
] as const;

const ENGAGEMENT_STEPS = [
  {
    number: '01',
    title: 'Discovery',
    detail: 'We review your current setup, goals, and constraints before recommending a scope.',
  },
  {
    number: '02',
    title: 'Written Scope',
    detail: 'You approve clear deliverables, milestone dates, and responsibilities on both sides.',
  },
  {
    number: '03',
    title: 'Weekly Delivery',
    detail: 'Work ships in reviewable increments so you can test real pages and drafts early.',
  },
  {
    number: '04',
    title: 'Clean Handover',
    detail: 'At launch or monthly close, you receive full documentation and account access.',
  },
] as const;

export default function AboutPage() {
  const visibleTeam = getVisibleTeamMembers();

  return (
    <div className={styles.about}>
      {/* 1. Hero */}
      <section className={styles.about__hero} aria-labelledby="about-heading">
        <div className={styles.about__inner}>
          <div className={styles['about__hero-grid']}>
            <div className={styles['about__hero-copy']}>
              <p className={styles.about__eyebrow}>About {siteConfig.name}</p>
              <h1 id="about-heading" className={styles.about__title}>
                Built for businesses that want clear work, not agency theatre.
              </h1>
              <p className={styles.about__intro}>
                {siteConfig.name} designs and builds websites, improves search visibility, manages
                paid campaigns, and provides day-to-day operational support for businesses
                worldwide.
              </p>
              <div className={styles['about__hero-actions']}>
                <Link href="/contact" className={styles['about__btn-primary']}>
                  Start a Conversation
                </Link>
                <Link href="/services" className={styles['about__btn-secondary']}>
                  Explore Services
                </Link>
              </div>
            </div>

            <aside className={styles.about__card} aria-label="How we operate">
              <h2 className={styles['about__card-heading']}>How we operate</h2>
              <dl className={styles['about__card-list']}>
                {OPERATING_PRINCIPLES.map((item) => (
                  <div key={item.label} className={styles['about__card-item']}>
                    <dt className={styles['about__card-term']}>{item.label}</dt>
                    <dd className={styles['about__card-desc']}>{item.detail}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </div>
      </section>

      {/* 2. Story */}
      <section className={styles.about__section} aria-labelledby="story-heading">
        <div className={styles.about__inner}>
          <div className={styles['about__story-grid']}>
            <div className={styles['about__story-aside']}>
              <p className={styles.about__eyebrow}>Our Story</p>
              <h2 id="story-heading" className={styles.about__heading}>
                Why we work the way we do
              </h2>
              <blockquote className={styles.about__callout}>
                Good digital work should be easy to inspect, easy to own, and easy to explain.
              </blockquote>
            </div>

            <div className={styles['about__story-body']}>
              <p className={styles.about__text}>
                We started {siteConfig.name} after seeing too many small and mid-sized businesses
                pay for bloated website templates, opaque marketing retainers, and monthly PDFs
                filled with numbers that didn&apos;t explain what actually improved.
              </p>
              <p className={styles.about__text}>
                Instead of adding layers of account managers between you and the work, we keep
                communication direct. Whether we are building a custom Next.js storefront, auditing
                crawl errors in Search Console, or managing day-to-day operations, you know who is
                responsible for each deliverable.
              </p>
              <p className={styles.about__text}>
                We operate remotely and work with clients worldwide. Calls are scheduled across
                overlapping time zones, and decisions are documented in writing so projects keep
                moving without unnecessary meetings.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. What we do & don't do */}
      <section
        className={`${styles.about__section} ${styles['about__section--alt']}`}
        aria-labelledby="principles-heading"
      >
        <div className={styles.about__inner}>
          <header className={styles['about__section-header']}>
            <p className={styles.about__eyebrow}>Standards</p>
            <h2 id="principles-heading" className={styles.about__heading}>
              What you can expect from us
            </h2>
          </header>

          <div className={styles.about__columns}>
            <div className={`${styles.about__panel} ${styles['about__panel--do']}`}>
              <h3 className={styles['about__panel-title']}>What we do</h3>
              <ul className={styles.about__list}>
                {WHAT_WE_DO.map((item) => (
                  <li key={item} className={styles['about__list-item']}>
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.25"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className={styles['about__icon-do']}
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={`${styles.about__panel} ${styles['about__panel--dont']}`}>
              <h3 className={styles['about__panel-title']}>What we don&apos;t do</h3>
              <ul className={styles.about__list}>
                {WHAT_WE_DONT_DO.map((item) => (
                  <li key={item} className={styles['about__list-item']}>
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.25"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className={styles['about__icon-dont']}
                    >
                      <path d="M18 6 6 18" />
                      <path d="m6 6 12 12" />
                    </svg>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Engagement cadence */}
      <section className={styles.about__section} aria-labelledby="cadence-heading">
        <div className={styles.about__inner}>
          <header className={styles['about__section-header']}>
            <p className={styles.about__eyebrow}>Workflow</p>
            <h2 id="cadence-heading" className={styles.about__heading}>
              How every engagement runs
            </h2>
          </header>

          <ol className={styles.about__steps}>
            {ENGAGEMENT_STEPS.map((step) => (
              <li key={step.number} className={styles.about__step}>
                <span className={styles['about__step-num']} aria-hidden="true">
                  {step.number}
                </span>
                <h3 className={styles['about__step-title']}>{step.title}</h3>
                <p className={styles['about__step-detail']}>{step.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. Founder & team (hidden when no members have photos) */}
      {visibleTeam.length > 0 && (
        <section
          className={`${styles.about__section} ${styles['about__section--alt']}`}
          aria-labelledby="team-heading"
        >
          <div className={styles.about__inner}>
            <header className={styles['about__section-header']}>
              <p className={styles.about__eyebrow}>People</p>
              <h2 id="team-heading" className={styles.about__heading}>
                Founder &amp; team
              </h2>
            </header>

            <ul className={styles['about__team-grid']}>
              {visibleTeam.map((member) => (
                <li key={member.id} className={styles['about__team-card']}>
                  {member.photo && (
                    <Image
                      src={member.photo}
                      alt={member.name}
                      width={320}
                      height={320}
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className={styles['about__team-photo']}
                    />
                  )}
                  <div className={styles['about__team-body']}>
                    <h3 className={styles['about__team-name']}>{member.name}</h3>
                    <p className={styles['about__team-role']}>{member.role}</p>
                    {member.linkedin && (
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles['about__team-link']}
                      >
                        LinkedIn profile
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* 6. CTA Band */}
      <section className={styles.about__cta}>
        <div className={styles.about__inner}>
          <div className={styles['about__cta-box']}>
            <div>
              <h2 className={styles['about__cta-title']}>Want to discuss a project?</h2>
              <p className={styles['about__cta-text']}>
                Email{' '}
                <a href={`mailto:${siteConfig.email}`} className={styles['about__cta-email']}>
                  {siteConfig.email}
                </a>{' '}
                or send a short brief on our contact page.
              </p>
            </div>
            <Link href="/contact" className={styles['about__cta-btn']}>
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
