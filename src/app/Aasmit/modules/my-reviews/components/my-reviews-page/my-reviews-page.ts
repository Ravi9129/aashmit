import { Component, inject, signal } from '@angular/core';
import { apiErrorMessage } from '@shared/api/utils/api-error';
import { RouterLink } from '@angular/router';
import { ProductPicture } from '@modules/products/product-cards/components/product-picture/product-picture';
import { ReviewForm } from '@modules/reviews/components/review-form/review-form';
import { StarRating } from '@modules/reviews/components/star-rating/star-rating';
import { ReviewDetails } from '@modules/reviews/models/review.model';
import { ProductReviewService } from '@modules/reviews/services/product-review.service';
import { PageHeader } from '@shared/components/page-header/page-header';

/** Write reviews of delivered products without opening each product. */
@Component({
  selector: 'app-my-reviews-page',
  imports: [PageHeader, ProductPicture, ReviewForm, RouterLink, StarRating],
  templateUrl: './my-reviews-page.html',
  styleUrl: './my-reviews-page.css',
})
export class MyReviewsPage {
  private readonly productReview = inject(ProductReviewService);

  protected readonly mine = this.productReview.mine;
  /** Number of the product in the form. */
  protected readonly writingId = signal<number | null>(null);
  protected readonly problem = signal('');

  protected async save(productId: number, details: ReviewDetails): Promise<void> {
    this.problem.set('');
    try {
      await this.productReview.save(productId, details);
      this.writingId.set(null);
    } catch (error) {
      this.problem.set(apiErrorMessage(error));
    }
  }
}
