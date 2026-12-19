import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { getPublishedProjects } from '@/content/projects';
import { getServiceBySlug } from '@/content/services';
import styles from './Portfolio.module.scss';

export const metadata: Metadata = {
  title: 'Portfolio',
  description: `Case studies and concept projects by ${siteConfig.name}.`,
  alternates: { canonical: '/portfolio' },
  openGraph: {
    url: `${siteConfig.url}/portfolio`,
    title: `Portfolio | ${siteConfig.name}`,
    description: `Case studies and concept projects by ${siteConfig.name}.`,
    images: [{ url: siteConfig.logos.worded, width: 1661, height: 232, alt: siteConfig.name }],
  },
};

export default function PortfolioPage() {
  const publishedProjects = getPublishedProjects();

  return (
    <div className={styles.portfolio}>
      <section className={styles.portfolio__hero}>
        <div className={styles.portfolio__inner}>
          <p className={styles.portfolio__eyebrow}>Portfolio</p>
          <h1 className={styles.portfolio__title}>
            {publishedProjects.length === 0 ? "We're adding our first projects" : 'Selected work'}
          </h1>

          {publishedProjects.length === 0 ? (
            <div className={styles.portfolio__empty}>
              <p className={styles['portfolio__empty-text']}>
                We only publish client case studies with explicit permission and verifiable
                outcomes, alongside clearly labelled concept builds. As we finalise our first public
                write-ups, you can email{' '}
                <a href={`mailto:${siteConfig.email}`} className={styles['portfolio__empty-link']}>
                  {siteConfig.email}
                </a>{' '}
                or get in touch to discuss your project.
              </p>
              <Link href="/contact" className={styles.portfolio__cta}>
                Start a Conversation
              </Link>
            </div>
          ) : (
            <p className={styles.portfolio__intro}>
              Client engagements published with permission and self-initiated concept builds.
            </p>
          )}
        </div>
      </section>

      {publishedProjects.length > 0 && (
        <section className={styles.portfolio__section} aria-label="Published projects">
          <div className={styles.portfolio__inner}>
            <ul className={styles.portfolio__grid}>
              {publishedProjects.map((project) => {
                const leadScreenshot = project.screenshots[0];

                return (
                  <li key={project.slug} className={styles.portfolio__card}>
                    {leadScreenshot && (
                      <div className={styles['portfolio__browser-frame']}>
                        <div className={styles['portfolio__browser-bar']} aria-hidden="true">
                          <span className={styles['portfolio__browser-dot']} />
                          <span className={styles['portfolio__browser-dot']} />
                          <span className={styles['portfolio__browser-dot']} />
                        </div>
                        <Image
                          src={leadScreenshot.src}
                          alt={leadScreenshot.alt}
                          width={leadScreenshot.width}
                          height={leadScreenshot.height}
                          loading="lazy"
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className={styles['portfolio__browser-img']}
                        />
                      </div>
                    )}

                    <div className={styles['portfolio__card-body']}>
                      <div className={styles['portfolio__card-meta']}>
                        {project.type === 'concept' ? (
                          <span className={styles['portfolio__concept-badge']}>
                            Concept project
                          </span>
                        ) : (
                          <span className={styles['portfolio__industry-badge']}>
                            {project.clientIndustry}
                          </span>
                        )}
                      </div>

                      <h2 className={styles['portfolio__card-title']}>
                        <Link
                          href={`/portfolio/${project.slug}`}
                          className={styles['portfolio__card-link']}
                        >
                          {project.title}
                        </Link>
                      </h2>

                      <p className={styles['portfolio__card-summary']}>{project.summary}</p>

                      {project.services.length > 0 && (
                        <ul className={styles['portfolio__card-tags']}>
                          {project.services.map((slug) => {
                            const service = getServiceBySlug(slug);
                            return (
                              <li key={slug} className={styles['portfolio__card-tag']}>
                                {service ? service.title : slug}
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}
    </div>
  );
}
