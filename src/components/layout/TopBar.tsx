import { siteConfig, type SocialLink } from '@/config/site';
import { SocialIcon } from '@/components/icons/SocialIcon';
import styles from './TopBar.module.scss';

export function TopBar() {
  const socials: readonly SocialLink[] = siteConfig.social;

  return (
    <div className={styles['top-bar']}>
      <div className={styles['top-bar__inner']}>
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

        {socials.length > 0 && (
          <ul className={styles['top-bar__socials']} aria-label="Social links">
            {socials.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className={styles['top-bar__social-link']}
                >
                  <SocialIcon platform={item.platform} size={15} />
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
