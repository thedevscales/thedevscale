import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ServiceIcon } from '@/components/icons/ServiceIcon';
import { siteConfig } from '@/config/site';
import { getPublishedProjects } from '@/content/projects';
import { getServiceBySlug, services } from '@/content/services';
import styles from './ServiceDetail.module.scss';

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return { title: 'Service Not Found' };
  }

  const url = `${siteConfig.url}/services/${service.slug}`;

  return {
    title: service.title,
    description: service.summary,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      url,
      title: `${service.title} | ${siteConfig.name}`,
      description: service.summary,
      images: [{ url: siteConfig.logos.worded, width: 1661, height: 232, alt: siteConfig.name }],
    },
  };
}

export default async function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedWork = getPublishedProjects().filter((project) =>
    project.services.includes(service.slug),
  );

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.summary,
    serviceType: service.title,
    url: `${siteConfig.url}/services/${service.slug}`,
    areaServed: 'Worldwide',
    provider: {
      '@type': 'Organization',
      name: siteConfig.name,
      url: siteConfig.url,
      email: siteConfig.email,
    },
  };

  return (
    <div className={styles['service-detail']}>
      {/* 1. Hero */}
      <section className={styles['service-detail__hero']}>
        <div className={styles['service-detail__inner']}>
          <nav aria-label="Breadcrumb" className={styles['service-detail__breadcrumb']}>
            <Link href="/services" className={styles['service-detail__back']}>
              &larr; All Services
            </Link>
          </nav>

          <div className={styles['service-detail__icon']}>
            <ServiceIcon name={service.icon} size={24} />
          </div>
          <h1 className={styles['service-detail__title']}>{service.title}</h1>
          <p className={styles['service-detail__summary']}>{service.summary}</p>
          <p className={styles['service-detail__audience']}>
            <strong>Who it&apos;s for:</strong> {service.whoItsFor}
          </p>
        </div>
      </section>

      {/* 2. What's included & Tools */}
      <section className={styles['service-detail__section']} aria-labelledby="included-heading">
        <div className={styles['service-detail__inner']}>
          <div className={styles['service-detail__columns']}>
            <div>
              <h2 id="included-heading" className={styles['service-detail__heading']}>
                What&apos;s included
              </h2>
              <ul className={styles['service-detail__list']}>
                {service.whatsIncluded.map((item) => (
                  <li key={item} className={styles['service-detail__list-item']}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className={styles['service-detail__heading']}>Tools &amp; platforms</h2>
              <ul className={styles['service-detail__tools']}>
                {service.tools.map((tool) => (
                  <li key={tool} className={styles['service-detail__tool']}>
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. How we do it */}
      <section
        className={`${styles['service-detail__section']} ${styles['service-detail__section--alt']}`}
        aria-labelledby="process-heading"
      >
        <div className={styles['service-detail__inner']}>
          <h2 id="process-heading" className={styles['service-detail__heading']}>
            How we do it
          </h2>
          <ol className={styles['service-detail__process']}>
            {service.process.map((item, index) => (
              <li key={item.step} className={styles['service-detail__step']}>
                <span className={styles['service-detail__step-num']}>0{index + 1}</span>
                <div>
                  <h3 className={styles['service-detail__step-title']}>{item.step}</h3>
                  <p className={styles['service-detail__step-detail']}>{item.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. Deliverables */}
      <section className={styles['service-detail__section']} aria-labelledby="deliverables-heading">
        <div className={styles['service-detail__inner']}>
          <h2 id="deliverables-heading" className={styles['service-detail__heading']}>
            Deliverables
          </h2>
          <ul className={styles['service-detail__deliverables-grid']}>
            {service.deliverables.map((item) => (
              <li key={item} className={styles['service-detail__deliverable-card']}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. Related work (hidden if none) */}
      {relatedWork.length > 0 && (
        <section
          className={`${styles['service-detail__section']} ${styles['service-detail__section--alt']}`}
          aria-labelledby="related-work-heading"
        >
          <div className={styles['service-detail__inner']}>
            <h2 id="related-work-heading" className={styles['service-detail__heading']}>
              Related work
            </h2>
            <ul className={styles['service-detail__work-grid']}>
              {relatedWork.map((project) => {
                const leadScreenshot = project.screenshots[0];

                return (
                  <li key={project.slug} className={styles['service-detail__work-card']}>
                    {leadScreenshot && (
                      <div className={styles['service-detail__work-media']}>
                        <Image
                          src={leadScreenshot.src}
                          alt={leadScreenshot.alt}
                          width={leadScreenshot.width}
                          height={leadScreenshot.height}
                          loading="lazy"
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className={styles['service-detail__work-img']}
                        />
                      </div>
                    )}
                    <div className={styles['service-detail__work-body']}>
                      <span className={styles['service-detail__work-kind']}>
                        {project.type === 'concept' ? 'Concept project' : 'Client case study'}
                      </span>
                      <h3 className={styles['service-detail__work-title']}>
                        <Link href={`/portfolio/${project.slug}`}>{project.title}</Link>
                      </h3>
                      <p className={styles['service-detail__work-summary']}>{project.summary}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      {/* 6. FAQs */}
      {service.faqs.length > 0 && (
        <section
          className={`${styles['service-detail__section']} ${
            relatedWork.length === 0 ? styles['service-detail__section--alt'] : ''
          }`}
          aria-labelledby="service-faq-heading"
        >
          <div className={styles['service-detail__inner']}>
            <h2 id="service-faq-heading" className={styles['service-detail__heading']}>
              Frequently asked questions
            </h2>
            <dl className={styles['service-detail__faqs']}>
              {service.faqs.map((faq) => (
                <div key={faq.question} className={styles['service-detail__faq']}>
                  <dt className={styles['service-detail__faq-q']}>{faq.question}</dt>
                  <dd className={styles['service-detail__faq-a']}>{faq.answer}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      {/* 7. CTA */}
      <section className={styles['service-detail__cta']}>
        <div className={styles['service-detail__inner']}>
          <div className={styles['service-detail__cta-box']}>
            <div>
              <h2 className={styles['service-detail__cta-title']}>
                Discuss {service.title} for your business
              </h2>
              <p className={styles['service-detail__cta-text']}>
                Share your goals and preferred call time zone. We respond by email with clear next
                steps.
              </p>
            </div>
            <Link href="/contact" className={styles['service-detail__cta-btn']}>
              Get a Proposal
            </Link>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
    </div>
  );
}
