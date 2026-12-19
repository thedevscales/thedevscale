import Link from 'next/link';
import { GoogleStar, GoogleWordmark } from '@/components/icons/GoogleIcons';
import { GoogleReviewsCarousel } from '@/components/sections/GoogleReviewsCarousel';
import { siteConfig } from '@/config/site';
import { getGoogleReviews } from '@/lib/google-reviews';
import styles from './GoogleReviews.module.scss';

export async function GoogleReviews() {
  const data = await getGoogleReviews();

  if (!data || data.reviews.length === 0) {
    return null;
  }

  const leaveReviewHref = siteConfig.googleReviewUrl || '/review-us';
  const isExternalReviewUrl = Boolean(siteConfig.googleReviewUrl);

  return (
    <section className={styles.reviews} aria-labelledby="reviews-heading">
      <div className={styles.reviews__inner}>
        <div className={styles.reviews__layout}>
          <div className={styles.reviews__summary}>
            <h2 id="reviews-heading" className={styles.reviews__heading}>
              {data.rating.toFixed(1)} out of 5
            </h2>

            <div
              className={styles['reviews__summary-stars']}
              aria-label={`Rated ${data.rating.toFixed(1)} out of 5 stars`}
            >
              {Array.from({ length: 5 }, (_, index) => (
                <GoogleStar key={index} filled={index < Math.round(data.rating)} size={22} />
              ))}
            </div>

            <p className={styles.reviews__count}>
              Based on <strong>{data.userRatingCount}</strong> Google reviews
            </p>

            <div className={styles.reviews__wordmark}>
              <GoogleWordmark />
            </div>

            {isExternalReviewUrl ? (
              <a
                href={leaveReviewHref}
                target="_blank"
                rel="noopener noreferrer"
                className={styles['reviews__leave-btn']}
              >
                Leave us a review
              </a>
            ) : (
              <Link href={leaveReviewHref} className={styles['reviews__leave-btn']}>
                Leave us a review
              </Link>
            )}
          </div>

          <GoogleReviewsCarousel reviews={data.reviews} />
        </div>
      </div>
    </section>
  );
}
