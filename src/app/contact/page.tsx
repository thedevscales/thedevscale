import type { Metadata } from 'next';
import { ContactForm } from '@/components/contact/ContactForm';
import { siteConfig } from '@/config/site';
import styles from './ContactPage.module.scss';

export const metadata: Metadata = {
  title: 'Contact Us: Get a Free Consultation or Proposal',
  description:
    'Get in touch with thedevscale for website design & development, SEO, PPC / Google Ads, social media marketing, content marketing, or virtual assistant services.',
  alternates: { canonical: '/contact' },
  openGraph: {
    images: [siteConfig.ogImage],
    url: `${siteConfig.url}/contact`,
    title: `Contact | ${siteConfig.name}`,
    description:
      'Get in touch with thedevscale for website design & development, SEO, PPC / Google Ads, social media marketing, content marketing, or virtual assistant services.',
  },
};

export default function ContactPage() {
  return (
    <div className={styles.contact}>
      <div className={styles.contact__inner}>
        <div className={styles.contact__grid}>
          <div className={styles.contact__info}>
            <p className={styles.contact__eyebrow}>Contact</p>
            <h1 className={styles.contact__title}>Tell us what you want to grow</h1>
            <p className={styles.contact__intro}>
              A new website, more qualified leads from search or ads, or help keeping up with
              content and admin. Share a few details and we will come back with honest next steps.
            </p>

            <ol className={styles.contact__steps} aria-label="What happens after you send the form">
              <li>
                <span>1</span>
                <div>
                  <strong>We read your brief</strong>
                  <p>A real person reviews it and replies within one business day.</p>
                </div>
              </li>
              <li>
                <span>2</span>
                <div>
                  <strong>Short call in your time zone</strong>
                  <p>We ask about goals, current setup and budget. No sales script.</p>
                </div>
              </li>
              <li>
                <span>3</span>
                <div>
                  <strong>Written scope and price</strong>
                  <p>Milestones, deliverables and a fixed quote. You decide, no pressure.</p>
                </div>
              </li>
            </ol>

            <div className={styles.contact__call}>
              <p className={styles['contact__call-title']}>Prefer to talk it through?</p>
              <p className={styles['contact__call-text']}>
                Pick a time for a free 30-minute call. No preparation needed.
              </p>
              <a href="#book-a-call" className="btn btn--primary">
                Book a 30-min call
              </a>
            </div>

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

      <section
        id="book-a-call"
        className={styles.contact__booking}
        aria-labelledby="booking-heading"
      >
        <div className={styles.contact__inner}>
          <header className={styles['contact__booking-head']}>
            <p className="eyebrow">Schedule a meeting</p>
            <h2 id="booking-heading">Book a free 30-minute call</h2>
            <p>
              Choose a slot that suits your time zone. We will talk through your goals, current
              setup and budget, and you will leave with clear next steps.
            </p>
          </header>
          <div className={styles['contact__booking-frame']}>
            <iframe
              src={`${siteConfig.calendlyUrl}?hide_gdpr_banner=1&primary_color=004a63`}
              title="Book a 30-minute call with thedevscale on Calendly"
              loading="lazy"
              width="100%"
              height="720"
            />
          </div>
          <p className={styles['contact__booking-fallback']}>
            Calendar not loading?{' '}
            <a href={siteConfig.calendlyUrl} target="_blank" rel="noopener noreferrer">
              Open the booking page in a new tab
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
