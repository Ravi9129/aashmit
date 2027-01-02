import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ApiAction } from '@shared/api/utils/api-action';
import { StarRating } from '@modules/reviews/components/star-rating/star-rating';
import { TeamFeedbackService } from '@modules/reviews/services/team-feedback.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';

@Component({
  selector: 'app-master-reviews-page',
  imports: [ConsolePage, DatePipe, EmptyState, StarRating],
  templateUrl: './master-reviews-page.html',
  styleUrl: './master-reviews-page.css',
})
export class MasterReviewsPage {
  private readonly feedback = inject(TeamFeedbackService);
  protected readonly reviews = this.feedback.reviews('master');
  protected readonly questions = this.feedback.questions('master');
  protected readonly action = new ApiAction();

  protected async hideReview(id: number, isHidden: boolean): Promise<void> {
    await this.action.run(() => this.feedback.hideReview(id, isHidden));
    this.reviews.reload();
  }

  protected async hideQuestion(id: number, isHidden: boolean): Promise<void> {
    await this.action.run(() => this.feedback.hideQuestion(id, isHidden));
    this.questions.reload();
  }
}
