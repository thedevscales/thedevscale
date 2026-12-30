import Link from 'next/link';
import { ServiceBadge } from '@/components/icons/ServiceBadge';
import type { HomeContent } from '@/content/home';
import { services } from '@/content/services';
import styles from './Approach.module.scss';

export function Approach({ data }: { data: HomeContent['approach'] }) {
  const bySlug = new Map(services.map((s) => [s.slug, s]));

  return (
    <section className="section" aria-labelledby="approach-heading">
      <div className="container">
        <div className={styles.approach__layout}>
          <header className={styles.approach__head}>
            <p className="eyebrow">{data.eyebrow}</p>
            <h2 id="approach-heading">{data.heading}</h2>
            <p className={styles.approach__intro}>{data.intro}</p>
          </header>

          <ol className={styles.approach__pillars}>
            {data.pillars.map((pillar) => (
              <li key={pillar.title} className={styles.approach__pillar}>
                <p className={styles.approach__kicker}>{pillar.kicker}</p>
                <h3 className={styles.approach__title}>{pillar.title}</h3>
                <p className={styles.approach__body}>{pillar.body}</p>
                <ul className={styles.approach__links} aria-label="Related services">
                  {pillar.serviceSlugs.map((slug) => (
                    <li key={slug}>
                      <Link href={`/services/${slug}`} className={styles.approach__chip}>
                        {bySlug.get(slug) && (
                          <ServiceBadge name={bySlug.get(slug)!.icon} size="xs" />
                        )}
                        {bySlug.get(slug)?.title ?? slug}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
