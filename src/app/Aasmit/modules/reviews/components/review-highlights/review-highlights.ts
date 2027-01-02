import { Component, computed, input, output } from '@angular/core';
import { ReviewTopicId } from '../../data/review-topics.data';
import { ProductReview } from '../../models/review.model';
import { reviewHighlights } from '../../utils/review-topics';

/** What the reviews talk about most. A click shows only those reviews. */
@Component({
  selector: 'app-review-highlights',
  templateUrl: './review-highlights.html',
  styleUrl: './review-highlights.css',
})
export class ReviewHighlights {
  readonly reviews = input.required<readonly ProductReview[]>();
  readonly selected = input<ReviewTopicId | null>(null);
  readonly changed = output<ReviewTopicId | null>();
  protected readonly highlights = computed(() => reviewHighlights(this.reviews()));
}
