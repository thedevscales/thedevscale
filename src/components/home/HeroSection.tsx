import Image from 'next/image';
import Link from 'next/link';
import { SmartLink } from '@/components/ui/SmartLink';
import { ArrowIcon, CheckIcon } from '@/components/ui/ArrowIcon';
import type { HomeContent } from '@/content/home';
import styles from './HeroSection.module.scss';

interface HeroSectionProps {
  data: HomeContent['hero'];
}

export function HeroSection({ data }: HeroSectionProps) {
  const [main, secondary, phone] = data.shots;

  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.hero__glow} aria-hidden="true" />
      <div className={styles.hero__grid}>
        <div className={styles.hero__content}>
          <p className={styles.hero__eyebrow}>
            <span className={styles.hero__pulse} aria-hidden="true" />
            {data.eyebrow}
          </p>
          <h1 id="hero-heading" className={styles.hero__title}>
            {data.headline} <span className={styles.hero__highlight}>{data.highlight}</span>
          </h1>
          <p className={styles.hero__subtext}>{data.subtext}</p>

          <div className={styles.hero__actions}>
            <SmartLink href={data.primaryCta.href} className="btn btn--signal">
              {data.primaryCta.label}
              <ArrowIcon />
            </SmartLink>
            <Link href={data.secondaryCta.href} className="btn btn--ghost-light">
              {data.secondaryCta.label}
            </Link>
          </div>

          <ul className={styles.hero__assurances}>
            {data.assurances.map((item) => (
              <li key={item}>
                <span className={styles.hero__check}>
                  <CheckIcon size={13} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.hero__visual} aria-label="Examples of our recent work">
          {main && (
            <div className={`frame-browser ${styles['hero__shot-main']}`}>
              <div className="frame-browser__bar" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <Image
                src={main.src}
                alt={main.alt}
                width={main.width}
                height={main.height}
                priority
                sizes="(max-width: 1024px) 90vw, 560px"
              />
            </div>
          )}
          {secondary && (
            <div className={`frame-browser ${styles['hero__shot-secondary']}`}>
              <div className="frame-browser__bar" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <Image
                src={secondary.src}
                alt={secondary.alt}
                width={secondary.width}
                height={secondary.height}
                sizes="(max-width: 1024px) 60vw, 340px"
              />
            </div>
          )}
          {phone && (
            <div className={`frame-phone ${styles['hero__shot-phone']}`}>
              <Image
                src={phone.src}
                alt={phone.alt}
                width={phone.width}
                height={phone.height}
                sizes="(max-width: 1024px) 30vw, 170px"
              />
            </div>
          )}
          <div className={styles.hero__tag} aria-hidden="true">
            <span className={styles['hero__tag-dot']} />
            Designed, built &amp; marketed by one team
          </div>
        </div>
      </div>
    </section>
  );
}
