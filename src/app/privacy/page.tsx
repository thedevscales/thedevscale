import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import styles from '@/styles/ProsePage.module.scss';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `Privacy Policy for ${siteConfig.name} covering GDPR, UK GDPR, CCPA, and PIPEDA basics.`,
  alternates: { canonical: '/privacy' },
  openGraph: {
    url: `${siteConfig.url}/privacy`,
    title: `Privacy Policy | ${siteConfig.name}`,
    description: `Privacy Policy for ${siteConfig.name} covering GDPR, UK GDPR, CCPA, and PIPEDA basics.`,
    images: [{ url: siteConfig.logos.worded, width: 1661, height: 232, alt: siteConfig.name }],
  },
};

export default function PrivacyPage() {
  return (
    <div className={styles['prose-page']}>
      <div className={styles['prose-page__inner']}>
        <p className={styles['prose-page__eyebrow']}>Legal — REVIEW WITH A LAWYER</p>
        <h1 className={styles['prose-page__title']}>Privacy Policy</h1>

        <div className={styles['prose-page__stack']}>
          <p>
            <strong>Notice (REVIEW WITH A LAWYER):</strong> This page contains placeholder legal
            copy and should be reviewed by qualified legal counsel before commercial reliance.
          </p>

          <p>
            {siteConfig.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) collects only the information you
            voluntarily provide when contacting{' '}
            <a href={`mailto:${siteConfig.email}`} className={styles['prose-page__link']}>
              {siteConfig.email}
            </a>{' '}
            or submitting our contact form (such as your name, email address, company, country,
            preferred call time zone, service interest, budget range, and project message).
          </p>

          <section className={styles['prose-page__section']}>
            <h2 className={styles['prose-page__heading']}>
              1. Purpose &amp; Lawful Basis (GDPR &amp; UK GDPR)
            </h2>
            <p>
              If you are located in the European Economic Area or the United Kingdom, we process
              your enquiry data under legitimate interests or steps prior to entering into a
              contract (Article 6(1)(b) and 6(1)(f) of the EU GDPR and UK GDPR) solely to respond to
              your enquiry and prepare a project scope. We do not sell your personal data.
            </p>
          </section>

          <section className={styles['prose-page__section']}>
            <h2 className={styles['prose-page__heading']}>
              2. California Privacy Rights (CCPA / CPRA)
            </h2>
            <p>
              If you are a California resident, you have the right to request disclosure of the
              categories and specific pieces of personal information we have collected, request
              deletion of your personal information, and not be discriminated against for exercising
              these rights. We do not sell or share personal information for cross-context
              behavioural advertising.
            </p>
          </section>

          <section className={styles['prose-page__section']}>
            <h2 className={styles['prose-page__heading']}>3. Canadian Privacy Rights (PIPEDA)</h2>
            <p>
              If you are in Canada, we collect, use, and disclose your personal information only
              with your consent for the purpose of communicating with you about our services, in
              accordance with the Personal Information Protection and Electronic Documents Act
              (PIPEDA). You may request access to or correction of your information at any time.
            </p>
          </section>

          <section className={styles['prose-page__section']}>
            <h2 className={styles['prose-page__heading']}>4. Cookies &amp; Analytics</h2>
            <p>
              This website does not use non-essential tracking cookies or third-party advertising
              pixels. Essential technical logs (such as server request handling and rate limiting
              for spam prevention) are used strictly to keep the site reliable and secure.
            </p>
          </section>

          <section className={styles['prose-page__section']}>
            <h2 className={styles['prose-page__heading']}>5. Retention &amp; Contact</h2>
            <p>
              We retain enquiry correspondence only as long as necessary to respond to your request
              or manage an active client relationship. To exercise access, correction, portability,
              or deletion rights under GDPR, UK GDPR, CCPA, or PIPEDA, email{' '}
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
