import { TestBed } from '@angular/core/testing';
import { provideTestPayments } from '@modules/payments/testing/provide-test-payments';
import { clickText, fill, render } from '@shared/testing/render';
import { stubDialog } from '@shared/testing/stub-dialog';
import { TEST_USERS } from '@users/core/data/test-users.data';
import { SessionService } from '@users/core/services/session.service';
import { GiftCardsPage } from './gift-cards-page';

describe('GiftCardsPage', () => {
  it('gives a code after the payment', async () => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideTestPayments()] });
    stubDialog();
    TestBed.inject(SessionService).signIn(TEST_USERS[0]);
    const { fixture, element } = await render(GiftCardsPage);
    fill(element, 'app-gift-card-form input:not([type=number])', 'Asha');
    clickText(element, 'Buy gift card');
    await fixture.whenStable();
    expect(element.querySelector('app-gift-card-tile')).toBeNull();
    clickText(element, 'Payment works');
    await fixture.whenStable();
    expect(element.querySelector('app-gift-card-tile')?.textContent).toContain('₹1,000');
  });
});
