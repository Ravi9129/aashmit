import {
  SAMPLE_PRODUCTS,
  sampleProductAnswer,
} from '@modules/products/catalog/testing/sample-catalog';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CartService } from '@modules/products/bag/services/cart.service';
import { App } from './app';

describe('App', () => {
  it('restores the saved bag', async () => {
    localStorage.clear();
    const ring = SAMPLE_PRODUCTS.find(({ id }) => id === 'blue-stone-ring')!;
    const { productVariantId } = sampleProductAnswer(ring).colors[0].variants[0];
    const line = { productId: ring.id, variantId: `${productVariantId}`, quantity: 2 };
    localStorage.setItem('aasmit.cart', JSON.stringify([line]));
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(App);
    await vi.waitFor(() => expect(TestBed.inject(CartService).count()).toBe(2));
  });
});
