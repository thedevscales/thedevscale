import Image from 'next/image';
import Link from 'next/link';
import { ArrowIcon, CheckIcon } from '@/components/ui/ArrowIcon';
import type { HomeContent } from '@/content/home';
import { services } from '@/content/services';
import styles from './SelectedWork.module.scss';

interface SelectedWorkProps {
  data: HomeContent['selectedWork'];
}

export function SelectedWork({ data }: SelectedWorkProps) {
  if (data.items.length === 0) {
    return null;
  }

  const titleBySlug = new Map(services.map((s) => [s.slug, s.title]));

  return (
    <section className="section section--cream" aria-labelledby="selected-work-heading">
      <div className="container">
        <header className="section-head section-head--split">
          <div>
            <p className="eyebrow">{data.eyebrow}</p>
            <h2 id="selected-work-heading">{data.heading}</h2>
          </div>
          <p>{data.intro}</p>
        </header>

        <ol className={styles.work__list}>
          {data.items.map((project, index) => {
            const [desktop, mobile] = project.screenshots;
            const href = `/portfolio/${project.slug}`;

            return (
              <li
                key={project.slug}
                className={`${styles.work__row} ${index % 2 === 1 ? styles['work__row--flip'] : ''}`}
              >
                <Link href={href} className={styles.work__media} tabIndex={-1} aria-hidden="true">
                  {desktop && (
                    <div className={`frame-browser ${styles.work__desktop}`}>
                      <div className="frame-browser__bar">
                        <span />
                        <span />
                        <span />
                      </div>
                      <Image
                        src={desktop.src}
                        alt=""
                        width={desktop.width}
                        height={desktop.height}
                        sizes="(max-width: 1024px) 92vw, 620px"
                      />
                    </div>
                  )}
                  {mobile && (
                    <div className={`frame-phone ${styles.work__mobile}`}>
                      <Image
                        src={mobile.src}
                        alt=""
                        width={mobile.width}
                        height={mobile.height}
                        sizes="(max-width: 1024px) 28vw, 150px"
                      />
                    </div>
                  )}
                </Link>

                <div className={styles.work__copy}>
                  <div className={styles.work__meta}>
                    <span className={styles.work__badge}>
                      {project.type === 'client' ? 'Client project' : 'Concept build'}
                    </span>
                    <span>{project.clientIndustry}</span>
                  </div>
                  <h3 className={styles.work__title}>
                    <Link href={href} className={styles['work__title-link']}>
                      {project.title}
                    </Link>
                  </h3>
                  <p className={styles.work__summary}>{project.summary}</p>
                  <ul className={styles.work__points}>
                    {project.approach.slice(0, 2).map((point) => (
                      <li key={point}>
                        <span className={styles.work__tick}>
                          <CheckIcon size={12} />
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>
                  <div className={styles.work__footer}>
                    <ul className={styles.work__services} aria-label="Services delivered">
                      {project.services.map((slug) => (
                        <li key={slug}>{titleBySlug.get(slug) ?? slug}</li>
                      ))}
                    </ul>
                    <Link href={href} className="text-link">
                      Read the case study <ArrowIcon />
                    </Link>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        <div className={styles['work__view-all']}>
          <Link href={data.viewAllHref} className="btn btn--primary">
            {data.viewAllLabel}
            <ArrowIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}
