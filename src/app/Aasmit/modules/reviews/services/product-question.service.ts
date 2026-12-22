import { inject, Injectable } from '@angular/core';
import { LocalCollectionService } from '@shared/services/local-collection.service';
import { createId } from '@shared/utils/create-id';
import { SAMPLE_QUESTIONS } from '../data/reviews.data';
import { ProductQuestion } from '../models/review.model';

@Injectable({ providedIn: 'root' })
export class ProductQuestionService {
  private readonly records = inject(LocalCollectionService).open<ProductQuestion>(
    'questions',
    SAMPLE_QUESTIONS,
  );

  readonly questions = this.records.all;

  /** What shoppers see: only answered questions. */
  answeredFor(productId: string): ProductQuestion[] {
    return this.questions().filter(
      (item) => item.productId === productId && item.answer && !item.isHidden,
    );
  }

  ask(customerId: string, productId: string, question: string): void {
    this.records.save({
      id: createId('QUE'),
      productId,
      customerId,
      question,
      askedOn: new Date().toISOString(),
      isHidden: false,
    });
  }

  answer(id: string, answer: string): void {
    this.records.update(id, { answer });
  }

  setHidden(id: string, isHidden: boolean): void {
    this.records.update(id, { isHidden });
  }
}
