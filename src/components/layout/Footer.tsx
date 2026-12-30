import Image from 'next/image';
import Link from 'next/link';
import { siteConfig, type SocialLink } from '@/config/site';
import { ServiceBadge } from '@/components/icons/ServiceBadge';
import { SmartLink } from '@/components/ui/SmartLink';
import { SocialLinks } from './SocialLinks';
import styles from './Footer.module.scss';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const socials: readonly SocialLink[] = siteConfig.social;
  const quickLinks = siteConfig.nav.filter((item) => item.label !== 'Services');

  return (
    <footer className={styles.footer}>
      <div className={styles.footer__inner}>
        <div className={styles.footer__cta}>
          <div>
            <p className={styles['footer__cta-title']}>Ready to grow your business online?</p>
            <p className={styles['footer__cta-text']}>
              Free consultation, honest advice, and a written scope before any work starts.
            </p>
          </div>
          <SmartLink href={siteConfig.calendlyUrl} className="btn btn--signal">
            Book a free 30-min call
          </SmartLink>
        </div>

        <div className={styles.footer__grid}>
          <div className={styles.footer__brand}>
            <Link href="/" className={styles.footer__logo} aria-label={`${siteConfig.name} home`}>
              <Image
                src={siteConfig.logos.worded}
                alt={siteConfig.name}
                width={200}
                height={28}
                loading="lazy"
                sizes="168px"
                unoptimized
                className={styles['footer__logo-img']}
              />
            </Link>
            <p className={styles.footer__about}>{siteConfig.aboutSummary}</p>
            <a
              href={siteConfig.trustRating.href}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.footer__trust}
              aria-label={`${siteConfig.trustRating.source} trust score ${siteConfig.trustRating.score} out of 100: ${siteConfig.trustRating.verdict}. Opens the live report.`}
            >
              <span className={styles['footer__trust-icon']} aria-hidden="true">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </span>
              <span className={styles['footer__trust-body']}>
                <span className={styles['footer__trust-top']}>
                  <span className={styles['footer__trust-source']}>
                    {siteConfig.trustRating.source}
                  </span>
                  <span className={styles['footer__trust-score']}>
                    {siteConfig.trustRating.score}
                    <small>/100</small>
                  </span>
                </span>
                <span className={styles['footer__trust-bar']} aria-hidden="true">
                  <span style={{ width: `${siteConfig.trustRating.score}%` }} />
                </span>
                <span className={styles['footer__trust-verdict']}>
                  Trust score · {siteConfig.trustRating.verdict}
                </span>
              </span>
            </a>
            {socials.length > 0 && (
              <div className={styles.footer__follow}>
                <p className={styles['footer__follow-label']}>Follow us</p>
                <SocialLinks
                  links={socials}
                  listClassName={styles.footer__socials}
                  itemClassName={styles['footer__social-link']}
                  size={18}
                />
              </div>
            )}
          </div>

          <div className={styles.footer__col}>
            <h2 className={styles.footer__heading}>Quick Links</h2>
            <ul className={styles.footer__list}>
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={styles.footer__link}>
                    <span className={styles.footer__chevron} aria-hidden="true">
                      &rsaquo;
                    </span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.footer__col}>
            <h2 className={styles.footer__heading}>Services</h2>
            <ul className={styles.footer__list}>
              {siteConfig.services.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className={`${styles.footer__link} ${styles['footer__service-link']}`}
                  >
                    {service.icon ? (
                      <ServiceBadge name={service.icon} size="xs" />
                    ) : (
                      <span className={styles.footer__chevron} aria-hidden="true">
                        &rsaquo;
                      </span>
                    )}
                    <span>{service.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.footer__col}>
            <h2 className={styles.footer__heading}>Contact</h2>
            <ul className={styles.footer__list}>
              <li>
                <a href={`mailto:${siteConfig.email}`} className={styles.footer__link}>
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                  <span>{siteConfig.email}</span>
                </a>
              </li>
              {siteConfig.contactEmails.map((item) => (
                <li key={item.email} className={styles['footer__email-item']}>
                  <span className={styles['footer__email-label']}>{item.label}</span>
                  <a href={`mailto:${item.email}`} className={styles['footer__email-link']}>
                    {item.email}
                  </a>
                </li>
              ))}
              <li>
                <span className={styles.footer__regions}>{siteConfig.worldwideLine}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.footer__bottom}>
          <p className={styles.footer__copyright}>
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>

          <ul className={styles.footer__legal}>
            {siteConfig.legalNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={styles['footer__legal-link']}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
