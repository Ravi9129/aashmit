import { Component, computed, inject, input } from '@angular/core';
import { FIT_ANSWERS } from '../../data/fit-answers.data';
import { ProductReviewService } from '../../services/product-review.service';

/** Fewer answers would say nothing. */
const MINIMUM_ANSWERS = 3;

/** What most buyers say about the size. */
@Component({
  selector: 'app-fit-summary',
  templateUrl: './fit-summary.html',
  styleUrl: './fit-summary.css',
})
export class FitSummary {
  /** Name of the product in the address. */
  readonly productId = input.required<string>();

  private readonly answer = inject(ProductReviewService).reviewsOf(this.productId, () => ({
    pageSize: 1,
  })).value;
  protected readonly summary = computed(() => {
    const answers = this.answer()?.summary.byFit ?? [];
    const total = answers.reduce((sum, { count }) => sum + count, 0);
    if (total < MINIMUM_ANSWERS) return null;
    const [top] = [...answers].sort((a, b) => b.count - a.count);
    const summary = FIT_ANSWERS.find(({ id }) => id === top.fit)!.summary;
    return { summary, count: top.count, total };
  });
}
