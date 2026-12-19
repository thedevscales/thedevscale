'use client';

import { useState } from 'react';
import { GoogleGIcon, GoogleStar } from '@/components/icons/GoogleIcons';
import type { GooglePlaceReview } from '@/lib/google-reviews';
import styles from './GoogleReviews.module.scss';

interface GoogleReviewsCarouselProps {
  reviews: readonly GooglePlaceReview[];
}

const TRUNCATE_LENGTH = 135;

const AVATAR_TONES = ['#004a63', '#7c2d50', '#1a56db', '#0f766e', '#3730a3'] as const;

export function GoogleReviewsCarousel({ reviews }: GoogleReviewsCarouselProps) {
  const [startIndex, setStartIndex] = useState(0);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const canNavigate = reviews.length > 1;

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % reviews.length);
  };

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const visibleCount = Math.min(3, reviews.length);
  const visibleReviews = Array.from({ length: visibleCount }, (_, offset) => {
    const idx = (startIndex + offset) % reviews.length;
    return { review: reviews[idx], sourceIndex: idx };
  }).filter((item): item is { review: GooglePlaceReview; sourceIndex: number } =>
    Boolean(item.review),
  );

  return (
    <div className={styles.reviews__carousel}>
      {canNavigate && (
        <button
          type="button"
          className={`${styles['reviews__nav-btn']} ${styles['reviews__nav-btn--prev']}`}
          aria-label="Previous reviews"
          onClick={handlePrev}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>
      )}

      <ul className={styles.reviews__track}>
        {visibleReviews.map(({ review, sourceIndex }) => {
          const isExpanded = Boolean(expandedIds[review.id]);
          const needsTruncation = review.text.length > TRUNCATE_LENGTH;
          const displayText =
            needsTruncation && !isExpanded
              ? `${review.text.slice(0, TRUNCATE_LENGTH).trimEnd()}...`
              : review.text;

          const initial = review.authorName.trim().charAt(0).toUpperCase() || 'G';
          const avatarBg = AVATAR_TONES[sourceIndex % AVATAR_TONES.length];

          return (
            <li key={review.id} className={styles.reviews__card}>
              <div className={styles['reviews__card-top']}>
                <div className={styles.reviews__author}>
                  {review.authorPhotoUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={review.authorPhotoUrl}
                      alt={review.authorName}
                      width={40}
                      height={40}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className={styles.reviews__avatar}
                    />
                  ) : (
                    <span
                      className={styles['reviews__avatar-fallback']}
                      style={{ backgroundColor: avatarBg }}
                      aria-hidden="true"
                    >
                      {sourceIndex % 2 === 1 ? (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 12c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5Zm0 2c-3.33 0-10 1.67-10 5v3h20v-3c0-3.33-6.67-5-10-5Z" />
                        </svg>
                      ) : (
                        initial
                      )}
                    </span>
                  )}

                  <div className={styles['reviews__author-meta']}>
                    <span className={styles['reviews__author-name']}>{review.authorName}</span>
                    {review.relativeTime && (
                      <span className={styles.reviews__date}>{review.relativeTime}</span>
                    )}
                  </div>
                </div>

                <span className={styles['reviews__g-badge']}>
                  <GoogleGIcon size={18} />
                </span>
              </div>

              <div className={styles.reviews__stars} aria-label={`${review.rating} out of 5 stars`}>
                {Array.from({ length: 5 }, (_, index) => (
                  <GoogleStar key={index} filled={index < Math.round(review.rating)} size={17} />
                ))}
              </div>

              {review.text && (
                <div className={styles['reviews__body-wrap']}>
                  <p className={styles.reviews__quote}>{displayText}</p>
                  {needsTruncation && (
                    <button
                      type="button"
                      className={styles['reviews__read-more']}
                      aria-expanded={isExpanded}
                      onClick={() => toggleExpand(review.id)}
                    >
                      {isExpanded ? 'Show less' : 'Read more'}
                    </button>
                  )}
                </div>
              )}

              {review.googleMapsUri && (
                <a
                  href={review.googleMapsUri}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles['reviews__google-link']}
                >
                  View on Google
                </a>
              )}
            </li>
          );
        })}
      </ul>

      {canNavigate && (
        <button
          type="button"
          className={`${styles['reviews__nav-btn']} ${styles['reviews__nav-btn--next']}`}
          aria-label="Next reviews"
          onClick={handleNext}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      )}
    </div>
  );
}
