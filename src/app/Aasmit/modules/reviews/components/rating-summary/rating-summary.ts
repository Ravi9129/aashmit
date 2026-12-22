import { ReviewSummary } from '../../models/review.model';
import { Component, input, output } from '@angular/core';
import { StarRating } from '../star-rating/star-rating';

/** Average and a bar for each number of stars. A bar works as a filter. */

@Component({
  selector: 'app-rating-summary',
  imports: [StarRating],
  templateUrl: './rating-summary.html',
  styleUrl: './rating-summary.css',
})
export class RatingSummary {
  readonly summary = input.required<ReviewSummary>();
  /** 0 shows every review. */
  readonly selectedStars = input.required<number>();
  readonly starsSelected = output<number>();
}
