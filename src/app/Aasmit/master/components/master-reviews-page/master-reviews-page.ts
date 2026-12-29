import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ListedProductService } from '@modules/products/catalog/services/listed-product.service';
import { StarRating } from '@modules/reviews/components/star-rating/star-rating';
import { ProductQuestionService } from '@modules/reviews/services/product-question.service';
import { ReviewService } from '@modules/reviews/services/review.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';

/** Hides reviews and questions that break the rules. */

@Component({
  selector: 'app-master-reviews-page',
  imports: [ConsolePage, DatePipe, EmptyState, StarRating],
  templateUrl: './master-reviews-page.html',
  styleUrl: './master-reviews-page.css',
})
export class MasterReviewsPage {
  private readonly review = inject(ReviewService);
  private readonly question = inject(ProductQuestionService);
  private readonly listed = inject(ListedProductService);
  protected readonly reviews = this.review.reviews;
  protected readonly questions = this.question.questions;

  protected productName(id: string): string {
    return this.listed.productById(id)?.name ?? id;
  }

  protected hideReview(id: string, isHidden: boolean): void {
    this.review.setHidden(id, isHidden);
  }

  protected hideQuestion(id: string, isHidden: boolean): void {
    this.question.setHidden(id, isHidden);
  }
}
