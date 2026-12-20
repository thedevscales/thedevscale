import type { HomeContent } from '@/content/home';
import styles from './Commitments.module.scss';

export function Commitments({ data }: { data: HomeContent['commitments'] }) {
  return (
    <section className="section section--tint" aria-labelledby="commitments-heading">
      <div className="container">
        <header className="section-head section-head--center">
          <p className="eyebrow">{data.eyebrow}</p>
          <h2 id="commitments-heading">{data.heading}</h2>
          <p>{data.intro}</p>
        </header>

        <ul className={styles.commitments__grid}>
          {data.items.map((item) => (
            <li key={item.title} className={styles.commitments__card}>
              <h3 className={styles.commitments__title}>{item.title}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
