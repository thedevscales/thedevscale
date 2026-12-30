import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CtaBand } from '@/components/home/CtaBand';
import { ServiceBadge } from '@/components/icons/ServiceBadge';
import { JsonLd } from '@/components/seo/JsonLd';
import { ArrowIcon, CheckIcon } from '@/components/ui/ArrowIcon';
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
    return { title: 'Project Not Found', robots: { index: false } };
  }

  const url = `${siteConfig.url}/portfolio/${project.slug}`;
  const title = `${project.title} Case Study`;
  const cover = project.screenshots[0];

  return {
    title,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      url,
      title: `${title} | ${siteConfig.name}`,
      description: project.summary,
      ...(cover
        ? { images: [{ url: cover.src, width: cover.width, height: cover.height, alt: cover.alt }] }
        : {}),
    },
    twitter: { title: `${title} | ${siteConfig.name}`, description: project.summary },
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

  const desktopShots = project.screenshots.filter((s) => s.width >= s.height);
  const mobileShots = project.screenshots.filter((s) => s.height > s.width);
  const [heroShot] = desktopShots;
  const [heroPhone] = mobileShots;
  const serviceItems = project.services.map((s) => ({
    slug: s,
    title: getServiceBySlug(s)?.title ?? s,
    icon: getServiceBySlug(s)?.icon,
  }));

  const others = getPublishedProjects().filter((p) => p.slug !== project.slug);
  const related = [
    ...others.filter((p) => p.services.some((s) => project.services.includes(s))),
    ...others,
  ]
    .filter((p, i, arr) => arr.findIndex((x) => x.slug === p.slug) === i)
    .slice(0, 2);

  const url = `${siteConfig.url}/portfolio/${project.slug}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CreativeWork',
        '@id': `${url}#work`,
        name: project.title,
        headline: `${project.title} Case Study`,
        description: project.summary,
        url,
        genre: project.clientIndustry,
        creator: { '@id': `${siteConfig.url}/#organization` },
        image: project.screenshots.map((s) => `${siteConfig.url}${s.src}`),
        ...(project.publishedAt ? { datePublished: project.publishedAt } : {}),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Portfolio',
            item: `${siteConfig.url}/portfolio`,
          },
          { '@type': 'ListItem', position: 3, name: project.title, item: url },
        ],
      },
    ],
  };

  return (
    <article className={styles.cs}>
      <header className={styles.cs__hero}>
        <div className="container">
          <nav aria-label="Breadcrumb" className={styles.cs__breadcrumb}>
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/portfolio">Portfolio</Link>
              </li>
              <li aria-current="page">{project.title}</li>
            </ol>
          </nav>

          <div className={styles['cs__hero-copy']}>
            <div className={styles.cs__tags}>
              <span className={styles.cs__badge}>
                {isConcept ? 'Concept project' : 'Client project'}
              </span>
              <span>{project.clientIndustry}</span>
            </div>
            <h1 className={styles.cs__title}>{project.title}</h1>
            <p className={styles.cs__summary}>{project.summary}</p>
            {isConcept && (
              <p className={styles.cs__note}>
                Self-initiated sample built to demonstrate structure, code quality and interface
                design. It is not a client engagement.
              </p>
            )}
          </div>

          {heroShot && (
            <div className={styles.cs__stage}>
              <div className={`frame-browser ${styles['cs__stage-desktop']}`}>
                <div className="frame-browser__bar" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <Image
                  src={heroShot.src}
                  alt={heroShot.alt}
                  width={heroShot.width}
                  height={heroShot.height}
                  priority
                  sizes="(max-width: 1280px) 92vw, 1100px"
                />
              </div>
              {heroPhone && (
                <div className={`frame-phone ${styles['cs__stage-phone']}`}>
                  <Image
                    src={heroPhone.src}
                    alt={heroPhone.alt}
                    width={heroPhone.width}
                    height={heroPhone.height}
                    sizes="(max-width: 768px) 30vw, 240px"
                  />
                </div>
              )}
            </div>
          )}
        </div>
      </header>

      <div className="section">
        <div className="container">
          <div className={styles.cs__layout}>
            <aside className={styles.cs__aside} aria-label="Project facts">
              <dl className={styles.cs__facts}>
                <div>
                  <dt>{isConcept ? 'Project type' : 'Client'}</dt>
                  <dd>
                    {isConcept ? 'Concept (self-initiated)' : (project.clientName ?? 'Client')}
                  </dd>
                </div>
                <div>
                  <dt>Industry</dt>
                  <dd>{project.clientIndustry}</dd>
                </div>
                <div>
                  <dt>Services</dt>
                  <dd>
                    <ul className={styles['cs__service-links']}>
                      {serviceItems.map((s) => (
                        <li key={s.slug}>
                          <Link href={`/services/${s.slug}`}>
                            {s.icon && <ServiceBadge name={s.icon} size="xs" />}
                            {s.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
                <div>
                  <dt>Delivered</dt>
                  <dd>{project.deliverables.length} deliverables, desktop &amp; mobile</dd>
                </div>
                {project.publishedAt && (
                  <div>
                    <dt>Published</dt>
                    <dd>{project.publishedAt}</dd>
                  </div>
                )}
              </dl>
              <Link href="/contact" className="btn btn--primary">
                Start a similar project <ArrowIcon />
              </Link>
            </aside>

            <div className={styles.cs__story}>
              <section aria-labelledby="challenge-heading">
                <p className="eyebrow">The challenge</p>
                <h2 id="challenge-heading" className={styles.cs__h2}>
                  What the business needed
                </h2>
                <p className={styles.cs__lead}>{project.challenge}</p>
              </section>

              <section aria-labelledby="approach-heading">
                <p className="eyebrow">Our approach</p>
                <h2 id="approach-heading" className={styles.cs__h2}>
                  How we solved it
                </h2>
                <ol className={styles.cs__steps}>
                  {project.approach.map((step, index) => (
                    <li key={step}>
                      <span className={styles['cs__step-num']}>
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <p>{step}</p>
                    </li>
                  ))}
                </ol>
              </section>

              {(desktopShots.length > 1 || mobileShots.length > 0) && (
                <section aria-labelledby="screens-heading">
                  <p className="eyebrow">Screens</p>
                  <h2 id="screens-heading" className={styles.cs__h2}>
                    Desktop and mobile layouts
                  </h2>
                  <div className={styles.cs__gallery}>
                    {project.screenshots.map((shot) => {
                      const isMobile = shot.height > shot.width;
                      return (
                        <figure
                          key={shot.src}
                          className={`${styles.cs__figure} ${isMobile ? styles['cs__figure--mobile'] : ''}`}
                        >
                          <div className={isMobile ? 'frame-phone' : 'frame-browser'}>
                            {!isMobile && (
                              <div className="frame-browser__bar" aria-hidden="true">
                                <span />
                                <span />
                                <span />
                              </div>
                            )}
                            <Image
                              src={shot.src}
                              alt={shot.alt}
                              width={shot.width}
                              height={shot.height}
                              sizes={
                                isMobile
                                  ? '(max-width: 768px) 70vw, 280px'
                                  : '(max-width: 1024px) 92vw, 520px'
                              }
                            />
                          </div>
                          {shot.caption && <figcaption>{shot.caption}</figcaption>}
                        </figure>
                      );
                    })}
                  </div>
                </section>
              )}

              <section aria-labelledby="deliverables-heading">
                <p className="eyebrow">Deliverables</p>
                <h2 id="deliverables-heading" className={styles.cs__h2}>
                  What we handed over
                </h2>
                <ul className={styles.cs__deliverables}>
                  {project.deliverables.map((item) => (
                    <li key={item}>
                      <span className={styles.cs__tick}>
                        <CheckIcon size={12} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              {showResults && project.results && (
                <section aria-labelledby="results-heading">
                  <p className="eyebrow">Results</p>
                  <h2 id="results-heading" className={styles.cs__h2}>
                    Measured results
                  </h2>
                  <ul className={styles.cs__results}>
                    {project.results.map((result) => (
                      <li key={result.metric}>
                        <span className={styles['cs__result-metric']}>{result.metric}</span>
                        <span>
                          {result.before} &rarr; <strong>{result.after}</strong>
                        </span>
                        <small>
                          Source: {result.source} ({result.dateRange})
                        </small>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {showTestimonial && project.testimonial && (
                <blockquote className={styles.cs__quote}>
                  <p>&ldquo;{project.testimonial.quote}&rdquo;</p>
                  <footer>
                    {project.testimonial.personName}, {project.testimonial.role} ·{' '}
                    <a
                      href={project.testimonial.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View original source
                    </a>
                  </footer>
                </blockquote>
              )}
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="section section--tint" aria-labelledby="related-heading">
          <div className="container">
            <header className="section-head section-head--split">
              <div>
                <p className="eyebrow">More work</p>
                <h2 id="related-heading">Related case studies</h2>
              </div>
              <Link href="/portfolio" className="text-link">
                View the full portfolio <ArrowIcon />
              </Link>
            </header>
            <ul className={styles.cs__related}>
              {related.map((item) => {
                const cover = item.screenshots[0];
                return (
                  <li key={item.slug}>
                    <Link href={`/portfolio/${item.slug}`} className={styles['cs__related-card']}>
                      {cover && (
                        <span className={styles['cs__related-media']}>
                          <Image
                            src={cover.src}
                            alt=""
                            width={cover.width}
                            height={cover.height}
                            sizes="(max-width: 768px) 100vw, 50vw"
                          />
                        </span>
                      )}
                      <span className={styles['cs__related-body']}>
                        <span className={styles['cs__related-industry']}>
                          {item.clientIndustry}
                        </span>
                        <span className={styles['cs__related-title']}>{item.title}</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      <CtaBand
        data={{
          eyebrow: 'Planning something similar?',
          heading: `Let us scope your ${project.clientIndustry.toLowerCase()} project`,
          body: 'Tell us what you need and your time zone. You will get a written scope with milestones and a fixed price before any work starts.',
          primary: { label: 'Get a proposal', href: '/contact' },
          secondary: { label: 'Book a 30-min call', href: siteConfig.calendlyUrl },
        }}
      />
      <JsonLd data={jsonLd} />
    </article>
  );
}
