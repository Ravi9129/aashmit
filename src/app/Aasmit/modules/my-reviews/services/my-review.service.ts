import { inject, Injectable } from '@angular/core';
import { OrderLine } from '@modules/orders/models/order.model';
import { OrderService } from '@modules/orders/services/order.service';
import { ProductReview } from '@modules/reviews/models/review.model';
import { ReviewService } from '@modules/reviews/services/review.service';

/** Products a shopper received, split into reviewed and not reviewed. */
@Injectable({ providedIn: 'root' })
export class MyReviewService {
  private readonly order = inject(OrderService);
  private readonly review = inject(ReviewService);

  /** Each product once, newest order first. */
  toReview(customerId: string): OrderLine[] {
    const lines = new Map<string, OrderLine>();
    this.order
      .ordersByCustomer(customerId)
      .filter(({ status }) => status === 'delivered')
      .flatMap((order) => order.lines)
      .filter(({ productId }) => !this.review.reviewBy(customerId, productId))
      .forEach((line) => {
        if (!lines.has(line.productId)) lines.set(line.productId, line);
      });
    return [...lines.values()];
  }

  written(customerId: string): ProductReview[] {
    return this.review.reviews().filter((review) => review.customerId === customerId);
  }
}
