import { TestBed } from '@angular/core/testing';
import { SAMPLE_PRODUCTS } from '../../testing/sample-catalog';
import { CartService } from '../../services/cart.service';
import { WishlistService } from '../../services/wishlist.service';
import { ProductCard } from './product-card';

describe('ProductCard', () => {
  const product = SAMPLE_PRODUCTS[0];
  const render = async (value = product) => {
    localStorage.clear();
    const fixture = TestBed.createComponent(ProductCard);
    fixture.componentRef.setInput('product', value);
    await fixture.whenStable();
    return { fixture, element: fixture.nativeElement as HTMLElement };
  };

  it('adds the product to the bag and opens it', async () => {
    const { element } = await render();
    element.querySelector<HTMLButtonElement>('.add')!.click();
    const cart = TestBed.inject(CartService);
    expect(cart.items()[0].product.id).toBe(product.id);
    expect(cart.isOpen()).toBe(true);
  });

  it('saves to the wishlist and reports the pressed state', async () => {
    const { fixture, element } = await render();
    const button = element.querySelector<HTMLButtonElement>('.save')!;
    button.click();
    await fixture.whenStable();
    expect(button.getAttribute('aria-pressed')).toBe('true');
    expect(TestBed.inject(WishlistService).has(product.id)).toBe(true);
  });

  it('uses a real photo when the product has one', async () => {
    const { element } = await render({ ...product, imageUrl: '/photo.jpg' });
    expect(element.querySelector('img')?.alt).toBe(product.name);
    expect(element.querySelector('app-product-artwork')).toBeNull();
  });
});
