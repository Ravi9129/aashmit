import { Component, input, output } from '@angular/core';
import { ReviewHighlight } from '../../models/store-review.model';

/** What the reviews talk about most. A click shows only those reviews. */
@Component({
  selector: 'app-review-highlights',
  templateUrl: './review-highlights.html',
  styleUrl: './review-highlights.css',
})
export class ReviewHighlights {
  readonly highlights = input.required<readonly ReviewHighlight[]>();
  readonly selected = input<number | null>(null);
  /** Null shows every review again. */
  readonly changed = output<number | null>();
}
