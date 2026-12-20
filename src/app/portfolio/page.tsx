import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { CtaBand } from '@/components/home/CtaBand';
import { JsonLd } from '@/components/seo/JsonLd';
import { ArrowIcon } from '@/components/ui/ArrowIcon';
import { siteConfig } from '@/config/site';
import { portfolioItems, portfolioServices } from '@/content/portfolio';
import { getPublishedProjects } from '@/content/projects';
import { services } from '@/content/services';
import { PortfolioClient } from './PortfolioClient';
import styles from './Portfolio.module.scss';
import featured from './Featured.module.scss';

const title = 'Portfolio & Case Studies: Websites, Apps and Campaigns';
const description =
  'Explore e-commerce, healthcare, travel and retail websites and mobile apps designed and built by thedevscale, with full case studies covering the challenge, approach and deliverables.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/portfolio' },
  openGraph: {
    url: `${siteConfig.url}/portfolio`,
    title: `${title} | ${siteConfig.name}`,
    description,
  },
  twitter: { title: `${title} | ${siteConfig.name}`, description },
};

export default function PortfolioPage() {
  const projects = getPublishedProjects();
  const visualBuilds = portfolioItems.filter((item) => item.image).length;
  const industries = new Set([
    ...projects.map((p) => p.clientIndustry),
    ...portfolioItems.filter((i) => i.image).map((i) => i.category),
  ]);
  const titleBySlug = new Map(services.map((s) => [s.slug, s.title]));

  const stats = [
    { value: String(projects.length), label: 'Detailed case studies' },
    { value: String(visualBuilds), label: 'Web & app builds shown' },
    { value: String(industries.size), label: 'Industries covered' },
  ];

  const collectionJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: title,
    description,
    url: `${siteConfig.url}/portfolio`,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: projects.map((project, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: `${siteConfig.url}/portfolio/${project.slug}`,
        name: project.title,
      })),
    },
  };

  return (
    <div id="top" className={styles.portfolio}>
      <section className={featured.hero} aria-labelledby="portfolio-heading">
        <div className="container">
          <div className={featured.hero__grid}>
            <div className={featured.hero__copy}>
              <p className="eyebrow">Portfolio</p>
              <h1 id="portfolio-heading">Work we have designed, built and launched</h1>
              <p className={featured.hero__intro}>
                Storefronts, booking flows and mobile apps across retail, beauty, healthcare and
                travel. Each case study explains what the business needed, the decisions we made and
                what we handed over, with real screens rather than mood boards.
              </p>
            </div>
            <dl className={featured.hero__stats}>
              {stats.map((stat) => (
                <div key={stat.label} className={featured.hero__stat}>
                  <dt>{stat.label}</dt>
                  <dd>{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {projects.length > 0 && (
        <section className="section section--cream" aria-labelledby="case-studies-heading">
          <div className="container">
            <header className="section-head section-head--split">
              <div>
                <p className="eyebrow">Case studies</p>
                <h2 id="case-studies-heading">In-depth projects</h2>
              </div>
              <p>
                Client names stay private where we agreed to keep them confidential. The screens,
                the problem and the approach are shown in full.
              </p>
            </header>

            <ul className={featured.grid}>
              {projects.map((project, index) => {
                const cover = project.screenshots[0];
                const href = `/portfolio/${project.slug}`;
                return (
                  <li
                    key={project.slug}
                    className={`${featured.card} ${index === 0 ? featured['card--lead'] : ''}`}
                  >
                    <div className={featured.card__media}>
                      {cover && (
                        <Image
                          src={cover.src}
                          alt={cover.alt}
                          width={cover.width}
                          height={cover.height}
                          sizes={
                            index === 0
                              ? '(max-width: 1024px) 100vw, 1200px'
                              : '(max-width: 768px) 100vw, 50vw'
                          }
                          className={featured.card__img}
                        />
                      )}
                    </div>
                    <div className={featured.card__body}>
                      <div className={featured.card__meta}>
                        <span className={featured.card__badge}>
                          {project.type === 'client' ? 'Client project' : 'Concept build'}
                        </span>
                        <span>{project.clientIndustry}</span>
                      </div>
                      <h3 className={featured.card__title}>
                        <Link href={href} className={featured.card__link}>
                          {project.title}
                        </Link>
                      </h3>
                      <p className={featured.card__summary}>{project.summary}</p>
                      <div className={featured.card__footer}>
                        <span className={featured.card__services}>
                          {project.services.map((s) => titleBySlug.get(s) ?? s).join(' · ')}
                        </span>
                        <span className={featured.card__cta} aria-hidden="true">
                          Case study <ArrowIcon size={14} />
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      <section aria-labelledby="by-service-heading" className={featured['by-service']}>
        <div className="container">
          <header className="section-head">
            <p className="eyebrow">By service</p>
            <h2 id="by-service-heading">Browse everything we deliver</h2>
            <p>
              Filter by service to see builds, app screens and the frameworks we use for SEO,
              marketing, content and support work. Click any screenshot to zoom in.
            </p>
          </header>
        </div>
        <PortfolioClient services={portfolioServices} items={portfolioItems} />
      </section>

      <CtaBand
        data={{
          eyebrow: 'Your project next',
          heading: 'Have something similar in mind?',
          body: 'Share what you are building or fixing and your time zone. We will reply within one business day with an honest view on scope, timeline and cost.',
          primary: { label: 'Get a proposal', href: '/contact' },
          secondary: { label: 'Book a 30-min call', href: siteConfig.calendlyUrl },
        }}
      />
      <JsonLd data={collectionJsonLd} />
    </div>
  );
}
