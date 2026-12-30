import Link from 'next/link';
import { ServiceIcon } from '@/components/icons/ServiceIcon';
import { ArrowIcon } from '@/components/ui/ArrowIcon';
import type { HomeContent } from '@/content/home';
import styles from './ServicesOverview.module.scss';

interface ServicesOverviewProps {
  data: HomeContent['services'];
}

export function ServicesOverview({ data }: ServicesOverviewProps) {
  return (
    <section className="section section--tint" aria-labelledby="services-heading">
      <div className="container">
        <header className="section-head section-head--split">
          <div>
            <p className="eyebrow">{data.eyebrow}</p>
            <h2 id="services-heading">{data.heading}</h2>
          </div>
          <p>{data.intro}</p>
        </header>

        <ul className={styles.services__grid}>
          {data.items.map((service, index) => (
            <li
              key={service.slug}
              className={`${styles.services__card} ${index < 2 ? styles['services__card--wide'] : ''}`}
            >
              <div className={styles['services__card-top']}>
                <span className={styles.services__icon}>
                  <ServiceIcon name={service.icon} size={22} />
                </span>
                <span className={styles.services__index} aria-hidden="true">
                  0{index + 1}
                </span>
              </div>
              <h3 className={styles.services__title}>
                <Link href={`/services/${service.slug}`} className={styles.services__link}>
                  {service.title}
                </Link>
              </h3>
              <p className={styles.services__summary}>{service.summary}</p>
              <ul className={styles.services__includes}>
                {service.deliverables.slice(0, index < 2 ? 3 : 2).map((item) => (
                  <li key={item}>{item.replace(/\s*\(.*?\)\s*$/, '')}</li>
                ))}
              </ul>
              <span className={styles.services__more} aria-hidden="true">
                Learn more <ArrowIcon size={14} />
              </span>
            </li>
          ))}
        </ul>

        <div className={styles.services__footer}>
          <Link href={data.allHref} className="btn btn--outline">
            {data.allLabel}
            <ArrowIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}
