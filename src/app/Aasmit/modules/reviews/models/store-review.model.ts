import { ProductArtwork } from '@shared/models/product.model';
import { FitAnswerId } from '../data/fit-answers.data';
import { ReviewSummary } from './review.model';

/** A review as shoppers see it. */
export interface StoreReview {
  productReviewId: number;
  authorName: string;
  /** 1 to 5. */
  rating: number;
  title: string;
  text: string;
  /** Colour and size that were bought. */
  option: string;
  fit: FitAnswerId | null;
  photoUrls: string[];
  isVerified: boolean;
  helpfulCount: number;
  isHelpfulForMe: boolean;
  sellerReply: string | null;
  createdAt: string;
}

/** What shoppers write about, counted by the API. */
export interface ReviewHighlight {
  reviewTopicId: number;
  label: string;
  happyCount: number;
  unhappyCount: number;
}

export interface ProductReviewsAnswer {
  summary: ReviewSummary & { byFit: { fit: FitAnswerId; count: number }[] };
  highlights: ReviewHighlight[];
  reviews: { items: StoreReview[]; total: number };
}

/** A review together with its product. */
export interface ReviewWithProduct extends StoreReview {
  productId: number;
  productSlug: string;
  productName: string;
  isHidden: boolean;
}

/** A delivered product that has no review yet. */
export interface ReceivedProduct {
  productId: number;
  productSlug: string;
  name: string;
  color: string;
  size: string | null;
  imageUrl: string | null;
  artwork: ProductArtwork;
}

export interface MyReviews {
  toReview: ReceivedProduct[];
  written: ReviewWithProduct[];
}
