import { Component, computed, inject } from '@angular/core';
import { ListedProductService } from '@modules/products/catalog/services/listed-product.service';
import { ReplyForm } from '@modules/reviews/components/reply-form/reply-form';
import { StarRating } from '@modules/reviews/components/star-rating/star-rating';
import { ProductQuestionService } from '@modules/reviews/services/product-question.service';
import { ReviewService } from '@modules/reviews/services/review.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { SessionService } from '@users/core/services/session.service';

/** Questions to answer and reviews to reply to. */

@Component({
  selector: 'app-seller-feedback-page',
  imports: [ConsolePage, EmptyState, ReplyForm, StarRating],
  templateUrl: './seller-feedback-page.html',
  styleUrl: './seller-feedback-page.css',
})
export class SellerFeedbackPage {
  private readonly listed = inject(ListedProductService);
  private readonly review = inject(ReviewService);
  private readonly question = inject(ProductQuestionService);
  private readonly sellerId = inject(SessionService).sellerId;

  private readonly names = computed(
    () => new Map(this.listed.productsBySeller(this.sellerId()).map(({ id, name }) => [id, name])),
  );
  protected readonly questions = computed(() =>
    this.question
      .questions()
      .filter((item) => this.names().has(item.productId) && !item.isHidden)
      .map((item) => ({ ...item, productName: this.names().get(item.productId)! })),
  );
  protected readonly reviews = computed(() =>
    this.review
      .reviews()
      .filter((item) => this.names().has(item.productId) && !item.isHidden)
      .map((item) => ({ ...item, productName: this.names().get(item.productId)! })),
  );

  protected answer(id: string, text: string): void {
    this.question.answer(id, text);
  }

  protected reply(id: string, text: string): void {
    this.review.reply(id, text);
  }
}
