import { Component, input } from '@angular/core';

/** Stars filled to the exact rating, with the number of reviews when given. */

@Component({
  selector: 'app-star-rating',
  templateUrl: './star-rating.html',
  styleUrl: './star-rating.css',
})
export class StarRating {
  readonly rating = input.required<number>();
  readonly count = input<number>();
}
