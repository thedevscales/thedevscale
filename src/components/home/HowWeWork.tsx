import type { HomeContent } from '@/content/home';
import styles from './HowWeWork.module.scss';

interface HowWeWorkProps {
  data: HomeContent['process'];
}

export function HowWeWork({ data }: HowWeWorkProps) {
  return (
    <section className={styles.process} aria-labelledby="process-heading">
      <div className={styles.process__inner}>
        <header className={styles.process__header}>
          <p className={styles.process__eyebrow}>{data.eyebrow}</p>
          <h2 id="process-heading" className={styles.process__heading}>
            {data.heading}
          </h2>
          <p className={styles.process__intro}>{data.intro}</p>
        </header>

        <ol className={styles.process__steps}>
          {data.steps.map((step) => (
            <li key={step.number} className={styles.process__step}>
              <span className={styles.process__number} aria-hidden="true">
                {step.number}
              </span>
              <h3 className={styles.process__title}>{step.title}</h3>
              <p className={styles.process__desc}>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
