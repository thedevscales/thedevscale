'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ServiceIcon } from '@/components/icons/ServiceIcon';
import type {
  PortfolioImage,
  PortfolioItem,
  PortfolioServiceId,
  PortfolioServiceSection,
} from '@/content/portfolio';
import styles from './Portfolio.module.scss';

type NavId = 'all' | PortfolioServiceId;

// Service pages that explain how a non-visual deliverable is produced (internal linking)
const servicePageFor: Partial<Record<PortfolioServiceId, string>> = {
  'web-development': '/services/website-design-development',
  seo: '/services/seo',
  'virtual-assistant': '/services/virtual-assistant-services',
  'content-writing': '/services/content-marketing',
  'digital-marketing': '/services/social-media-marketing',
};

interface PortfolioClientProps {
  services: readonly PortfolioServiceSection[];
  items: readonly PortfolioItem[];
}

interface ZoomState {
  image: PortfolioImage;
  title: string;
  closing: boolean;
}

function PortfolioServiceIcon({ service }: { service: PortfolioServiceId }) {
  switch (service) {
    case 'web-development':
      return <ServiceIcon name="code" size={28} />;
    case 'mobile-app-development':
      return (
        <svg
          width={28}
          height={28}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.75}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="7" y="2" width="10" height="20" rx="2" ry="2" />
          <line x1="12" y1="18" x2="12.01" y2="18" />
        </svg>
      );
    case 'seo':
      return <ServiceIcon name="search" size={28} />;
    case 'virtual-assistant':
      return <ServiceIcon name="headphones" size={28} />;
    case 'rpo-staffing':
      return (
        <svg
          width={28}
          height={28}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.75}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case 'content-writing':
      return <ServiceIcon name="file-text" size={28} />;
    case 'digital-marketing':
      return <ServiceIcon name="megaphone" size={28} />;
  }
}

