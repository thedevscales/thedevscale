import Link from 'next/link';
import type { ReactNode } from 'react';

interface SmartLinkProps {
  href: string;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
}

/** Internal paths use next/link; absolute URLs (e.g. Calendly) open in a new tab. */
export function SmartLink({ href, className, children, ariaLabel }: SmartLinkProps) {
  if (/^https?:\/\//.test(href)) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        aria-label={ariaLabel}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}
