import Link from 'next/link';
import type { HomeContent } from '@/content/home';
import styles from './CtaBand.module.scss';

interface CtaBandProps {
  data: HomeContent['ctaBand'];
}

export function CtaBand({ data }: CtaBandProps) {
  return (
    <section className={styles['cta-band']} aria-labelledby="cta-band-heading">
      <div className={styles['cta-band__inner']}>
        <div className={styles['cta-band__content']}>
          <h2 id="cta-band-heading" className={styles['cta-band__heading']}>
            {data.heading}
          </h2>
          <p className={styles['cta-band__body']}>{data.body}</p>
        </div>

        <Link href={data.buttonHref} className={styles['cta-band__button']}>
          {data.buttonLabel}
        </Link>
      </div>
    </section>
  );
}
