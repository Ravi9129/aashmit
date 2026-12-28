import { Component, input, output } from '@angular/core';
import { ReviewFilter } from '../../models/review-filter.model';

/** Tick boxes above the reviews. */
@Component({
  selector: 'app-review-filters',
  templateUrl: './review-filters.html',
  styleUrl: './review-filters.css',
})
export class ReviewFilters {
  readonly filter = input.required<ReviewFilter>();
  readonly changed = output<ReviewFilter>();
}
