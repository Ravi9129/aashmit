import { TestBed } from '@angular/core/testing';
import { SAMPLE_PRODUCTS } from '../testing/sample-catalog';
import { CartService, MAX_QUANTITY } from './cart.service';

describe('CartService', () => {
  const product = SAMPLE_PRODUCTS[0];

  beforeEach(() => localStorage.clear());

  it('adds the same product as one line and totals it', () => {
    const cart = TestBed.inject(CartService);
    cart.add(product);
    cart.add(product);
    expect(cart.items().length).toBe(1);
    expect(cart.count()).toBe(2);
    expect(cart.subtotal()).toBe(product.price * 2);
  });

  it('caps the quantity and removes a line at zero', () => {
    const cart = TestBed.inject(CartService);
    cart.add(product);
    cart.setQuantity(product.id, 99);
    expect(cart.count()).toBe(MAX_QUANTITY);
    cart.setQuantity(product.id, 0);
    expect(cart.items()).toEqual([]);
  });

  it('restores saved lines and ignores bad data', () => {
    const cart = TestBed.inject(CartService);
    const saved = [
      { productId: product.id, quantity: 3 },
      { productId: 'gone', quantity: 1 },
      null,
    ];
    localStorage.setItem('aasmit.cart', JSON.stringify(saved));
    cart.restore();
    expect(cart.count()).toBe(3);

    localStorage.setItem('aasmit.cart', '{broken');
    expect(() => cart.restore()).not.toThrow();
  });
});
