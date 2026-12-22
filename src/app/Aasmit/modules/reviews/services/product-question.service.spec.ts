import { TestBed } from '@angular/core/testing';
import { ProductQuestionService } from './product-question.service';

describe('ProductQuestionService', () => {
  it('shows a question once the seller has answered', () => {
    localStorage.clear();
    const service = TestBed.inject(ProductQuestionService);
    service.ask('a', 'blue-stone-ring', 'Is it adjustable?');
    expect(service.answeredFor('blue-stone-ring')).toEqual([]);
    const { id } = service.questions().at(-1)!;
    service.answer(id, 'Yes');
    expect(service.answeredFor('blue-stone-ring').length).toBe(1);
    service.setHidden(id, true);
    expect(service.answeredFor('blue-stone-ring')).toEqual([]);
  });
});
