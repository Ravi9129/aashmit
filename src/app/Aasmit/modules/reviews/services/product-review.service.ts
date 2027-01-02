import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { ApiQuery } from '@shared/api/utils/api-params';
import { SessionService } from '@users/core/services/session.service';
import { ReviewDetails } from '../models/review.model';
import { MyReviews, ProductReviewsAnswer } from '../models/store-review.model';

/** Reviews of products, and those of the signed-in shopper. */
@Injectable({ providedIn: 'root' })
export class ProductReviewService {
  private readonly api = inject(ApiClient);
  private readonly customerId = inject(SessionService).customerId;

  readonly mine = this.api.load<MyReviews>(
    () => (this.customerId() ? '/customer/reviews' : undefined),
    { toReview: [], written: [] },
  );

  reviewsOf(slug: () => string, query: () => ApiQuery): ApiData<ProductReviewsAnswer | null> {
    return this.api.load<ProductReviewsAnswer, ProductReviewsAnswer | null>(
      () => ({ path: `/store/products/${encodeURIComponent(slug())}/reviews`, query: query() }),
      null,
    );
  }

  /** Writes the review of a delivered product, or changes it. */
  async save(productId: number, details: ReviewDetails): Promise<void> {
    await this.api.send(this.api.put(`/customer/reviews/${productId}`, details));
    this.mine.reload();
  }

  async setHelpful(productReviewId: number, isHelpful: boolean): Promise<void> {
    await this.api.send(
      this.api.put(`/customer/helpful-reviews/${productReviewId}`, { isHelpful }),
    );
  }
}
