import { SocialIcon } from '@/components/icons/SocialIcon';
import type { SocialLink } from '@/config/site';

interface SocialLinksProps {
  links: readonly SocialLink[];
  listClassName?: string;
  itemClassName?: string;
  size?: number;
}

/**
 * Social profile icons. A link with an empty `href` renders as a non-clickable
 * placeholder icon until the real profile URL is added in src/config/site.ts.
 */
export function SocialLinks({ links, listClassName, itemClassName, size = 16 }: SocialLinksProps) {
  if (links.length === 0) return null;

  return (
    <ul className={listClassName} aria-label="Social links">
      {links.map((item) => {
        const href = item.href.trim();
        return (
          <li key={item.platform}>
            {href ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                className={itemClassName}
              >
                <SocialIcon platform={item.platform} size={size} />
              </a>
            ) : (
              <span
                className={itemClassName}
                role="img"
                aria-label={`${item.label} (coming soon)`}
                title="Coming soon"
              >
                <SocialIcon platform={item.platform} size={size} />
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
