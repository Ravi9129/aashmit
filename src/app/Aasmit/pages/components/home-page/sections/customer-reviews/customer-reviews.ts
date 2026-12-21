import { Component, input } from '@angular/core';
import { Review } from '@pages/models/home-content.model';
import { SectionHeading } from '@shared/components/section-heading/section-heading';

@Component({
  selector: 'app-customer-reviews',
  imports: [SectionHeading],
  templateUrl: './customer-reviews.html',
  styleUrl: './customer-reviews.css',
})
export class CustomerReviews {
  readonly reviews = input.required<readonly Review[]>();

  protected stars(rating: number): string {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  }
}
