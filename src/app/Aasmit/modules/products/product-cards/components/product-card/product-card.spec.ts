import { TestBed } from '@angular/core/testing';
import { render } from '@shared/testing/render';
import { CartService } from '@modules/products/bag/services/cart.service';
import { OptionChoiceService } from '@modules/products/bag/services/option-choice.service';
import { WishlistService } from '@modules/products/wishlist/services/wishlist.service';
import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { ProductCard } from './product-card';

describe('ProductCard', () => {
  const ring = SAMPLE_PRODUCTS.find(({ id }) => id === 'blue-stone-ring')!;

  beforeEach(() => localStorage.clear());

  it('adds a product with one option to the bag and opens it', async () => {
    const { element } = await render(ProductCard, { product: ring });
    element.querySelector<HTMLButtonElement>('.add')!.click();
    const cart = TestBed.inject(CartService);
    expect(cart.items()[0].product.id).toBe(ring.id);
    expect(cart.isOpen()).toBe(true);
  });

  it('asks for the options of a product with colours or sizes', async () => {
    const { element } = await render(ProductCard, { product: SAMPLE_PRODUCTS[0] });
    const paths = [...element.querySelectorAll('a')].map((link) => link.getAttribute('href'));
    expect(paths).toEqual(['/products/zip-travel-hoodie']);
    element.querySelector<HTMLButtonElement>('.add')!.click();
    expect(TestBed.inject(OptionChoiceService).choice()?.productId).toBe('zip-travel-hoodie');
    expect(TestBed.inject(CartService).count()).toBe(0);
    expect(element.textContent).toContain('Aasmit');
  });

  it('opens in the colour the shopper filters by', async () => {
    const { element } = await render(ProductCard, {
      product: SAMPLE_PRODUCTS[0],
      colors: ['Maroon'],
    });
    expect(element.querySelector('h3 a')?.getAttribute('href')).toBe(
      '/products/zip-travel-hoodie?color=Maroon',
    );
  });

  it('saves to the wishlist and reports the pressed state', async () => {
    const { fixture, element } = await render(ProductCard, { product: ring });
    const button = element.querySelector<HTMLButtonElement>('.save')!;
    button.click();
    await fixture.whenStable();
    expect(button.getAttribute('aria-pressed')).toBe('true');
    expect(TestBed.inject(WishlistService).has(ring.id)).toBe(true);
  });

  it('says when nothing is left', async () => {
    const product = { ...ring, variants: [{ ...ring.variants[0], stock: 0 }] };
    const { element } = await render(ProductCard, { product });
    expect(element.textContent).toContain('Sold out');
    expect(element.querySelector('.add')).toBeNull();
  });
});
