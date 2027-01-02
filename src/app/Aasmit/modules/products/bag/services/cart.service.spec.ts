import { TestBed } from '@angular/core/testing';
import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { CartService, MAX_QUANTITY } from './cart.service';
import { ListedProductService } from '@modules/products/catalog/services/listed-product.service';

describe('CartService', () => {
  const ring = SAMPLE_PRODUCTS.find(({ id }) => id === 'blue-stone-ring')!;
  const ringOption = ring.variants[0].id;
  const hoodie = SAMPLE_PRODUCTS[0];
  let cart: CartService;

  beforeEach(() => {
    localStorage.clear();
    cart = TestBed.inject(CartService);
  });

  it('adds the same product as one line and totals it', () => {
    cart.add(ring);
    cart.add(ring);
    expect(cart.items().length).toBe(1);
    expect(cart.subtotal()).toBe(ring.price * 2);
  });

  it('keeps options apart and refuses a missing one', () => {
    cart.add(hoodie);
    cart.add(hoodie, 'pink-m');
    expect(cart.count()).toBe(0);
    cart.add(hoodie, 'midnight-m');
    cart.add(hoodie, 'maroon-m', 2);
    expect(cart.items().map(({ variant, quantity }) => [variant.color, quantity])).toEqual([
      ['Midnight', 1],
      ['Maroon', 2],
    ]);
  });

  it('caps the quantity and removes a line at zero', () => {
    cart.add(ring);
    cart.setQuantity(ring.id, ringOption, 99);
    expect(cart.count()).toBe(MAX_QUANTITY);
    cart.setQuantity(ring.id, ringOption, 0);
    expect(cart.items()).toEqual([]);
  });

  it('follows the stock of the option', () => {
    const products = TestBed.inject(ListedProductService);
    cart.add(hoodie, 'midnight-m', 5);
    products.setStock(hoodie.id, 'midnight-m', 2);
    expect(cart.count()).toBe(2);
    expect(cart.canAddMore(cart.items()[0])).toBe(false);
    products.setStock(hoodie.id, 'midnight-m', 0);
    expect(cart.items()).toEqual([]);
    expect(cart.missingCount()).toBe(1);
    cart.removeMissing();
    expect(cart.missingCount()).toBe(0);
  });

  it('follows a change in another tab', () => {
    cart.restore();
    const lines = [{ productId: ring.id, variantId: ringOption, quantity: 2 }];
    localStorage.setItem('aasmit.cart', JSON.stringify(lines));
    dispatchEvent(new StorageEvent('storage', { key: 'aasmit.cart' }));
    expect(cart.count()).toBe(2);
  });

  it('charges shipping only below the free amount', () => {
    expect(cart.shipping()).toBe(0);
    cart.add(ring);
    expect(cart.shipping()).toBe(79);
    cart.add(ring);
    expect(cart.shipping()).toBe(0);
  });

  it('restores saved lines and ignores bad data', () => {
    const saved = [
      { productId: ring.id, variantId: ringOption, quantity: 3 },
      { productId: ring.id, quantity: 3 },
      { productId: 'gone', variantId: 'a', quantity: 1 },
      null,
    ];
    localStorage.setItem('aasmit.cart', JSON.stringify(saved));
    cart.restore();
    expect(cart.count()).toBe(3);

    localStorage.setItem('aasmit.cart', '{broken');
    expect(() => cart.restore()).not.toThrow();
  });
});
