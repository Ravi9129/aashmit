import { Component, computed, inject, input, linkedSignal, signal } from '@angular/core';
import { apiErrorMessage } from '@shared/api/utils/api-error';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { SessionService } from '@users/core/services/session.service';
import { ReviewFilter } from '../../models/review-filter.model';
import { REVIEW_SORTS, ReviewSort } from '../../models/review-sort.model';
import { ReviewDetails } from '../../models/review.model';
import { ProductReviewsAnswer, StoreReview } from '../../models/store-review.model';
import { ProductReviewService } from '../../services/product-review.service';
import { ReviewHighlights } from '../review-highlights/review-highlights';
import { RatingSummary } from '../rating-summary/rating-summary';
import { ReviewFilters } from '../review-filters/review-filters';
import { ReviewForm } from '../review-form/review-form';
import { ReviewItem } from '../review-item/review-item';

/** The review section of a product page. */

const PAGE_SIZE = 10;

/** Ratings, filters and reviews of one product. */
@Component({
  selector: 'app-product-reviews',
  imports: [EmptyState, RatingSummary, ReviewFilters, ReviewForm, ReviewHighlights, ReviewItem],
  templateUrl: './product-reviews.html',
  styleUrl: './product-reviews.css',
})
export class ProductReviews {
  private readonly productReview = inject(ProductReviewService);
  protected readonly customerId = inject(SessionService).customerId;

  /** Name of the product in the address. */
  readonly productId = input.required<string>();
  readonly hasSizes = input(false);

  protected readonly sorts = REVIEW_SORTS;
  protected readonly sort = signal<ReviewSort>('newest');
  /** 0 shows every rating. */
  protected readonly stars = signal(0);
  protected readonly filter = signal<ReviewFilter>({ withPhotos: false, verifiedOnly: false });
  protected readonly topicId = signal<number | null>(null);
  protected readonly size = signal(PAGE_SIZE);
  private readonly loaded = this.productReview.reviewsOf(this.productId, () => ({
    ...this.filter(),
    sort: this.sort(),
    stars: this.stars() || undefined,
    reviewTopicId: this.topicId() ?? undefined,
    pageSize: this.size(),
  }));
  /** The old list stays while the next one loads. */
  protected readonly answer = linkedSignal<
    ProductReviewsAnswer | null,
    ProductReviewsAnswer | null
  >({
    source: this.loaded.value,
    computation: (now, before) => now ?? before?.value ?? null,
  });
  protected readonly summary = computed(() => this.answer()?.summary);
  protected readonly reviews = computed(() => this.answer()?.reviews.items ?? []);
  /** The API sends at most 100 at once. */
  protected readonly hasMore = computed(
    () => (this.answer()?.reviews.total ?? 0) > this.size() && this.size() < 100,
  );

  protected readonly isWriting = signal(false);
  protected readonly problem = signal('');
  protected readonly ownReview = computed(() =>
    this.productReview.mine
      .value()
      .written.find(({ productSlug }) => productSlug === this.productId()),
  );
  /** Number of the product when it was delivered to this shopper. */
  protected readonly reviewable = computed(
    () =>
      this.ownReview()?.productId ??
      this.productReview.mine
        .value()
        .toReview.find(({ productSlug }) => productSlug === this.productId())?.productId,
  );

  protected showMore(): void {
    this.size.update((size) => size + PAGE_SIZE);
  }

  protected changeSort(value: string): void {
    this.sort.set(value as ReviewSort);
  }

  protected save(details: ReviewDetails): Promise<void> {
    return this.run(async () => {
      await this.productReview.save(this.reviewable()!, details);
      this.isWriting.set(false);
    });
  }

  protected toggleHelpful({ productReviewId, isHelpfulForMe }: StoreReview): Promise<void> {
    return this.run(() => this.productReview.setHelpful(productReviewId, !isHelpfulForMe));
  }

  private async run(work: () => Promise<void>): Promise<void> {
    this.problem.set('');
    try {
      await work();
      this.loaded.reload();
    } catch (error) {
      this.problem.set(apiErrorMessage(error));
    }
  }
}
