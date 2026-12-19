import type { GooglePlaceReview } from '@/lib/google-reviews';

// User-supplied reviews used while Google Places API credentials are not yet connected.
// Once GOOGLE_PLACES_API_KEY and GOOGLE_PLACE_ID are set, live API reviews take precedence.
export const googleReviews: readonly GooglePlaceReview[] = [
  {
    id: 'review-keyana-wilkins',
    authorName: 'Keyana Wilkins',
    authorPhotoUrl: null,
    authorUri: null,
    rating: 5,
    relativeTime: '1 year ago',
    text: 'Working with this SEO company has been a game-changer for our business. Their team is not only incredibly knowledgeable and strategic but also deeply loyal and committed to our long-term success. From the very beginning, they took the time to understand our goals, values, and industry, tailoring an SEO strategy that delivered real, measurable results.\n\nWhat sets them apart is their work ethic and consistency. They don’t just check boxes—they go the extra mile to make sure every aspect of our SEO, from keyword optimization to site performance and content strategy, is fully aligned with our growth goals. Their communication is excellent, and they provide clear, transparent reports that help us understand our progress every step of the way.\n\nWe’ve seen a significant boost in organic traffic, improved search rankings, and increased leads since partnering with them. If you’re looking for an SEO company that’s not only skilled but also genuinely invested in your success, this is the team you want on your side.\n\nHighly recommend!',
    googleMapsUri: null,
  },
  {
    id: 'review-jamila-burns',
    authorName: 'Jamila Burns',
    authorPhotoUrl: null,
    authorUri: null,
    rating: 5,
    relativeTime: '1 year ago',
    text: 'thedevscale is absolutely the best they have helped my business so much I referred them to all my friends',
    googleMapsUri: null,
  },
  {
    id: 'review-ajamsonic',
    authorName: 'AjamSonic',
    authorPhotoUrl: null,
    authorUri: null,
    rating: 5,
    relativeTime: '1 year ago',
    // CONFIRM: Mentions "Harry and Brand Center" from your pasted text — update if this should reference thedevscale.
    text: "My name is AJ. I'm giving a 5-star rating because Harry and Brand Center have done an amazing job taking care of my website, resolving errors, handling SEO, and sharing detailed monthly reports. I really loved the services provided and highly recommend them!",
    googleMapsUri: null,
  },
  {
    id: 'review-fahad-imtiaz',
    authorName: 'Fahad Imtiaz',
    authorPhotoUrl: null,
    authorUri: null,
    rating: 5,
    relativeTime: '1 year ago',
    // CONFIRM: Text was cut off after "increased leads, and" in your paste — provide the full sentence if available.
    text: 'ANA at thedevscale provided exceptional support with tailored strategies that boosted our search rankings and increased leads.',
    googleMapsUri: null,
  },
  {
    id: 'review-michelle-baldwin',
    authorName: 'Michelle Baldwin',
    authorPhotoUrl: null,
    authorUri: null,
    rating: 5,
    relativeTime: '1 year ago',
    // CONFIRM: Text was cut off after "They are responsive," in your paste — provide the full sentence if available.
    text: "thedevscale has been managing our SEO for the last two months and we've been thoroughly impressed by their work. They are responsive and thorough.",
    googleMapsUri: null,
  },
];
