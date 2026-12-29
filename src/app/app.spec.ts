import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CartService } from '@modules/products/bag/services/cart.service';
import { App } from './app';

describe('App', () => {
  it('restores the saved bag', async () => {
    localStorage.clear();
    const line = { productId: 'blue-stone-ring', variantId: 'silver-and-blue', quantity: 2 };
    localStorage.setItem('aasmit.cart', JSON.stringify([line]));
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    expect(TestBed.inject(CartService).count()).toBe(2);
  });
});
