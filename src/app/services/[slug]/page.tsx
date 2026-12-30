import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CtaBand } from '@/components/home/CtaBand';
import { ServiceIcon } from '@/components/icons/ServiceIcon';
import { JsonLd } from '@/components/seo/JsonLd';
import { ArrowIcon } from '@/components/ui/ArrowIcon';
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

// Search-focused page titles (kept under ~60 characters with the brand suffix)
const seoTitles: Record<string, string> = {
  'website-design-development': 'Website Design & Development Services',
  seo: 'SEO Services: Technical, On-Page & Content SEO',
  'ppc-google-ads': 'PPC & Google Ads Management Services',
  'social-media-marketing': 'Social Media Marketing Services',
  'content-marketing': 'Content Marketing & SEO Writing Services',
  'virtual-assistant-services': 'Virtual Assistant Services for Businesses',
};

function clampDescription(text: string, max = 158): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,.;:]$/, '')}.`;
}

export async function generateMetadata({ params }: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return { title: 'Service Not Found' };
  }

  const url = `${siteConfig.url}/services/${service.slug}`;
  const title = seoTitles[service.slug] ?? `${service.title} Services`;
  const description = clampDescription(
    `${service.summary} Fixed scope, accounts in your name, worldwide clients.`,
  );

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      images: [siteConfig.ogImage],
      type: 'website',
      url,
      title: `${title} | ${siteConfig.name}`,
      description,
    },
    twitter: { title: `${title} | ${siteConfig.name}`, description },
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

  const otherServices = services.filter((item) => item.slug !== service.slug);
  const pageUrl = `${siteConfig.url}/services/${service.slug}`;

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: service.title,
        description: service.summary,
        serviceType: service.title,
        url: pageUrl,
        areaServed: 'Worldwide',
        audience: { '@type': 'BusinessAudience', name: service.whoItsFor },
        provider: { '@id': `${siteConfig.url}/#organization` },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: `${service.title} deliverables`,
          itemListElement: service.deliverables.map((item) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: item },
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Services',
            item: `${siteConfig.url}/services`,
          },
          { '@type': 'ListItem', position: 3, name: service.title, item: pageUrl },
        ],
      },
      ...(service.faqs.length > 0
        ? [
            {
              '@type': 'FAQPage',
              mainEntity: service.faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: { '@type': 'Answer', text: faq.answer },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <div className={styles['service-detail']}>
      {/* 1. Hero */}
      <section className={styles['service-detail__hero']}>
        <div className={styles['service-detail__inner']}>
          <nav aria-label="Breadcrumb" className={styles['service-detail__breadcrumb']}>
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/services">Services</Link>
              </li>
              <li aria-current="page">{service.title}</li>
            </ol>
          </nav>

          <div className={styles['service-detail__hero-grid']}>
            <div>
              <div className={styles['service-detail__icon']}>
                <ServiceIcon name={service.icon} size={24} />
              </div>
              <h1 className={styles['service-detail__title']}>{service.title} services</h1>
              <p className={styles['service-detail__summary']}>{service.summary}</p>
              <div className={styles['service-detail__actions']}>
                <Link href="/contact" className="btn btn--signal">
                  Get a proposal <ArrowIcon />
                </Link>
                <Link href="#process-heading" className="btn btn--ghost-light">
                  See how it works
                </Link>
              </div>
            </div>
            <div className={styles['service-detail__audience']}>
              <p className={styles['service-detail__audience-label']}>Who it&apos;s for</p>
              <p>{service.whoItsFor}</p>
              <p className={styles['service-detail__audience-label']}>Typical deliverables</p>
              <ul>
                {service.deliverables.slice(0, 3).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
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

      {/* 7. Other services (internal linking) */}
      <section
        className={`${styles['service-detail__section']} ${styles['service-detail__section--alt']}`}
        aria-labelledby="other-services-heading"
      >
        <div className={styles['service-detail__inner']}>
          <h2 id="other-services-heading" className={styles['service-detail__heading']}>
            Works well alongside
          </h2>
          <ul className={styles['service-detail__others']}>
            {otherServices.map((item) => (
              <li key={item.slug}>
                <Link href={`/services/${item.slug}`} className={styles['service-detail__other']}>
                  <span className={styles['service-detail__other-icon']}>
                    <ServiceIcon name={item.icon} size={18} />
                  </span>
                  <span>{item.title}</span>
                  <ArrowIcon size={14} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        data={{
          eyebrow: service.title,
          heading: `Discuss ${service.title} for your business`,
          body: 'Share your goals, current setup and time zone. We reply within one business day with practical next steps and, if it is a fit, a written scope.',
          primary: { label: 'Get a proposal', href: '/contact' },
          secondary: { label: 'Book a 30-min call', href: siteConfig.calendlyUrl },
        }}
      />

      <JsonLd data={serviceJsonLd} />
    </div>
  );
}
