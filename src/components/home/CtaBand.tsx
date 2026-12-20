import { SmartLink } from '@/components/ui/SmartLink';
import { ArrowIcon } from '@/components/ui/ArrowIcon';
import type { CtaLink } from '@/content/home';
import styles from './CtaBand.module.scss';

export interface CtaBandData {
  eyebrow?: string;
  heading: string;
  body: string;
  primary: CtaLink;
  secondary?: CtaLink;
}

export function CtaBand({ data }: { data: CtaBandData }) {
  return (
    <section className={styles.cta} aria-labelledby="cta-heading">
      <div className={styles.cta__inner}>
        <div className={styles.cta__panel}>
          <div className={styles.cta__copy}>
            {data.eyebrow && <p className={styles.cta__eyebrow}>{data.eyebrow}</p>}
            <h2 id="cta-heading" className={styles.cta__heading}>
              {data.heading}
            </h2>
            <p className={styles.cta__body}>{data.body}</p>
          </div>
          <div className={styles.cta__actions}>
            <SmartLink href={data.primary.href} className="btn btn--signal">
              {data.primary.label}
              <ArrowIcon />
            </SmartLink>
            {data.secondary && (
              <SmartLink href={data.secondary.href} className="btn btn--ghost-light">
                {data.secondary.label}
              </SmartLink>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
