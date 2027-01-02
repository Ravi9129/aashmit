import { loadProduct } from '@modules/products/catalog/testing/load-product';
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { clickText, render } from '@shared/testing/render';
import { CartService } from '@modules/products/bag/services/cart.service';
import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { ProductPurchase } from './product-purchase';

describe('ProductPurchase', () => {
  const product = SAMPLE_PRODUCTS[0];

  beforeEach(() => localStorage.clear());

  it('asks for a size, then adds the chosen option and quantity', async () => {
    const { fixture, element } = await render(ProductPurchase, {
      product: await loadProduct(product.id),
      color: 'Maroon',
    });
    const cart = TestBed.inject(CartService);
    clickText(element, 'Add to bag');
    await fixture.whenStable();
    expect(element.textContent).toContain('Choose a size first.');
    expect(cart.count()).toBe(0);

    element.querySelector<HTMLInputElement>('input[value="L"]')!.click();
    await fixture.whenStable();
    expect(element.textContent).not.toContain('Choose a size first.');
    element.querySelector<HTMLButtonElement>('[aria-label^="Add one more"]')!.click();
    await fixture.whenStable();
    clickText(element, 'Buy now');
    await fixture.whenStable();
    expect(
      cart.items().map(({ variant, quantity }) => [variant.color, variant.size, quantity]),
    ).toEqual([['Maroon', 'L', 2]]);
    expect(TestBed.inject(Router).url).toBe('/checkout');
  });

  it('cannot be bought when sold out', async () => {
    const variants = product.variants.map((variant) => ({ ...variant, stock: 0 }));
    const { element } = await render(ProductPurchase, {
      product: { ...product, variants },
      color: 'Maroon',
    });
    expect(element.textContent).toContain('Sold out in this colour');
    expect(element.querySelector<HTMLButtonElement>('.buttons .button')!.disabled).toBe(true);
  });
});
