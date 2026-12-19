import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { siteConfig } from '@/config/site';
import { getPublishedProjectBySlug, getPublishedProjects } from '@/content/projects';
import { getServiceBySlug } from '@/content/services';
import styles from './ProjectDetail.module.scss';

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getPublishedProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getPublishedProjectBySlug(slug);

  if (!project) {
    return { title: 'Project Not Found' };
  }

  const url = `${siteConfig.url}/portfolio/${project.slug}`;

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      url,
      title: `${project.title} | ${siteConfig.name}`,
      description: project.summary,
      images: [{ url: siteConfig.logos.worded, width: 1661, height: 232, alt: siteConfig.name }],
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getPublishedProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const isConcept = project.type === 'concept';
  const showResults = !isConcept && Boolean(project.results && project.results.length > 0);
  const showTestimonial =
    !isConcept && Boolean(project.testimonial && project.testimonial.sourceUrl.trim().length > 0);

  return (
    <div className={styles['project-detail']}>
      {/* Header */}
      <section className={styles['project-detail__hero']}>
        <div className={styles['project-detail__inner']}>
          <nav aria-label="Breadcrumb" className={styles['project-detail__breadcrumb']}>
            <Link href="/portfolio" className={styles['project-detail__back']}>
              &larr; All Projects
            </Link>
          </nav>

          {isConcept && (
            <div className={styles['project-detail__concept-banner']}>
              <span className={styles['project-detail__concept-badge']}>Concept project</span>
              <p className={styles['project-detail__concept-note']}>
                This is a self-initiated sample built to demonstrate structure, code quality, and
                interface design. It is not a client engagement.
              </p>
            </div>
          )}

          <h1 className={styles['project-detail__title']}>{project.title}</h1>
          <p className={styles['project-detail__summary']}>{project.summary}</p>
        </div>
      </section>

      {/* Browser-frame screenshot mockup(s) */}
      {project.screenshots.length > 0 && (
        <section
          className={styles['project-detail__media-section']}
          aria-label="Project screenshots"
        >
          <div className={styles['project-detail__inner']}>
            <div className={styles['project-detail__screenshots']}>
              {project.screenshots.map((shot) => {
                const isMobileShot = shot.height > shot.width;

                return (
                  <figure
                    key={shot.src}
                    className={`${styles['project-detail__browser-frame']} ${
                      isMobileShot ? styles['project-detail__browser-frame--mobile'] : ''
                    }`}
                  >
                    <div className={styles['project-detail__browser-bar']} aria-hidden="true">
                      <span className={styles['project-detail__browser-dot']} />
                      <span className={styles['project-detail__browser-dot']} />
                      <span className={styles['project-detail__browser-dot']} />
                      <span className={styles['project-detail__browser-url']}>
                        {isMobileShot ? `${project.title} (Mobile)` : project.title}
                      </span>
                    </div>
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      width={shot.width}
                      height={shot.height}
                      loading="lazy"
                      sizes={
                        isMobileShot
                          ? '(max-width: 640px) 100vw, 384px'
                          : '(max-width: 1200px) 100vw, 1200px'
                      }
                      className={styles['project-detail__browser-img']}
                    />
                    {shot.caption && (
                      <figcaption className={styles['project-detail__caption']}>
                        {shot.caption}
                      </figcaption>
                    )}
                  </figure>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Compact info strip */}
      <section className={styles['project-detail__strip']} aria-label="Project summary details">
        <div className={styles['project-detail__inner']}>
          <dl className={styles['project-detail__info-grid']}>
            <div className={styles['project-detail__info-item']}>
              <dt className={styles['project-detail__info-label']}>
                {isConcept ? 'Project type' : 'Client'}
              </dt>
              <dd className={styles['project-detail__info-value']}>
                {isConcept ? 'Concept project (self-initiated)' : (project.clientName ?? 'Client')}
              </dd>
            </div>

            <div className={styles['project-detail__info-item']}>
              <dt className={styles['project-detail__info-label']}>Industry</dt>
              <dd className={styles['project-detail__info-value']}>{project.clientIndustry}</dd>
            </div>

            <div className={styles['project-detail__info-item']}>
              <dt className={styles['project-detail__info-label']}>Services</dt>
              <dd className={styles['project-detail__info-value']}>
                {project.services
                  .map((serviceSlug) => getServiceBySlug(serviceSlug)?.title ?? serviceSlug)
                  .join(', ')}
              </dd>
            </div>

            {project.publishedAt && (
              <div className={styles['project-detail__info-item']}>
                <dt className={styles['project-detail__info-label']}>Published</dt>
                <dd className={styles['project-detail__info-value']}>{project.publishedAt}</dd>
              </div>
            )}
          </dl>
        </div>
      </section>

      {/* Narrative: Challenge, Approach, Deliverables */}
      <section className={styles['project-detail__narrative']}>
        <div className={styles['project-detail__inner']}>
          <div className={styles['project-detail__narrative-stack']}>
            <div className={styles['project-detail__block']}>
              <h2 className={styles['project-detail__heading']}>The challenge</h2>
              <p className={styles['project-detail__text']}>{project.challenge}</p>
            </div>

            <div className={styles['project-detail__block']}>
              <h2 className={styles['project-detail__heading']}>Our approach</h2>
              <ol className={styles['project-detail__list']}>
                {project.approach.map((step) => (
                  <li key={step} className={styles['project-detail__list-item']}>
                    {step}
                  </li>
                ))}
              </ol>
            </div>

            <div className={styles['project-detail__block']}>
              <h2 className={styles['project-detail__heading']}>Deliverables</h2>
              <ul className={styles['project-detail__list']}>
                {project.deliverables.map((item) => (
                  <li key={item} className={styles['project-detail__list-item']}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {showResults && project.results && (
              <div className={styles['project-detail__block']}>
                <h2 className={styles['project-detail__heading']}>Measured results</h2>
                <ul className={styles['project-detail__results']}>
                  {project.results.map((result) => (
                    <li key={result.metric} className={styles['project-detail__result-card']}>
                      <span className={styles['project-detail__result-metric']}>
                        {result.metric}
                      </span>
                      <div className={styles['project-detail__result-values']}>
                        <span>Before: {result.before}</span>
                        <span>After: {result.after}</span>
                      </div>
                      <p className={styles['project-detail__result-source']}>
                        Source: {result.source} ({result.dateRange})
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {showTestimonial && project.testimonial && (
              <div className={styles['project-detail__block']}>
                <h2 className={styles['project-detail__heading']}>Client feedback</h2>
                <blockquote className={styles['project-detail__testimonial']}>
                  <p className={styles['project-detail__quote']}>
                    &ldquo;{project.testimonial.quote}&rdquo;
                  </p>
                  <footer className={styles['project-detail__testimonial-meta']}>
                    <span>
                      {project.testimonial.personName}, {project.testimonial.role}
                    </span>
                    <a
                      href={project.testimonial.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles['project-detail__source-link']}
                    >
                      View original source
                    </a>
                  </footer>
                </blockquote>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles['project-detail__cta']}>
        <div className={styles['project-detail__inner']}>
          <div className={styles['project-detail__cta-box']}>
            <div>
              <h2 className={styles['project-detail__cta-title']}>Planning a similar project?</h2>
              <p className={styles['project-detail__cta-text']}>
                Email {siteConfig.email} or share your requirements on our contact page.
              </p>
            </div>
            <Link href="/contact" className={styles['project-detail__cta-btn']}>
              Get a Proposal
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
