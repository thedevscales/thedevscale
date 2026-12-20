import { SmartLink } from '@/components/ui/SmartLink';
import { siteConfig, type SocialLink } from '@/config/site';
import { SocialLinks } from './SocialLinks';
import styles from './TopBar.module.scss';

export function TopBar() {
  const socials: readonly SocialLink[] = siteConfig.social;
  const { announcement } = siteConfig;

  return (
    <div className={styles['top-bar']}>
      <div className={styles['top-bar__inner']}>
        <SmartLink href={announcement.href} className={styles['top-bar__announcement']}>
          <span className={styles['top-bar__badge']}>New</span>
          <span className={styles['top-bar__text-full']}>{announcement.text}</span>
          <span className={styles['top-bar__text-short']}>{announcement.shortText}</span>
          <span className={styles['top-bar__cta']}>
            {announcement.linkLabel}
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.25"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m13 6 6 6-6 6" />
            </svg>
          </span>
        </SmartLink>

        <div className={styles['top-bar__side']}>
          <a href={`mailto:${siteConfig.email}`} className={styles['top-bar__email']}>
            <svg
              width="14"
              height="14"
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
          <SocialLinks
            links={socials}
            listClassName={styles['top-bar__socials']}
            itemClassName={styles['top-bar__social-link']}
            size={15}
          />
        </div>
      </div>
    </div>
  );
}
