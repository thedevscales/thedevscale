import Link from 'next/link';
import { ServiceIcon } from '@/components/icons/ServiceIcon';
import type { HomeContent } from '@/content/home';
import styles from './ServicesOverview.module.scss';

interface ServicesOverviewProps {
  data: HomeContent['services'];
}

export function ServicesOverview({ data }: ServicesOverviewProps) {
  return (
    <section className={styles.services} aria-labelledby="services-heading">
      <div className={styles.services__inner}>
        <header className={styles.services__header}>
          <p className={styles.services__eyebrow}>{data.eyebrow}</p>
          <h2 id="services-heading" className={styles.services__heading}>
            {data.heading}
          </h2>
          <p className={styles.services__intro}>{data.intro}</p>
        </header>

        <ul className={styles['services__featured-grid']}>
          {data.featured.map((item) => (
            <li key={item.slug} className={styles['services__featured-card']}>
              <div className={styles.services__icon}>
                <ServiceIcon name={item.icon} size={24} />
              </div>
              <h3 className={styles['services__featured-title']}>{item.title}</h3>
              <p className={styles['services__featured-desc']}>{item.summary}</p>
              <Link href={`/services/${item.slug}`} className={styles.services__link}>
                <span>Explore {item.title}</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </Link>
            </li>
          ))}
        </ul>

        {data.additional.length > 0 && (
          <div className={styles.services__more}>
            <h3 className={styles['services__more-heading']}>{data.moreHeading}</h3>
            <ul className={styles['services__more-grid']}>
              {data.additional.map((item) => (
                <li key={item.slug} className={styles['services__more-card']}>
                  <div className={styles['services__icon-sm']}>
                    <ServiceIcon name={item.icon} size={20} />
                  </div>
                  <h4 className={styles['services__more-title']}>{item.title}</h4>
                  <p className={styles['services__more-desc']}>{item.summary}</p>
                  <Link href={`/services/${item.slug}`} className={styles.services__link}>
                    <span>Explore {item.title}</span>
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
