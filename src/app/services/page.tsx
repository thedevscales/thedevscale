import type { Metadata } from 'next';
import Link from 'next/link';
import { ServiceIcon } from '@/components/icons/ServiceIcon';
import { siteConfig } from '@/config/site';
import { additionalServices, featuredServices } from '@/content/services';
import styles from './ServicesIndex.module.scss';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Website design & development, SEO, PPC / Google Ads, social media marketing, content marketing, and virtual assistant services for businesses worldwide.',
  alternates: { canonical: '/services' },
  openGraph: {
    url: `${siteConfig.url}/services`,
    title: `Services | ${siteConfig.name}`,
    description:
      'Website design & development, SEO, PPC / Google Ads, social media marketing, content marketing, and virtual assistant services for businesses worldwide.',
    images: [{ url: siteConfig.logos.worded, width: 1661, height: 232, alt: siteConfig.name }],
  },
};

export default function ServicesPage() {
  return (
    <div className={styles['services-page']}>
      <section className={styles['services-page__hero']}>
        <div className={styles['services-page__inner']}>
          <p className={styles['services-page__eyebrow']}>Services</p>
          <h1 className={styles['services-page__title']}>
            Digital delivery and operational support for growing businesses
          </h1>
          <p className={styles['services-page__intro']}>
            Work with us on a single project or combine development, search, marketing, and ongoing
            support. We work with clients worldwide.
          </p>
        </div>
      </section>

      <section className={styles['services-page__section']} aria-labelledby="featured-services">
        <div className={styles['services-page__inner']}>
          <h2 id="featured-services" className={styles['services-page__section-title']}>
            Core Services
          </h2>

          <ul className={styles['services-page__grid']}>
            {featuredServices.map((service) => (
              <li key={service.slug} className={styles['services-page__card']}>
                <div className={styles['services-page__icon']}>
                  <ServiceIcon name={service.icon} size={22} />
                </div>
                <h3 className={styles['services-page__card-title']}>{service.title}</h3>
                <p className={styles['services-page__card-summary']}>{service.summary}</p>
                <p className={styles['services-page__card-for']}>
                  <strong>Best for:</strong> {service.whoItsFor}
                </p>
                <Link
                  href={`/services/${service.slug}`}
                  className={styles['services-page__card-link']}
                >
                  View deliverables &amp; process
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className={`${styles['services-page__section']} ${styles['services-page__section--alt']}`}
        aria-labelledby="more-services"
      >
        <div className={styles['services-page__inner']}>
          <h2 id="more-services" className={styles['services-page__section-title']}>
            More ways we can help
          </h2>

          <ul className={styles['services-page__grid-compact']}>
            {additionalServices.map((service) => (
              <li key={service.slug} className={styles['services-page__card']}>
                <div className={styles['services-page__icon']}>
                  <ServiceIcon name={service.icon} size={20} />
                </div>
                <h3 className={styles['services-page__card-title']}>{service.title}</h3>
                <p className={styles['services-page__card-summary']}>{service.summary}</p>
                <Link
                  href={`/services/${service.slug}`}
                  className={styles['services-page__card-link']}
                >
                  View deliverables &amp; process
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
