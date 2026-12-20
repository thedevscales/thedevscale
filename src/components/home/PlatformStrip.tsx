import type { HomeContent } from '@/content/home';
import styles from './PlatformStrip.module.scss';

export function PlatformStrip({ data }: { data: HomeContent['platforms'] }) {
  return (
    <section className={styles.strip} aria-label={data.label}>
      <div className={styles.strip__inner}>
        <p className={styles.strip__label}>{data.label}</p>
        <ul className={styles.strip__list}>
          {data.items.map((item) => (
            <li key={item} className={styles.strip__item}>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
