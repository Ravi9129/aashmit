import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { Page } from '@shared/api/models/page.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { TeamQuestion, TeamReview } from '../models/team-feedback.model';

type Team = 'seller' | 'master';

/** Reviews and questions for the seller of the products, and for the master team. */
@Injectable({ providedIn: 'root' })
export class TeamFeedbackService {
  private readonly api = inject(ApiClient);

  reviews(team: Team): ApiData<Page<TeamReview>> {
    return this.list<TeamReview>(`/${team}/reviews`);
  }

  questions(team: Team): ApiData<Page<TeamQuestion>> {
    return this.list<TeamQuestion>(`/${team}/questions`);
  }

  reply(team: Team, productReviewId: number, text: string): Promise<void> {
    return this.api.send(this.api.put(`/${team}/reviews/${productReviewId}/reply`, { text }));
  }

  answer(team: Team, productQuestionId: number, answer: string): Promise<void> {
    return this.api.send(
      this.api.put(`/${team}/questions/${productQuestionId}/answer`, { answer }),
    );
  }

  /** Only the master team can hide. */
  hideReview(productReviewId: number, isHidden: boolean): Promise<void> {
    return this.api.send(this.api.put(`/master/reviews/${productReviewId}/hidden`, { isHidden }));
  }

  hideQuestion(productQuestionId: number, isHidden: boolean): Promise<void> {
    return this.api.send(
      this.api.put(`/master/questions/${productQuestionId}/hidden`, { isHidden }),
    );
  }

  private list<T>(path: string): ApiData<Page<T>> {
    return this.api.loadAll<T>(() => ({ path }));
  }
}
