import { googleReviews } from '@/content/reviews';

export interface GooglePlaceReview {
  id: string;
  authorName: string;
  authorPhotoUrl: string | null;
  authorUri: string | null;
  rating: number;
  relativeTime: string;
  text: string;
  googleMapsUri: string | null;
}

export interface GoogleReviewsData {
  rating: number;
  userRatingCount: number;
  googleMapsUri: string | null;
  reviews: readonly GooglePlaceReview[];
}

interface PlacesApiReview {
  name?: string;
  relativePublishTimeDescription?: string;
  rating?: number;
  text?: { text?: string };
  originalText?: { text?: string };
  authorAttribution?: {
    displayName?: string;
    uri?: string;
    photoUri?: string;
  };
  googleMapsUri?: string;
}

interface PlacesApiResponse {
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews?: PlacesApiReview[];
}

export async function getGoogleReviews(): Promise<GoogleReviewsData | null> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;

  if (!apiKey || !placeId) {
    if (googleReviews.length === 0) {
      return null;
    }

    const totalRating = googleReviews.reduce((sum, item) => sum + item.rating, 0);
    return {
      rating: totalRating / googleReviews.length,
      userRatingCount: googleReviews.length,
      googleMapsUri: null,
      reviews: googleReviews,
    };
  }

  try {
    const response = await fetch(
      `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`,
      {
        headers: {
          'X-Goog-Api-Key': apiKey,
          'X-Goog-FieldMask': 'rating,userRatingCount,reviews,googleMapsUri',
        },
        next: { revalidate: 86400 },
      },
    );

    if (!response.ok) {
      return null;
    }

    const data = (await response.json()) as PlacesApiResponse;

    if (!data.reviews || data.reviews.length === 0 || typeof data.rating !== 'number') {
      return null;
    }

    const reviews: GooglePlaceReview[] = data.reviews.map((review, index) => ({
      id: review.name ?? `google-review-${index}`,
      authorName: review.authorAttribution?.displayName ?? 'Google User',
      authorPhotoUrl: review.authorAttribution?.photoUri ?? null,
      authorUri: review.authorAttribution?.uri ?? null,
      rating: typeof review.rating === 'number' ? review.rating : 5,
      relativeTime: review.relativePublishTimeDescription ?? '',
      text: review.text?.text ?? review.originalText?.text ?? '',
      googleMapsUri: review.googleMapsUri ?? data.googleMapsUri ?? null,
    }));

    return {
      rating: data.rating,
      userRatingCount: data.userRatingCount ?? reviews.length,
      googleMapsUri: data.googleMapsUri ?? null,
      reviews,
    };
  } catch {
    return null;
  }
}
