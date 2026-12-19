import type { Metadata } from 'next';
import { ContactForm } from '@/components/contact/ContactForm';
import { siteConfig } from '@/config/site';
import styles from './ContactPage.module.scss';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with thedevscale for website design & development, SEO, PPC / Google Ads, social media marketing, content marketing, or virtual assistant services.',
  alternates: { canonical: '/contact' },
  openGraph: {
    url: `${siteConfig.url}/contact`,
    title: `Contact | ${siteConfig.name}`,
    description:
      'Get in touch with thedevscale for website design & development, SEO, PPC / Google Ads, social media marketing, content marketing, or virtual assistant services.',
    images: [{ url: siteConfig.logos.worded, width: 1661, height: 232, alt: siteConfig.name }],
  },
};

export default function ContactPage() {
  return (
    <div className={styles.contact}>
      <div className={styles.contact__inner}>
        <div className={styles.contact__grid}>
          <div className={styles.contact__info}>
            <p className={styles.contact__eyebrow}>Contact</p>
            <h1 className={styles.contact__title}>Start a conversation</h1>
            <p className={styles.contact__intro}>
              Tell us what you are planning to build or improve. We work with clients worldwide and
              schedule calls across time zones.
            </p>

            <div className={styles.contact__direct}>
              <h2 className={styles['contact__direct-heading']}>Direct Email</h2>
              <a href={`mailto:${siteConfig.email}`} className={styles['contact__direct-link']}>
                {siteConfig.email}
              </a>
              <p className={styles['contact__direct-note']}>
                {/* // CONFIRM: Confirm expected response time */}
                We reply within 1 business day. {siteConfig.worldwideLine}.
              </p>
            </div>
          </div>

          <ContactForm />
        </div>
      </div>
    </div>
  );
}
