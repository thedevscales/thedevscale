'use client';

import { useEffect, useState } from 'react';
import styles from './ReviewUs.module.scss';

interface ReviewUsClientProps {
  reviewUrl: string;
  qrSvg: string;
  siteName: string;
}

export function ReviewUsClient({ reviewUrl, qrSvg, siteName }: ReviewUsClientProps) {
  const hasExternalUrl = Boolean(reviewUrl);
  const [redirectPaused, setRedirectPaused] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(4);

  useEffect(() => {
    if (!hasExternalUrl || redirectPaused) return;

    if (secondsLeft <= 0) {
      window.location.href = reviewUrl;
      return;
    }

    const timer = window.setTimeout(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [hasExternalUrl, redirectPaused, secondsLeft, reviewUrl]);

  const handlePrint = () => {
    setRedirectPaused(true);
    window.print();
  };

  return (
    <div className={styles['review-us__card']}>
      <div
        className={styles['review-us__qr']}
        dangerouslySetInnerHTML={{ __html: qrSvg }}
        aria-label={`QR code to leave a Google review for ${siteName}`}
      />

      <p className={styles['review-us__caption']}>
        Scan this QR code with your phone camera to open our Google review page.
      </p>

      {hasExternalUrl ? (
        <div className={styles['review-us__actions']}>
          <a
            href={reviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles['review-us__primary']}
          >
            Continue to Google Reviews
          </a>

          <button type="button" onClick={handlePrint} className={styles['review-us__secondary']}>
            Print QR Code
          </button>

          {!redirectPaused && (
            <div className={styles['review-us__countdown']}>
              <span>Redirecting in {secondsLeft}s...</span>
              <button
                type="button"
                onClick={() => setRedirectPaused(true)}
                className={styles['review-us__pause']}
              >
                Stay on page to print
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className={styles['review-us__actions']}>
          <p className={styles['review-us__notice']}>
            Set <code>NEXT_PUBLIC_GOOGLE_REVIEW_URL</code> (or <code>GOOGLE_REVIEW_URL</code>) to
            enable automatic redirect to your Google Business Profile review form.
          </p>
          <button type="button" onClick={handlePrint} className={styles['review-us__secondary']}>
            Print QR Code
          </button>
        </div>
      )}
    </div>
  );
}
