import { Component, inject } from '@angular/core';
import { ApiAction } from '@shared/api/utils/api-action';
import { ReplyForm } from '@modules/reviews/components/reply-form/reply-form';
import { StarRating } from '@modules/reviews/components/star-rating/star-rating';
import { TeamFeedbackService } from '@modules/reviews/services/team-feedback.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';

@Component({
  selector: 'app-seller-feedback-page',
  imports: [ConsolePage, EmptyState, ReplyForm, StarRating],
  templateUrl: './seller-feedback-page.html',
  styleUrl: './seller-feedback-page.css',
})
export class SellerFeedbackPage {
  private readonly feedback = inject(TeamFeedbackService);
  protected readonly reviews = this.feedback.reviews('seller');
  protected readonly questions = this.feedback.questions('seller');
  protected readonly action = new ApiAction();

  protected async answer(id: number, text: string): Promise<void> {
    if (await this.action.run(() => this.feedback.answer('seller', id, text))) {
      this.questions.reload();
    }
  }

  protected async reply(id: number, text: string): Promise<void> {
    if (await this.action.run(() => this.feedback.reply('seller', id, text))) {
      this.reviews.reload();
    }
  }
}
