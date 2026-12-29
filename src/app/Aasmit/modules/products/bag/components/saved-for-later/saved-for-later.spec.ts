import { TestBed } from '@angular/core/testing';
import { clickText, render } from '@shared/testing/render';
import { CartService } from '../../services/cart.service';
import { CatalogService } from '@modules/products/catalog/services/catalog.service';
import { SavedForLaterService } from '../../services/saved-for-later.service';
import { SavedForLater } from './saved-for-later';

describe('SavedForLater', () => {
  it('lists saved products and moves them to the bag', async () => {
    localStorage.clear();
    const { fixture, element } = await render(SavedForLater);
    expect(element.querySelector('section')).toBeNull();
    const cart = TestBed.inject(CartService);
    cart.add(TestBed.inject(CatalogService).productById('blue-stone-ring')!);
    TestBed.inject(SavedForLaterService).save(cart.items()[0]);
    await fixture.whenStable();
    clickText(element, 'Move to bag');
    await fixture.whenStable();
    expect(cart.count()).toBe(1);
    expect(element.querySelector('section')).toBeNull();
  });
});
