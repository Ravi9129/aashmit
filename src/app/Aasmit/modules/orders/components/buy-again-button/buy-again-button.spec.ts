import { TestBed } from '@angular/core/testing';
import { CartService } from '@modules/products/bag/services/cart.service';
import { clickText, render } from '@shared/testing/render';
import { sampleOrder } from '../../testing/sample-order';
import { BuyAgainButton } from './buy-again-button';

describe('BuyAgainButton', () => {
  it('opens the bag with the same products', async () => {
    localStorage.clear();
    const { element } = await render(BuyAgainButton, { order: sampleOrder() });
    clickText(element, 'Buy again');
    const cart = TestBed.inject(CartService);
    expect([cart.count(), cart.isOpen()]).toEqual([2, true]);
  });
});
