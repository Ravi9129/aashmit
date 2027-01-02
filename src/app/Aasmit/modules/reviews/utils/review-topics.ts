import { REVIEW_TOPICS, ReviewTopicId } from '../data/review-topics.data';
import { ProductReview } from '../models/review.model';

/** One opinion is not a pattern. */
const MINIMUM_REVIEWS = 2;

export interface ReviewHighlight {
  id: ReviewTopicId;
  label: string;
  /** Reviews with 4 or 5 stars that mention it. */
  happy: number;
  /** Reviews with 1 to 3 stars that mention it. */
  unhappy: number;
}

export function mentions({ title, text }: ProductReview, topicId: ReviewTopicId): boolean {
  const words = `${title} ${text}`.toLowerCase().split(/[^\p{L}]+/u);
  const topic = REVIEW_TOPICS.find(({ id }) => id === topicId);
  return !!topic?.words.some((word) => words.includes(word));
}

/** Only what several reviews really say. The most mentioned comes first. */
export function reviewHighlights(reviews: readonly ProductReview[]): ReviewHighlight[] {
  return REVIEW_TOPICS.map(({ id, label }) => {
    const found = reviews.filter((review) => mentions(review, id));
    const happy = found.filter(({ rating }) => rating >= 4).length;
    return { id, label, happy, unhappy: found.length - happy };
  })
    .filter(({ happy, unhappy }) => happy + unhappy >= MINIMUM_REVIEWS)
    .sort((a, b) => b.happy + b.unhappy - (a.happy + a.unhappy));
}
