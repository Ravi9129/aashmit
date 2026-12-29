import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductPicture } from '@modules/products/product-cards/components/product-picture/product-picture';
import { ListedProductService } from '@modules/products/catalog/services/listed-product.service';
import { ReviewForm } from '@modules/reviews/components/review-form/review-form';
import { StarRating } from '@modules/reviews/components/star-rating/star-rating';
import { ReviewDetails } from '@modules/reviews/models/review.model';
import { ReviewService } from '@modules/reviews/services/review.service';
import { PageHeader } from '@shared/components/page-header/page-header';
import { optionLabel } from '@shared/utils/product-variants';
import { SessionService } from '@users/core/services/session.service';
import { MyReviewService } from '../../services/my-review.service';

/** Write reviews of delivered products without opening each product. */
@Component({
  selector: 'app-my-reviews-page',
  imports: [PageHeader, ProductPicture, ReviewForm, RouterLink, StarRating],
  templateUrl: './my-reviews-page.html',
  styleUrl: './my-reviews-page.css',
})
export class MyReviewsPage {
  private readonly myReview = inject(MyReviewService);
  private readonly review = inject(ReviewService);
  private readonly listed = inject(ListedProductService);
  private readonly session = inject(SessionService);
  private readonly customerId = this.session.customerId;

  /** Product whose form is open. */
  protected readonly writingId = signal<string | null>(null);
  protected readonly lines = computed(() => this.myReview.toReview(this.customerId()));
  protected readonly written = computed(() =>
    this.myReview.written(this.customerId()).map((review) => ({
      review,
      name: this.listed.productById(review.productId)?.name ?? 'Product',
    })),
  );
  protected readonly optionLabel = optionLabel;

  protected save(productId: string, details: ReviewDetails): void {
    const author = this.session.sessionOf('customer')?.name ?? '';
    this.review.save(this.customerId(), author, productId, details);
    this.writingId.set(null);
  }
}
