import { TestBed } from '@angular/core/testing';
import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { clickText, render } from '@shared/testing/render';
import { TEST_USERS } from '@users/core/data/test-users.data';
import { SessionService } from '@users/core/services/session.service';
import { PriceAlertButton } from './price-alert-button';

describe('PriceAlertButton', () => {
  it('switches the alert of a signed in shopper', async () => {
    localStorage.clear();
    const { fixture, element } = await render(PriceAlertButton, { product: SAMPLE_PRODUCTS[0] });
    TestBed.inject(SessionService).signIn(TEST_USERS[0]);
    clickText(element, 'Tell me if');
    await fixture.whenStable();
    expect(element.textContent).toContain('Price alert is on');
  });
});
