import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { portfolioItems, portfolioServices } from '@/content/portfolio';
import { PortfolioClient } from './PortfolioClient';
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
  return (
    <div id="top" className={styles.portfolio}>
      <section className={styles.portfolio__hero}>
        <div className={styles.portfolio__inner}>
          <p className={styles.portfolio__eyebrow}>Portfolio</p>
          <h1 className={styles.portfolio__title}>Selected work</h1>
          <p className={styles.portfolio__intro}>
            Client engagements published with permission and self-initiated concept builds.
          </p>
        </div>
      </section>

      <PortfolioClient services={portfolioServices} items={portfolioItems} />
    </div>
  );
}
