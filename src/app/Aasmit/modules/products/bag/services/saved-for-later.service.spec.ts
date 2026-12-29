import { TestBed } from '@angular/core/testing';
import { CartService } from './cart.service';
import { CatalogService } from '@modules/products/catalog/services/catalog.service';
import { SavedForLaterService } from './saved-for-later.service';

describe('SavedForLaterService', () => {
  it('moves a line out of the bag and back', () => {
    localStorage.clear();
    const cart = TestBed.inject(CartService);
    const later = TestBed.inject(SavedForLaterService);
    cart.add(TestBed.inject(CatalogService).productById('blue-stone-ring')!, undefined, 2);
    later.save(cart.items()[0]);
    expect([cart.count(), later.items().length]).toEqual([0, 1]);
    later.moveToBag(later.items()[0]);
    expect([cart.count(), later.items().length]).toEqual([2, 0]);
  });
});
