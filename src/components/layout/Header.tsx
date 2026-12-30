'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ServiceBadge } from '@/components/icons/ServiceBadge';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { siteConfig } from '@/config/site';
import styles from './Header.module.scss';

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  const selector = [
    'a[href]',
    'button:not([disabled])',
    'input:not([disabled])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    '[tabindex]:not([tabindex="-1"])',
  ].join(',');

  return Array.from(container.querySelectorAll<HTMLElement>(selector)).filter(
    (el) => !el.hasAttribute('disabled') && el.offsetParent !== null,
  );
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setServicesOpen(false);
    setMobileOpen(false);
    setMobileServicesOpen(false);
  }

  const dropdownRef = useRef<HTMLLIElement>(null);
  const servicesBtnRef = useRef<HTMLButtonElement>(null);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);
  const mobileDrawerRef = useRef<HTMLDivElement>(null);
  const mobileCloseRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setMobileOpen(false);
    setMobileServicesOpen(false);
    requestAnimationFrame(() => {
      mobileToggleRef.current?.focus();
    });
  }, []);

  // Close desktop dropdown on outside click or Escape
  useEffect(() => {
    if (!servicesOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setServicesOpen(false);
        servicesBtnRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [servicesOpen]);

  // Mobile drawer focus trap, Escape handling, and body scroll lock
  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    requestAnimationFrame(() => {
      mobileCloseRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMobileMenu();
        return;
      }

      if (event.key !== 'Tab' || !mobileDrawerRef.current) return;

      const focusable = getFocusableElements(mobileDrawerRef.current);
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen, closeMobileMenu]);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className={`${styles.header} ${scrolled ? styles['header--scrolled'] : ''}`}>
      <div className={styles.header__inner}>
        <Link href="/" className={styles.header__logo} aria-label={`${siteConfig.name} home`}>
          <Image
            src={siteConfig.logos.worded}
            alt={siteConfig.name}
            width={210}
            height={29}
            sizes="(max-width: 768px) 184px, 208px"
            priority
            unoptimized
            className={styles['header__logo-img']}
          />
        </Link>

        <nav className={styles.header__nav} aria-label="Main navigation">
          <ul className={styles['header__nav-list']}>
            {siteConfig.nav.map((item) => {
              if ('children' in item && item.children) {
                return (
                  <li
                    key={item.href}
                    ref={dropdownRef}
                    className={styles['header__nav-item']}
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                    onBlur={(event) => {
                      if (!event.currentTarget.contains(event.relatedTarget as Node)) {
                        setServicesOpen(false);
                      }
                    }}
                  >
                    <button
                      ref={servicesBtnRef}
                      type="button"
                      className={`${styles['header__nav-trigger']} ${
                        isActive(item.href) ? styles['header__nav-link--active'] : ''
                      }`}
                      aria-expanded={servicesOpen}
                      aria-controls="header-services-menu"
                      onClick={() => setServicesOpen((prev) => !prev)}
                    >
                      <span>{item.label}</span>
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
                        className={`${styles.header__chevron} ${
                          servicesOpen ? styles['header__chevron--open'] : ''
                        }`}
                      >
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </button>

                    <ul
                      id="header-services-menu"
                      className={`${styles.header__dropdown} ${
                        servicesOpen ? styles['header__dropdown--open'] : ''
                      }`}
                    >
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            className={styles['header__dropdown-link']}
                            onClick={() => setServicesOpen(false)}
                          >
                            {child.icon && <ServiceBadge name={child.icon} size="sm" />}
                            <span>{child.label}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              }

              return (
                <li key={item.href} className={styles['header__nav-item']}>
                  <Link
                    href={item.href}
                    className={`${styles['header__nav-link']} ${
                      isActive(item.href) ? styles['header__nav-link--active'] : ''
                    }`}
                    aria-current={isActive(item.href) ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className={styles.header__actions}>
          <Link href={siteConfig.cta.href} className={styles.header__cta}>
            {siteConfig.cta.label}
          </Link>

          <button
            ref={mobileToggleRef}
            type="button"
            className={styles['header__menu-btn']}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label="Open navigation menu"
            onClick={() => setMobileOpen(true)}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="4" x2="20" y1="6" y2="6" />
              <line x1="4" x2="20" y1="12" y2="12" />
              <line x1="4" x2="20" y1="18" y2="18" />
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className={styles['mobile-overlay']}>
          <div
            className={styles['mobile-overlay__backdrop']}
            aria-hidden="true"
            onClick={closeMobileMenu}
          />
          <div
            id="mobile-navigation-drawer"
            ref={mobileDrawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className={styles['mobile-drawer']}
          >
            <div className={styles['mobile-drawer__header']}>
              <Link
                href="/"
                className={styles.header__logo}
                aria-label={`${siteConfig.name} home`}
                onClick={closeMobileMenu}
              >
                <Image
                  src={siteConfig.logos.worded}
                  alt={siteConfig.name}
                  width={180}
                  height={25}
                  unoptimized
                  className={styles['header__logo-img']}
                />
              </Link>

              <button
                ref={mobileCloseRef}
                type="button"
                className={styles['mobile-drawer__close']}
                aria-label="Close navigation menu"
                onClick={closeMobileMenu}
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>

            <nav aria-label="Mobile navigation" className={styles['mobile-drawer__nav']}>
              <ul className={styles['mobile-drawer__list']}>
                {siteConfig.nav.map((item) => {
                  if ('children' in item && item.children) {
                    return (
                      <li key={item.href} className={styles['mobile-drawer__item']}>
                        <button
                          type="button"
                          className={styles['mobile-drawer__accordion']}
                          aria-expanded={mobileServicesOpen}
                          aria-controls="mobile-services-submenu"
                          onClick={() => setMobileServicesOpen((prev) => !prev)}
                        >
                          <span>{item.label}</span>
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                            className={`${styles.header__chevron} ${
                              mobileServicesOpen ? styles['header__chevron--open'] : ''
                            }`}
                          >
                            <path d="m6 9 6 6 6-6" />
                          </svg>
                        </button>

                        {mobileServicesOpen && (
                          <ul
                            id="mobile-services-submenu"
                            className={styles['mobile-drawer__sublist']}
                          >
                            {item.children.map((child) => (
                              <li key={child.href}>
                                <Link
                                  href={child.href}
                                  className={styles['mobile-drawer__sublink']}
                                  onClick={closeMobileMenu}
                                >
                                  {child.icon && <ServiceBadge name={child.icon} size="xs" />}
                                  <span>{child.label}</span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    );
                  }

                  return (
                    <li key={item.href} className={styles['mobile-drawer__item']}>
                      <Link
                        href={item.href}
                        className={`${styles['mobile-drawer__link']} ${
                          isActive(item.href) ? styles['mobile-drawer__link--active'] : ''
                        }`}
                        aria-current={isActive(item.href) ? 'page' : undefined}
                        onClick={closeMobileMenu}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className={styles['mobile-drawer__footer']}>
              <Link
                href={siteConfig.cta.href}
                className={styles['mobile-drawer__cta']}
                onClick={closeMobileMenu}
              >
                {siteConfig.cta.label}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
