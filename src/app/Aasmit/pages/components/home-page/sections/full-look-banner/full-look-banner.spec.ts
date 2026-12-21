import { TestBed } from '@angular/core/testing';
import { FULL_LOOK } from '@pages/data/home.data';
import { CartService } from '@modules/dashboard/services/cart.service';
import { CatalogService } from '@modules/dashboard/services/catalog.service';
import { FullLookBanner } from './full-look-banner';

describe('FullLookBanner', () => {
  it('adds every product at the total it shows', async () => {
    localStorage.clear();
    const fixture = TestBed.createComponent(FullLookBanner);
    const products = TestBed.inject(CatalogService).productsByIds(FULL_LOOK.productIds);
    fixture.componentRef.setInput('look', FULL_LOOK);
    fixture.componentRef.setInput('products', products);
    await fixture.whenStable();
    const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');
    expect(button.textContent).toContain('₹3,397');
    button.click();
    const cart = TestBed.inject(CartService);
    expect(cart.count()).toBe(3);
    expect(cart.subtotal()).toBe(3397);
  });
});
