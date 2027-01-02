import { Component, computed, inject, input, signal } from '@angular/core';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { SessionService } from '@users/core/services/session.service';
import { ReviewFilter } from '../../models/review-filter.model';
import { REVIEW_SORTS, ReviewSort } from '../../models/review-sort.model';
import { ReviewDetails } from '../../models/review.model';
import { ReviewService } from '../../services/review.service';
import { ReviewTopicId } from '../../data/review-topics.data';
import { mentions } from '../../utils/review-topics';
import { ReviewHighlights } from '../review-highlights/review-highlights';
import { RatingSummary } from '../rating-summary/rating-summary';
import { ReviewFilters } from '../review-filters/review-filters';
import { ReviewForm } from '../review-form/review-form';
import { ReviewItem } from '../review-item/review-item';

/** The review section of a product page. */

@Component({
  selector: 'app-product-reviews',
  imports: [EmptyState, RatingSummary, ReviewFilters, ReviewForm, ReviewHighlights, ReviewItem],
  templateUrl: './product-reviews.html',
  styleUrl: './product-reviews.css',
})
export class ProductReviews {
  private readonly reviewService = inject(ReviewService);
  private readonly sessionService = inject(SessionService);

  readonly productId = input.required<string>();
  readonly hasSizes = input(false);

  protected readonly sorts = REVIEW_SORTS;
  protected readonly sort = signal<ReviewSort>('newest');
  protected readonly stars = signal(0);
  protected readonly filter = signal<ReviewFilter>({ withPhotos: false, verifiedOnly: false });
  protected readonly topic = signal<ReviewTopicId | null>(null);
  protected readonly allReviews = computed(() => this.reviewService.reviewsFor(this.productId()));
  protected readonly isWriting = signal(false);

  protected readonly customerId = this.sessionService.customerId;
  protected readonly summary = computed(() => this.reviewService.summary(this.productId()));
  protected readonly ownReview = computed(() =>
    this.reviewService.reviewBy(this.customerId(), this.productId()),
  );
  protected readonly canReview = computed(() =>
    this.reviewService.canReview(this.customerId(), this.productId()),
  );
  protected readonly visibleReviews = computed(() => {
    const { withPhotos, verifiedOnly } = this.filter();
    const topic = this.topic();
    const reviews = this.allReviews().filter((review) => {
      const { rating, photoUrls, isVerified } = review;
      return (
        (!topic || mentions(review, topic)) &&
        (!this.stars() || rating === this.stars()) &&
        (!withPhotos || !!photoUrls?.length) &&
        (!verifiedOnly || !!isVerified)
      );
    });
    switch (this.sort()) {
      case 'helpful':
        return reviews.sort((a, b) => b.helpfulFor.length - a.helpfulFor.length);
      case 'highest':
        return reviews.sort((a, b) => b.rating - a.rating);
      case 'lowest':
        return reviews.sort((a, b) => a.rating - b.rating);
      default:
        return reviews;
    }
  });

  protected changeSort(value: string): void {
    this.sort.set(value as ReviewSort);
  }

  protected save(details: ReviewDetails): void {
    const author = this.sessionService.sessionOf('customer')?.name ?? '';
    this.reviewService.save(this.customerId(), author, this.productId(), details);
    this.isWriting.set(false);
  }

  protected toggleHelpful(id: string): void {
    this.reviewService.toggleHelpful(id, this.customerId());
  }
}
