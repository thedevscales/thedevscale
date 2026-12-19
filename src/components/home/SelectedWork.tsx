import Image from 'next/image';
import Link from 'next/link';
import type { HomeContent } from '@/content/home';
import styles from './SelectedWork.module.scss';

interface SelectedWorkProps {
  data: HomeContent['selectedWork'];
}

export function SelectedWork({ data }: SelectedWorkProps) {
  if (data.items.length === 0) {
    return null;
  }

  return (
    <section className={styles.work} aria-labelledby="selected-work-heading">
      <div className={styles.work__inner}>
        <header className={styles.work__header}>
          <div className={styles['work__header-copy']}>
            <p className={styles.work__eyebrow}>{data.eyebrow}</p>
            <h2 id="selected-work-heading" className={styles.work__heading}>
              {data.heading}
            </h2>
          </div>

          <Link href={data.viewAllHref} className={styles['work__view-all']}>
            {data.viewAllLabel}
          </Link>
        </header>

        <ul className={styles.work__grid}>
          {data.items.map((project) => {
            const leadScreenshot = project.screenshots[0];

            return (
              <li key={project.slug} className={styles.work__card}>
                {leadScreenshot && (
                  <div className={styles.work__media}>
                    <Image
                      src={leadScreenshot.src}
                      alt={leadScreenshot.alt}
                      width={leadScreenshot.width}
                      height={leadScreenshot.height}
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className={styles['work__media-img']}
                    />
                  </div>
                )}

                <div className={styles.work__body}>
                  <span className={styles.work__kind}>
                    {project.type === 'concept' ? 'Concept project' : 'Client case study'}
                  </span>
                  <h3 className={styles.work__title}>
                    <Link href={`/portfolio/${project.slug}`} className={styles.work__link}>
                      {project.title}
                    </Link>
                  </h3>
                  <p className={styles.work__summary}>{project.summary}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
