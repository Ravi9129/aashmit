import { TestBed } from '@angular/core/testing';
import { render } from '@shared/testing/render';
import { stubDialog } from '@shared/testing/stub-dialog';
import { CartService } from '../../services/cart.service';
import { loadProduct } from '@modules/products/catalog/testing/load-product';
import { SAMPLE_SETTINGS } from '@master/testing/sample-settings';
import { fakeApi } from '@shared/testing/fake-api';
import { CartDrawer } from './cart-drawer';

describe('CartDrawer', () => {
  beforeEach(() => {
    localStorage.clear();
    stubDialog();
  });

  it('starts empty, then lists options and updates quantities', async () => {
    fakeApi().on('GET /store/settings', SAMPLE_SETTINGS);
    const { fixture, element } = await render(CartDrawer);
    const cart = TestBed.inject(CartService);
    expect(element.textContent).toContain('Your bag is empty.');

    const ring = await loadProduct('blue-stone-ring');
    cart.add(ring);
    await fixture.whenStable();
    expect(element.textContent).toContain('Silver and blue');
    expect(element.textContent).toContain('Add ₹300 more for free shipping.');

    element.querySelector<HTMLButtonElement>('[aria-label^="Add one more"]')!.click();
    await fixture.whenStable();
    expect(cart.count()).toBe(2);
    expect(element.textContent).toContain('Your order has free shipping.');

    element.querySelector<HTMLButtonElement>('[aria-label^="Remove from bag"]')!.click();
    await fixture.whenStable();
    expect(element.textContent).toContain('Your bag is empty.');
  });
});
