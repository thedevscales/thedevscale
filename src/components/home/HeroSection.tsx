import Image from 'next/image';
import Link from 'next/link';
import type { HomeContent } from '@/content/home';
import styles from './HeroSection.module.scss';

interface HeroSectionProps {
  data: HomeContent['hero'];
}

export function HeroSection({ data }: HeroSectionProps) {
  const showDevPlaceholder = !data.media && process.env.NODE_ENV === 'development';
  const hasRightColumn = Boolean(data.media) || showDevPlaceholder;

  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.hero__inner}>
        <div
          className={`${styles.hero__grid} ${hasRightColumn ? styles['hero__grid--split'] : ''}`}
        >
          <div className={styles.hero__content}>
            <p className={styles.hero__eyebrow}>{data.eyebrow}</p>
            <h1 id="hero-heading" className={styles.hero__title}>
              {data.headline}
            </h1>
            <p className={styles.hero__subtext}>{data.subtext}</p>

            <div className={styles.hero__actions}>
              <Link href={data.primaryCta.href} className={styles['hero__cta-primary']}>
                {data.primaryCta.label}
              </Link>
              <Link href={data.secondaryCta.href} className={styles['hero__cta-secondary']}>
                {data.secondaryCta.label}
              </Link>
            </div>
          </div>

          {data.media && (
            <div className={styles.hero__media}>
              <Image
                src={data.media.src}
                alt={data.media.alt}
                width={data.media.width}
                height={data.media.height}
                sizes="(max-width: 1024px) 100vw, 45vw"
                priority
                className={styles['hero__media-img']}
              />
            </div>
          )}

          {showDevPlaceholder && (
            <div className={styles['hero__media-slot']} aria-hidden="true">
              <div className={styles['hero__media-slot-inner']}>
                <span className={styles['hero__media-slot-label']}>Dev placeholder</span>
                <p className={styles['hero__media-slot-text']}>
                  Project screenshot or photo slot. Set <code>hero.media</code> in{' '}
                  <code>src/content/home.ts</code>.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
