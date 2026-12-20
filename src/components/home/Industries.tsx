import Link from 'next/link';
import { ArrowIcon } from '@/components/ui/ArrowIcon';
import type { HomeContent } from '@/content/home';
import styles from './Industries.module.scss';

export function Industries({ data }: { data: HomeContent['industries'] }) {
  return (
    <section className="section" aria-labelledby="industries-heading">
      <div className="container">
        <header className="section-head">
          <p className="eyebrow">{data.eyebrow}</p>
          <h2 id="industries-heading">{data.heading}</h2>
          <p>{data.intro}</p>
        </header>

        <ul className={styles.industries__grid}>
          {data.items.map((industry, index) => (
            <li key={industry.name} className={styles.industries__card}>
              <span className={styles.industries__num}>{String(index + 1).padStart(2, '0')}</span>
              <h3 className={styles.industries__name}>{industry.name}</h3>
              <p className={styles.industries__need}>{industry.need}</p>
              {industry.proofHref && (
                <Link href={industry.proofHref} className={`text-link ${styles.industries__link}`}>
                  See the work <ArrowIcon size={14} />
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
