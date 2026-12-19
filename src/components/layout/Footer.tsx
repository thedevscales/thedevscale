import Image from 'next/image';
import Link from 'next/link';
import { siteConfig, type SocialLink } from '@/config/site';
import { SocialIcon } from '@/components/icons/SocialIcon';
import styles from './Footer.module.scss';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const socials: readonly SocialLink[] = siteConfig.social;
  const quickLinks = siteConfig.nav.filter((item) => item.label !== 'Services');

  return (
    <footer className={styles.footer}>
      <div className={styles.footer__inner}>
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
                  <Link href={service.href} className={styles.footer__link}>
                    <span className={styles.footer__chevron} aria-hidden="true">
                      &rsaquo;
                    </span>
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
              <li>
                <span className={styles.footer__regions}>{siteConfig.worldwideLine}</span>
              </li>
            </ul>

            {socials.length > 0 && (
              <ul className={styles.footer__socials} aria-label="Social links">
                {socials.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.label}
                      className={styles['footer__social-link']}
                    >
                      <SocialIcon platform={item.platform} size={18} />
                    </a>
                  </li>
                ))}
              </ul>
            )}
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
