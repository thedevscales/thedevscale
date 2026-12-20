import type { HomeContent } from '@/content/home';
import styles from './HowWeWork.module.scss';

interface HowWeWorkProps {
  data: HomeContent['process'];
}

export function HowWeWork({ data }: HowWeWorkProps) {
  return (
    <section
      className={`section section--dark ${styles.process}`}
      aria-labelledby="process-heading"
    >
      <div className="container">
        <header className="section-head">
          <p className="eyebrow">{data.eyebrow}</p>
          <h2 id="process-heading">{data.heading}</h2>
          <p>{data.intro}</p>
        </header>

        <ol className={styles.process__steps}>
          {data.steps.map((step) => (
            <li key={step.number} className={styles.process__step}>
              <span className={styles.process__number}>{step.number}</span>
              <h3 className={styles.process__title}>{step.title}</h3>
              <p className={styles.process__desc}>{step.description}</p>
              <p className={styles.process__output}>
                <span>You get</span> {step.output}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