export function PortfolioClient({ services, items }: PortfolioClientProps) {
  const [activeId, setActiveId] = useState<NavId>('all');
  const [leavingId, setLeavingId] = useState<NavId | null>(null);
  const [transitionKey, setTransitionKey] = useState(0);
  const [zoomed, setZoomed] = useState<ZoomState | null>(null);

  const navRefs = useRef<Partial<Record<NavId, HTMLAnchorElement | null>>>({});
  const stageRef = useRef<HTMLDivElement | null>(null);
  const leaveTimerRef = useRef<number | null>(null);
  const closeZoomTimerRef = useRef<number | null>(null);

  const navItems: readonly { id: NavId; label: string; href: string }[] = [
    { id: 'all', label: 'All', href: '#top' },
    ...services.map((service) => ({
      id: service.id,
      label: service.label,
      href: `#${service.id}`,
    })),
  ];

  const selectService = (nextId: NavId, updateHash = true) => {
    if (nextId === activeId) {
      if (nextId === 'all') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    if (leaveTimerRef.current !== null) {
      window.clearTimeout(leaveTimerRef.current);
    }

    setLeavingId(activeId);
    setActiveId(nextId);
    setTransitionKey((k) => k + 1);

    leaveTimerRef.current = window.setTimeout(() => {
      setLeavingId(null);
    }, 360);

    if (updateHash) {
      if (nextId === 'all') {
        if (window.location.hash) {
          window.history.replaceState(null, '', window.location.pathname);
        }
      } else if (window.location.hash !== `#${nextId}`) {
        window.history.replaceState(null, '', `#${nextId}`);
      }
    }

    if (nextId === 'all') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (stageRef.current) {
      const top = stageRef.current.getBoundingClientRect().top + window.scrollY - 132;
      if (window.scrollY > top + 40 || window.scrollY < top - 120) {
        window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      }
    }
  };

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, id: NavId) => {
    event.preventDefault();
    selectService(id, true);
  };

  const openZoom = (item: PortfolioItem) => {
    if (!item.image) return;
    if (closeZoomTimerRef.current !== null) {
      window.clearTimeout(closeZoomTimerRef.current);
    }
    setZoomed({ image: item.image, title: item.title, closing: false });
  };

  const closeZoom = () => {
    if (!zoomed || zoomed.closing) return;
    setZoomed({ ...zoomed, closing: true });
    closeZoomTimerRef.current = window.setTimeout(() => {
      setZoomed(null);
    }, 200);
  };

  // Sync with initial URL hash and hashchange events
  useEffect(() => {
    const validIds = new Set<string>(services.map((s) => s.id));

    const applyHash = () => {
      const hash = window.location.hash.replace(/^#/, '');
      if (hash && validIds.has(hash)) {
        setActiveId(hash as PortfolioServiceId);
      } else if (!hash) {
        setActiveId('all');
      }
    };

    applyHash();
    window.addEventListener('hashchange', applyHash);
    return () => window.removeEventListener('hashchange', applyHash);
  }, [services]);

  // Keep active pill visible in horizontally scrollable mobile nav
  useEffect(() => {
    const activeEl = navRefs.current[activeId];
    if (activeEl) {
      activeEl.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
    }
  }, [activeId]);

  // Handle Escape key and body scroll lock for zoomed image
  useEffect(() => {
    if (!zoomed) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeZoom();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  });

  const serviceLabels = new Map(services.map((service) => [service.id, service.label]));

  const renderSectionsFor = (viewId: NavId) => {
    const visibleServices =
      viewId === 'all' ? services : services.filter((service) => service.id === viewId);

    return visibleServices.map((service) => {
      const sectionItems = items.filter((item) => item.service === service.id);
      if (sectionItems.length === 0) return null;

      return (
        <section
          key={service.id}
          id={viewId === activeId ? service.id : undefined}
          aria-labelledby={viewId === activeId ? `${service.id}-heading` : undefined}
          className={styles['portfolio__service-section']}
        >
          <div className={styles.portfolio__inner}>
            <header className={styles['portfolio__section-header']}>
              <h2
                id={viewId === activeId ? `${service.id}-heading` : undefined}
                className={styles['portfolio__section-title']}
              >
                {service.label}
              </h2>
              <p className={styles['portfolio__section-desc']}>{service.description}</p>
            </header>

            <ul className={styles.portfolio__grid}>
              {sectionItems.map((item) => {
                const isClient = item.type === 'client';
                const isFramework = !item.image && !isClient;
                const badgeLabel = isClient
                  ? 'Client work'
                  : isFramework
                    ? 'Service framework'
                    : 'Concept build';
                const proofUrl =
                  item.proofUrl?.trim() || (isFramework ? servicePageFor[item.service] : undefined);
                const isExternalProof = Boolean(
                  proofUrl && (proofUrl.startsWith('http://') || proofUrl.startsWith('https://')),
                );

                return (
                  <li key={item.id} className={styles.portfolio__card}>
                    {item.image ? (
                      <button
                        type="button"
                        onClick={() => openZoom(item)}
                        aria-label={`Zoom ${item.title} layout`}
                        className={styles['portfolio__media-trigger']}
                      >
                        {item.image.frame === 'mobile' ? (
                          <div className={styles['portfolio__phone-stage']}>
                            <div className={styles['portfolio__phone-frame']}>
                              <div
                                className={styles['portfolio__phone-notch']}
                                aria-hidden="true"
                              />
                              <Image
                                src={item.image.src}
                                alt={item.image.alt}
                                width={item.image.width}
                                height={item.image.height}
                                loading="lazy"
                                sizes="(max-width: 768px) 60vw, (max-width: 1024px) 30vw, 220px"
                                className={styles['portfolio__phone-img']}
                              />
                            </div>
                          </div>
                        ) : (
                          <div className={styles['portfolio__browser-frame']}>
                            <div className={styles['portfolio__browser-bar']} aria-hidden="true">
                              <span className={styles['portfolio__browser-dot']} />
                              <span className={styles['portfolio__browser-dot']} />
                              <span className={styles['portfolio__browser-dot']} />
                            </div>
                            <div className={styles['portfolio__browser-media']}>
                              <Image
                                src={item.image.src}
                                alt={item.image.alt}
                                width={item.image.width}
                                height={item.image.height}
                                loading="lazy"
                                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                className={styles['portfolio__browser-img']}
                              />
                            </div>
                          </div>
                        )}
                        <span className={styles['portfolio__zoom-hint']} aria-hidden="true">
                          Click to zoom
                        </span>
                      </button>
                    ) : (
                      <div className={styles['portfolio__placeholder-cover']} aria-hidden="true">
                        <span className={styles['portfolio__placeholder-icon']}>
                          <PortfolioServiceIcon service={item.service} />
                        </span>
                        <span className={styles['portfolio__placeholder-label']}>
                          {serviceLabels.get(item.service)}
                        </span>
                      </div>
                    )}

                    <div className={styles['portfolio__card-body']}>
                      <div className={styles['portfolio__card-meta']}>
                        <span
                          className={
                            isClient
                              ? styles['portfolio__client-badge']
                              : styles['portfolio__concept-badge']
                          }
                        >
                          {badgeLabel}
                        </span>
                        <span className={styles['portfolio__category-label']}>{item.category}</span>
                      </div>

                      <h3 className={styles['portfolio__card-title']}>
                        {proofUrl ? (
                          isExternalProof ? (
                            <a
                              href={proofUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={styles['portfolio__card-link']}
                            >
                              {item.title}
                            </a>
                          ) : (
                            <Link href={proofUrl} className={styles['portfolio__card-link']}>
                              {item.title}
                            </Link>
                          )
                        ) : (
                          item.title
                        )}
                      </h3>

                      <p className={styles['portfolio__card-summary']}>{item.description}</p>

                      {proofUrl && (
                        <div className={styles['portfolio__card-footer']}>
                          {isExternalProof ? (
                            <a
                              href={proofUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={styles['portfolio__proof-link']}
                            >
                              View proof &rarr;
                            </a>
                          ) : (
                            <Link href={proofUrl} className={styles['portfolio__proof-link']}>
                              {isFramework ? 'How we deliver this' : 'View project'} &rarr;
                            </Link>
                          )}
                        </div>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      );
    });
  };

  return (
    <>
      <div className={styles['portfolio__nav-wrap']}>
        <div className={styles.portfolio__inner}>
          <nav aria-label="Portfolio service sections" className={styles.portfolio__nav}>
            <ul className={styles['portfolio__nav-list']}>
              {navItems.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id} className={styles['portfolio__nav-item']}>
                    <a
                      ref={(el) => {
                        navRefs.current[item.id] = el;
                      }}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.id)}
                      aria-current={isActive ? 'location' : undefined}
                      className={`${styles['portfolio__nav-link']} ${
                        isActive ? styles['portfolio__nav-link--active'] : ''
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>

      <div ref={stageRef} className={styles.portfolio__stage}>
        {leavingId !== null && (
          <div
            key={`leave-${leavingId}-${transitionKey}`}
            aria-hidden="true"
            className={`${styles.portfolio__sections} ${styles['portfolio__pane--leaving']}`}
          >
            {renderSectionsFor(leavingId)}
          </div>
        )}

        <div
          key={`enter-${activeId}-${transitionKey}`}
          className={`${styles.portfolio__sections} ${
            transitionKey > 0 ? styles['portfolio__pane--entering'] : ''
          }`}
        >
          {renderSectionsFor(activeId)}
        </div>
      </div>

      {zoomed && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${zoomed.title} zoomed preview`}
          onClick={closeZoom}
          className={`${styles.portfolio__lightbox} ${
            zoomed.closing ? styles['portfolio__lightbox--closing'] : ''
          }`}
        >
          <button
            type="button"
            onClick={closeZoom}
            aria-label="Close zoomed preview"
            className={styles['portfolio__lightbox-close']}
          >
            &times;
          </button>

          <figure
            className={`${styles['portfolio__lightbox-figure']} ${
              zoomed.closing ? styles['portfolio__lightbox-figure--closing'] : ''
            }`}
          >
            <Image
              src={zoomed.image.src}
              alt={zoomed.image.alt}
              width={zoomed.image.width}
              height={zoomed.image.height}
              sizes="95vw"
              priority
              className={styles['portfolio__lightbox-img']}
            />
            <figcaption className={styles['portfolio__lightbox-caption']}>
              {zoomed.title}
            </figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
