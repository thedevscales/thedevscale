import type { Metadata } from 'next';
import Link from 'next/link';
import { CtaBand } from '@/components/home/CtaBand';
import { ServiceIcon } from '@/components/icons/ServiceIcon';
import { JsonLd } from '@/components/seo/JsonLd';
import { ArrowIcon, CheckIcon } from '@/components/ui/ArrowIcon';
import { siteConfig } from '@/config/site';
import { services } from '@/content/services';
import styles from './ServicesIndex.module.scss';

const title = 'Digital Marketing & Web Development Services';
const description =
  'Website development, SEO, Google Ads, social media, content marketing and virtual assistant services, scoped in writing and delivered by one remote team.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/services' },
  openGraph: {
    images: [siteConfig.ogImage],
    url: `${siteConfig.url}/services`,
    title: `${title} | ${siteConfig.name}`,
    description,
  },
  twitter: { title: `${title} | ${siteConfig.name}`, description },
};

const startingPoints = [
  {
    situation: 'Your website is slow, dated or hard to update',
    start: 'website-design-development',
  },
  {
    situation: 'You get traffic, but not from the searches that matter',
    start: 'seo',
  },
  {
    situation: 'You need enquiries this month, not in six months',
    start: 'ppc-google-ads',
  },
  {
    situation: 'Your social channels are quiet or inconsistent',
    start: 'social-media-marketing',
  },
  {
    situation: 'Your pages exist but do not explain why to choose you',
    start: 'content-marketing',
  },
  {
    situation: 'Admin and inbox work is eating your week',
    start: 'virtual-assistant-services',
  },
] as const;

export default function ServicesPage() {
  const titleBySlug = new Map(services.map((s) => [s.slug, s.title]));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: title,
    itemListElement: services.map((service, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: `${siteConfig.url}/services/${service.slug}`,
      name: service.title,
    })),
  };

  return (
    <div className={styles['services-page']}>
      <section className={styles['services-page__hero']}>
        <div className={`container ${styles['services-page__hero-inner']}`}>
          <p className="eyebrow">Services</p>
          <h1 className={styles['services-page__title']}>
            Digital marketing and web development services that work together
          </h1>
          <p className={styles['services-page__intro']}>
            Hire us for one service or combine them. Because the same team builds your site and runs
            your search and ad campaigns, nothing gets lost between vendors, and every result is
            reported from accounts you own.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="all-services">
        <div className="container">
          <h2 id="all-services" className="sr-only">
            All services
          </h2>
          <ul className={styles['services-page__list']}>
            {services.map((service, index) => (
              <li key={service.slug} className={styles['services-page__row']}>
                <div className={styles['services-page__row-head']}>
                  <span className={styles['services-page__num']} aria-hidden="true">
                    0{index + 1}
                  </span>
                  <span className={styles['services-page__icon']}>
                    <ServiceIcon name={service.icon} size={22} />
                  </span>
                </div>
                <div className={styles['services-page__row-main']}>
                  <h3 className={styles['services-page__card-title']}>
                    <Link href={`/services/${service.slug}`}>{service.title}</Link>
                  </h3>
                  <p className={styles['services-page__card-summary']}>{service.summary}</p>
                  <p className={styles['services-page__card-for']}>
                    <strong>Best for:</strong> {service.whoItsFor}
                  </p>
                </div>
                <div className={styles['services-page__row-side']}>
                  <ul className={styles['services-page__includes']}>
                    {service.whatsIncluded.slice(0, 3).map((item) => (
                      <li key={item}>
                        <CheckIcon size={14} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href={`/services/${service.slug}`} className="text-link">
                    Deliverables &amp; process <ArrowIcon size={14} />
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="where-to-start">
        <div className="container">
          <header className="section-head">
            <p className="eyebrow">Not sure where to start?</p>
            <h2 id="where-to-start">Match the problem to the service</h2>
            <p>
              Most clients come to us with a symptom, not a service name. Here is where we usually
              begin.
            </p>
          </header>
          <ul className={styles['services-page__starts']}>
            {startingPoints.map((point) => (
              <li key={point.start}>
                <Link href={`/services/${point.start}`} className={styles['services-page__start']}>
                  <span className={styles['services-page__situation']}>{point.situation}</span>
                  <span className={styles['services-page__start-cta']}>
                    Start with {titleBySlug.get(point.start)} <ArrowIcon size={14} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        data={{
          eyebrow: 'Free consultation',
          heading: 'Not sure which mix is right? Ask us.',
          body: 'Tell us your goals and budget range. We will recommend where to start, and say so if we are not the right fit.',
          primary: { label: 'Book a free 30-min call', href: siteConfig.calendlyUrl },
          secondary: { label: 'Send a project brief', href: '/contact' },
        }}
      />
      <JsonLd data={jsonLd} />
    </div>
  );
}
