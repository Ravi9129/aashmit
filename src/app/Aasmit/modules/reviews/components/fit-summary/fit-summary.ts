import { Component, computed, inject, input } from '@angular/core';
import { FIT_ANSWERS } from '../../data/fit-answers.data';
import { ReviewService } from '../../services/review.service';

/** Fewer answers would say nothing. */
const MINIMUM_ANSWERS = 3;

/** What most buyers say about the size. */
@Component({
  selector: 'app-fit-summary',
  templateUrl: './fit-summary.html',
  styleUrl: './fit-summary.css',
})
export class FitSummary {
  private readonly review = inject(ReviewService);

  readonly productId = input.required<string>();
  protected readonly summary = computed(() => {
    const answers = this.review.reviewsFor(this.productId()).flatMap(({ fit }) => fit ?? []);
    if (answers.length < MINIMUM_ANSWERS) return null;
    const [top] = FIT_ANSWERS.map(({ id, summary }) => ({
      summary,
      count: answers.filter((answer) => answer === id).length,
    })).sort((a, b) => b.count - a.count);
    return { ...top, total: answers.length };
  });
}
