import { DatePipe } from '@angular/common';
import { Component, computed, input, output } from '@angular/core';
import { FIT_ANSWERS } from '../../data/fit-answers.data';
import { ProductReview } from '../../models/review.model';
import { StarRating } from '../star-rating/star-rating';

/** One review, with the seller's reply and the helpful button. */

@Component({
  selector: 'app-review-item',
  imports: [DatePipe, StarRating],
  templateUrl: './review-item.html',
  styleUrl: './review-item.css',
})
export class ReviewItem {
  readonly review = input.required<ProductReview>();
  protected readonly fitLabel = computed(
    () => FIT_ANSWERS.find(({ id }) => id === this.review().fit)?.label,
  );
  readonly customerId = input.required<string>();
  readonly helpfulToggled = output<void>();
}
