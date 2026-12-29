import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { FULL_LOOK } from '@pages/data/home.data';
import { CartService } from '@modules/products/bag/services/cart.service';
import { CatalogService } from '@modules/products/catalog/services/catalog.service';
import { FullLookBanner } from './full-look-banner';

describe('FullLookBanner', () => {
  it('adds every product at the total it shows', async () => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(FullLookBanner);
    const products = TestBed.inject(CatalogService).productsByIds(FULL_LOOK.productIds);
    fixture.componentRef.setInput('look', FULL_LOOK);
    fixture.componentRef.setInput('products', products);
    await fixture.whenStable();
    const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');
    expect(button.textContent).toContain('₹3,397');
    const cart = TestBed.inject(CartService);
    button.click();
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Choose a size for Washed Oxford Shirt');
    expect(cart.count()).toBe(0);

    for (const select of fixture.nativeElement.querySelectorAll('select')) {
      select.selectedIndex = 2;
      select.dispatchEvent(new Event('change'));
    }
    button.click();
    expect(cart.count()).toBe(3);
    expect(cart.subtotal()).toBe(3397);
  });
});
