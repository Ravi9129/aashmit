import { computed, inject, Injectable } from '@angular/core';
import { OrderLine } from '@modules/orders/models/order.model';
import { OrderService } from '@modules/orders/services/order.service';
import { LocalCollectionService } from '@shared/services/local-collection.service';
import { optionLabel } from '@shared/utils/product-variants';
import { ReviewSummary } from '../models/review.model';
import { SAMPLE_PRODUCT_REVIEWS } from '../data/reviews.data';
import { ProductReview } from '../models/review.model';

type ReviewDetails = Pick<ProductReview, 'rating' | 'title' | 'text'>;

/** Reviews of products. Only someone who received the product can write one. */
@Injectable({ providedIn: 'root' })
export class ReviewService {
  private readonly order = inject(OrderService);
  private readonly records = inject(LocalCollectionService).open<ProductReview>(
    'reviews',
    SAMPLE_PRODUCT_REVIEWS,
  );

  /** Newest first, hidden ones included. */
  readonly reviews = computed(() =>
    [...this.records.all()].sort((a, b) => b.createdOn.localeCompare(a.createdOn)),
  );
  private readonly summaries = computed(() => {
    const visible = this.reviews().filter(({ isHidden }) => !isHidden);
    const ids = new Set(visible.map(({ productId }) => productId));
    return new Map(
      [...ids].map((id) => [id, summarise(visible.filter(({ productId }) => productId === id))]),
    );
  });

  reviewsFor(productId: string): ProductReview[] {
    return this.reviews().filter((review) => review.productId === productId && !review.isHidden);
  }

  summary(productId: string): ReviewSummary {
    return this.summaries().get(productId) ?? summarise([]);
  }

  reviewBy(customerId: string, productId: string): ProductReview | undefined {
    return this.records.find(reviewId(customerId, productId));
  }

  canReview(customerId: string, productId: string): boolean {
    return !!customerId && !!this.boughtLine(customerId, productId);
  }

  /** One review for each shopper and product: writing again replaces the text. */
  save(customerId: string, author: string, productId: string, details: ReviewDetails): void {
    const line = this.boughtLine(customerId, productId);
    if (!line) return;
    const earlier = this.reviewBy(customerId, productId);
    this.records.save({
      helpfulFor: [],
      isHidden: false,
      ...earlier,
      ...details,
      id: reviewId(customerId, productId),
      productId,
      customerId,
      author,
      option: optionLabel(line),
      createdOn: new Date().toISOString(),
    });
  }

  toggleHelpful(id: string, customerId: string): void {
    const review = this.records.find(id);
    if (!review || !customerId || review.customerId === customerId) return;
    this.records.update(id, {
      helpfulFor: review.helpfulFor.includes(customerId)
        ? review.helpfulFor.filter((other) => other !== customerId)
        : [...review.helpfulFor, customerId],
    });
  }

  reply(id: string, sellerReply: string): void {
    this.records.update(id, { sellerReply });
  }

  setHidden(id: string, isHidden: boolean): void {
    this.records.update(id, { isHidden });
  }

  private boughtLine(customerId: string, productId: string): OrderLine | undefined {
    return this.order
      .ordersByCustomer(customerId)
      .filter(({ status }) => status === 'delivered')
      .flatMap(({ lines }) => lines)
      .find((line) => line.productId === productId);
  }
}

function reviewId(customerId: string, productId: string): string {
  return `${customerId}-${productId}`;
}

function summarise(reviews: readonly ProductReview[]): ReviewSummary {
  const total = reviews.reduce((sum, { rating }) => sum + rating, 0);
  return {
    count: reviews.length,
    average: reviews.length ? Math.round((total / reviews.length) * 10) / 10 : 0,
    byStars: [5, 4, 3, 2, 1].map((stars) => ({
      stars,
      count: reviews.filter(({ rating }) => rating === stars).length,
    })),
  };
}
