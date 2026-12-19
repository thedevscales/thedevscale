import type { Metadata } from 'next';
import Link from 'next/link';
import { GoogleGIcon, GoogleStar, GoogleWordmark } from '@/components/icons/GoogleIcons';
import { siteConfig } from '@/config/site';
import { getGoogleReviews } from '@/lib/google-reviews';
import styles from './ReviewsPage.module.scss';

export const metadata: Metadata = {
  title: 'Reviews',
  description: `Verified Google reviews for ${siteConfig.name}.`,
  alternates: { canonical: '/reviews' },
  openGraph: {
    url: `${siteConfig.url}/reviews`,
    title: `Reviews | ${siteConfig.name}`,
    description: `Verified Google reviews for ${siteConfig.name}.`,
    images: [{ url: siteConfig.logos.worded, width: 1661, height: 232, alt: siteConfig.name }],
  },
};

export default async function ReviewsPage() {
  const data = await getGoogleReviews();
  const leaveReviewHref = siteConfig.googleReviewUrl || '/review-us';
  const isExternalReviewUrl = Boolean(siteConfig.googleReviewUrl);

  return (
    <div className={styles['reviews-page']}>
      <section className={styles['reviews-page__hero']}>
        <div className={styles['reviews-page__inner']}>
          <p className={styles['reviews-page__eyebrow']}>Reviews</p>
          <h1 className={styles['reviews-page__title']}>Client reviews on Google</h1>

          {data ? (
            <div className={styles['reviews-page__summary']}>
              <div className={styles['reviews-page__rating-row']}>
                <span className={styles['reviews-page__score']}>{data.rating.toFixed(1)}</span>
                <div
                  className={styles['reviews-page__stars']}
                  aria-label={`Rated ${data.rating.toFixed(1)} out of 5 stars`}
                >
                  {Array.from({ length: 5 }, (_, index) => (
                    <GoogleStar key={index} filled={index < Math.round(data.rating)} size={22} />
                  ))}
                </div>
                <GoogleWordmark />
              </div>

              <p className={styles['reviews-page__count']}>
                Based on <strong>{data.userRatingCount}</strong> Google reviews
              </p>

              {isExternalReviewUrl ? (
                <a
                  href={leaveReviewHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles['reviews-page__cta']}
                >
                  Leave us a review
                </a>
              ) : (
                <Link href={leaveReviewHref} className={styles['reviews-page__cta']}>
                  Leave us a review
                </Link>
              )}
            </div>
          ) : (
            <div className={styles['reviews-page__empty']}>
              <p className={styles['reviews-page__empty-text']}>
                Live Google Business Profile reviews will appear here once{' '}
                <code>GOOGLE_PLACES_API_KEY</code> and <code>GOOGLE_PLACE_ID</code> are configured.
              </p>
              <Link href="/contact" className={styles['reviews-page__cta']}>
                Contact Us
              </Link>
            </div>
          )}
        </div>
      </section>

      {data && data.reviews.length > 0 && (
        <section className={styles['reviews-page__section']} aria-label="All Google reviews">
          <div className={styles['reviews-page__inner']}>
            <ul className={styles['reviews-page__grid']}>
              {data.reviews.map((review) => {
                const initial = review.authorName.trim().charAt(0).toUpperCase() || 'G';

                return (
                  <li key={review.id} className={styles['reviews-page__card']}>
                    <div className={styles['reviews-page__card-top']}>
                      <div className={styles['reviews-page__author']}>
                        {review.authorPhotoUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={review.authorPhotoUrl}
                            alt={review.authorName}
                            width={40}
                            height={40}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className={styles['reviews-page__avatar']}
                          />
                        ) : (
                          <span
                            className={styles['reviews-page__avatar-fallback']}
                            aria-hidden="true"
                          >
                            {initial}
                          </span>
                        )}

                        <div>
                          <div className={styles['reviews-page__author-name']}>
                            {review.authorName}
                          </div>
                          {review.relativeTime && (
                            <div className={styles['reviews-page__date']}>
                              {review.relativeTime}
                            </div>
                          )}
                        </div>
                      </div>

                      <GoogleGIcon size={20} />
                    </div>

                    <div
                      className={styles['reviews-page__stars']}
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({ length: 5 }, (_, index) => (
                        <GoogleStar
                          key={index}
                          filled={index < Math.round(review.rating)}
                          size={17}
                        />
                      ))}
                    </div>

                    {review.text && <p className={styles['reviews-page__quote']}>{review.text}</p>}

                    {review.googleMapsUri && (
                      <a
                        href={review.googleMapsUri}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles['reviews-page__google-link']}
                      >
                        View on Google
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}
    </div>
  );
}
