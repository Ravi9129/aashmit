import { TestBed } from '@angular/core/testing';
import { clickText, fill, render } from '@shared/testing/render';
import { TEST_USERS } from '@users/core/data/test-users.data';
import { SessionService } from '@users/core/services/session.service';
import { ProductQuestionService } from '../../services/product-question.service';
import { ProductQuestions } from './product-questions';

describe('ProductQuestions', () => {
  it('sends a question from a signed-in shopper', async () => {
    localStorage.clear();
    const { fixture, element } = await render(ProductQuestions, { productId: 'zip-travel-hoodie' });
    expect(element.textContent).toContain('Sample answer');
    TestBed.inject(SessionService).signIn(TEST_USERS[0]);
    await fixture.whenStable();
    fill(element, 'input', 'Is it warm?');
    clickText(element, 'Send question');
    await fixture.whenStable();
    expect(element.textContent).toContain('Sent.');
    const questions = TestBed.inject(ProductQuestionService).questions();
    expect(questions.at(-1)?.question).toBe('Is it warm?');
  });
});
