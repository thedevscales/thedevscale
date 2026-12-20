import type { GooglePlaceReview } from '@/lib/google-reviews';

// Static fallback reviews, used only while GOOGLE_PLACES_API_KEY and GOOGLE_PLACE_ID are not set.
// Only add reviews left for thedevscale on its own Google Business Profile, copied word for word.
// When this list is empty and the API is not connected, the reviews section, the /reviews page
// link and its sitemap entry are hidden automatically. Live API reviews always take precedence.
export const googleReviews: readonly GooglePlaceReview[] = [];
