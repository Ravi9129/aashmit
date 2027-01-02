import { FitAnswerId } from '../data/fit-answers.data';

export interface ProductReview {
  id: string;
  productId: string;
  customerId: string;
  author: string;
  /** 1 to 5. */
  rating: number;
  title: string;
  text: string;
  /** Colour and size that was bought, for example "Maroon, M". */
  option: string;
  createdOn: string;
  /** Only for products with sizes. */
  fit?: FitAnswerId;
  /** Small photos from the shopper. */
  photoUrls?: string[];
  /** The product was delivered to this shopper. Sample reviews do not have it. */
  isVerified?: boolean;
  /** Shoppers who marked it helpful. */
  helpfulFor: string[];
  sellerReply?: string;
  /** Hidden by the master team. */
  isHidden: boolean;
}

/** What the shopper fills in. */
export type ReviewDetails = Pick<ProductReview, 'rating' | 'title' | 'text' | 'photoUrls' | 'fit'>;

export interface ReviewSummary {
  average: number;
  count: number;
  /** Number of reviews for 5, 4, 3, 2 and 1 stars. */
  byStars: { stars: number; count: number }[];
}

export interface ProductQuestion {
  id: string;
  productId: string;
  customerId: string;
  question: string;
  askedOn: string;
  answer?: string;
  isHidden: boolean;
}
