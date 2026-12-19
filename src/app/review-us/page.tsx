import type { Metadata } from 'next';
import QRCode from 'qrcode';
import { siteConfig } from '@/config/site';
import { ReviewUsClient } from './ReviewUsClient';
import styles from './ReviewUs.module.scss';

export const metadata: Metadata = {
  title: 'Review Us',
  description: `Leave a Google review for ${siteConfig.name}.`,
  robots: { index: false, follow: false },
};

export default async function ReviewUsPage() {
  const targetUrl = siteConfig.googleReviewUrl || `${siteConfig.url}/review-us`;
  const qrSvg = await QRCode.toString(targetUrl, {
    type: 'svg',
    margin: 2,
    width: 220,
    color: {
      dark: '#0a0a2e',
      light: '#ffffff',
    },
  });

  return (
    <section className={styles['review-us']}>
      <div className={styles['review-us__inner']}>
        <p className={styles['review-us__eyebrow']}>Feedback</p>
        <h1 className={styles['review-us__title']}>Leave us a Google review</h1>
        <p className={styles['review-us__intro']}>
          If you have worked with {siteConfig.name}, your honest feedback helps other businesses
          know what to expect.
        </p>

        <ReviewUsClient
          reviewUrl={siteConfig.googleReviewUrl}
          qrSvg={qrSvg}
          siteName={siteConfig.name}
        />
      </div>
    </section>
  );
}
