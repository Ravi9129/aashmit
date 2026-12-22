import { TestBed } from '@angular/core/testing';
import { ProductQuestionService } from '@modules/reviews/services/product-question.service';
import { clickText, fill } from '@shared/testing/render';
import { TEST_USERS } from '@users/core/data/test-users.data';
import { SessionService } from '@users/core/services/session.service';
import { SellerFeedbackPage } from './seller-feedback-page';

describe('SellerFeedbackPage', () => {
  it('answers a question so shoppers can see it', async () => {
    localStorage.clear();
    TestBed.inject(SessionService).signIn(TEST_USERS[2]);
    const fixture = TestBed.createComponent(SellerFeedbackPage);
    await fixture.whenStable();
    const forms = fixture.nativeElement.querySelectorAll('app-reply-form');
    fill(forms[1], 'textarea', 'Yes, washed once.');
    clickText(forms[1], 'Save');
    const answered = TestBed.inject(ProductQuestionService).answeredFor('heavyweight-tee');
    expect(answered[0].answer).toBe('Yes, washed once.');
  });
});
