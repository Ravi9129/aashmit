import { ReviewWithProduct } from './store-review.model';
import { StoreQuestion } from './store-question.model';

export type TeamReview = ReviewWithProduct;

export interface TeamQuestion extends StoreQuestion {
  productId: number;
  productSlug: string;
  productName: string;
  isHidden: boolean;
}
