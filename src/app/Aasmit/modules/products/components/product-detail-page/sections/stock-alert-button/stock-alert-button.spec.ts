import { TestBed } from '@angular/core/testing';
import { clickText, render } from '@shared/testing/render';
import { TEST_USERS } from '@users/core/data/test-users.data';
import { SessionService } from '@users/core/services/session.service';
import { StockAlertButton } from './stock-alert-button';

describe('StockAlertButton', () => {
  it('needs a signed in shopper, then remembers the wish', async () => {
    localStorage.clear();
    const { fixture, element } = await render(StockAlertButton, { productId: 'p', variantId: 'v' });
    TestBed.inject(SessionService).signIn(TEST_USERS[0]);
    clickText(element, 'Tell me');
    await fixture.whenStable();
    expect(element.textContent).toContain('We will tell you');
  });
});
