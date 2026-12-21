import { TestBed } from '@angular/core/testing';
import { WishlistService } from './wishlist.service';

describe('WishlistService', () => {
  beforeEach(() => localStorage.clear());

  it('toggles a product and remembers it', () => {
    const wishlist = TestBed.inject(WishlistService);
    wishlist.toggle('blue-stone-ring');
    expect(wishlist.has('blue-stone-ring')).toBe(true);
    expect(localStorage.getItem('aasmit.wishlist')).toContain('blue-stone-ring');
    wishlist.toggle('blue-stone-ring');
    expect(wishlist.count()).toBe(0);
  });

  it('restores saved products', () => {
    localStorage.setItem('aasmit.wishlist', '["blue-stone-ring", 5]');
    const wishlist = TestBed.inject(WishlistService);
    wishlist.restore();
    expect(wishlist.products().map((product) => product.id)).toEqual(['blue-stone-ring']);
  });
});
