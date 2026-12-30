import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import styles from '@/styles/ProsePage.module.scss';

export const metadata: Metadata = {
  title: 'Terms',
  description: `Terms of use for the ${siteConfig.name} website and services: project scope, payments, intellectual property and liability.`,
  alternates: { canonical: '/terms' },
  openGraph: {
    images: [siteConfig.ogImage],
    url: `${siteConfig.url}/terms`,
    title: `Terms | ${siteConfig.name}`,
    description: `Terms of use for the ${siteConfig.name} website and services: project scope, payments, intellectual property and liability.`,
  },
};

export default function TermsPage() {
  return (
    <div className={styles['prose-page']}>
      <div className={styles['prose-page__inner']}>
        <p className={styles['prose-page__eyebrow']}>Legal — REVIEW WITH A LAWYER</p>
        <h1 className={styles['prose-page__title']}>Terms of Use</h1>

        <div className={styles['prose-page__stack']}>
          <p>
            <strong>Notice (REVIEW WITH A LAWYER):</strong> This page contains placeholder legal
            copy and should be reviewed by qualified legal counsel before commercial reliance.
          </p>

          <p>
            By accessing {siteConfig.url}, you agree to use this website only for lawful
            informational and enquiry purposes.
          </p>

          <section className={styles['prose-page__section']}>
            <h2 className={styles['prose-page__heading']}>1. Services &amp; Written Agreements</h2>
            <p>
              Information on this website is provided for general overview and does not constitute a
              binding offer. All client work—including website design and development, SEO, PPC /
              Google Ads, social media marketing, content marketing, and virtual assistant
              services—is governed by a separate written proposal or service agreement signed by
              both parties.
            </p>
          </section>

          <section className={styles['prose-page__section']}>
            <h2 className={styles['prose-page__heading']}>2. Intellectual Property</h2>
            <p>
              All brand marks, copy, and code on this site belong to {siteConfig.name} unless
              otherwise stated. Ownership and licensing of client project deliverables are defined
              in the applicable written agreement.
            </p>
          </section>

          <section className={styles['prose-page__section']}>
            <h2 className={styles['prose-page__heading']}>3. Limitation of Liability</h2>
            <p>
              To the extent permitted by applicable law, {siteConfig.name} provides this website
              &ldquo;as is&rdquo; without warranties of uninterrupted availability and is not liable
              for indirect or consequential damages arising from site use.
            </p>
          </section>

          <section className={styles['prose-page__section']}>
            <h2 className={styles['prose-page__heading']}>4. Contact</h2>
            <p>
              Questions about these terms may be sent to{' '}
              <a href={`mailto:${siteConfig.email}`} className={styles['prose-page__link']}>
                {siteConfig.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
