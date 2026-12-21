import { TestBed } from '@angular/core/testing';
import { SAMPLE_PRODUCTS } from '../../testing/sample-catalog';
import { CartService } from '../../services/cart.service';
import { stubDialog } from '@shared/testing/stub-dialog';
import { CartDrawer } from './cart-drawer';

describe('CartDrawer', () => {
  beforeEach(() => {
    localStorage.clear();
    stubDialog();
  });

  it('starts empty, then lists items and updates quantities', async () => {
    const fixture = TestBed.createComponent(CartDrawer);
    const element: HTMLElement = fixture.nativeElement;
    const cart = TestBed.inject(CartService);
    await fixture.whenStable();
    expect(element.textContent).toContain('Your bag is empty.');

    const ring = SAMPLE_PRODUCTS.find((product) => product.id === 'blue-stone-ring')!;
    cart.add(ring);
    await fixture.whenStable();
    expect(element.textContent).toContain('Add ₹300 more for free shipping.');

    element.querySelector<HTMLButtonElement>('[aria-label^="Add one more"]')!.click();
    await fixture.whenStable();
    expect(cart.count()).toBe(2);
    expect(element.textContent).toContain('Your order has free shipping.');

    cart.setQuantity(ring.id, 1);
    await fixture.whenStable();
    element.querySelector<HTMLButtonElement>('[aria-label^="Remove one"]')!.click();
    await fixture.whenStable();
    expect(element.textContent).toContain('Your bag is empty.');
  });
});
