import { fakeApi } from '@shared/testing/fake-api';
import { clickText, render } from '@shared/testing/render';
import { TestBed } from '@angular/core/testing';
import { CartService } from '@modules/products/bag/services/cart.service';
import { sampleOrder } from '../../testing/sample-order';
import { BuyAgainButton } from './buy-again-button';

describe('BuyAgainButton', () => {
  const path = 'POST /customer/orders/10000001/buy-again';
  const order = sampleOrder({ id: '10000001' });

  it('opens the bag when something could be added', async () => {
    fakeApi().on(path, { missingNames: [] });
    const { fixture, element } = await render(BuyAgainButton, { order });
    clickText(element, 'Buy again');
    await fixture.whenStable();
    expect(TestBed.inject(CartService).isOpen()).toBe(true);
  });

  it('names what is not available', async () => {
    fakeApi().on(path, { missingNames: ['Blue Stone Ring'] });
    const { fixture, element } = await render(BuyAgainButton, { order });
    clickText(element, 'Buy again');
    await fixture.whenStable();
    expect(element.textContent).toContain('Not available now: Blue Stone Ring');
    expect(TestBed.inject(CartService).isOpen()).toBe(false);
  });
});
