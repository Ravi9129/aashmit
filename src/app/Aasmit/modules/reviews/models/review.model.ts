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
  /** Shoppers who marked it helpful. */
  helpfulFor: string[];
  sellerReply?: string;
  /** Hidden by the master team. */
  isHidden: boolean;
}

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
