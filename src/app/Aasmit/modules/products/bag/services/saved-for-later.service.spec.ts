import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import {
  SAMPLE_PRODUCTS,
  sampleProductAnswer,
} from '@modules/products/catalog/testing/sample-catalog';
import { loadProduct } from '@modules/products/catalog/testing/load-product';
import { fakeApi } from '@shared/testing/fake-api';
import { signInAs } from '@shared/testing/sign-in-as';
import { CartService } from './cart.service';
import { SavedForLaterService } from './saved-for-later.service';

describe('SavedForLaterService', () => {
  beforeEach(() => localStorage.clear());

  it('moves a line out of the bag of a shopper', async () => {
    signInAs({ role: 'customer' });
    const { slug, colors } = sampleProductAnswer(
      SAMPLE_PRODUCTS.find(({ id }) => id === 'blue-stone-ring')!,
    );
    const { productVariantId } = colors[0].variants[0];
    const line = { variant: { slug, productVariantId }, quantity: 2 };
    fakeApi()
      .on('GET /customer/bag', { items: [line], savedItems: [] })
      .on(`POST /customer/bag/${productVariantId}/save-for-later`, {
        items: [],
        savedItems: [line],
      });
    const cart = TestBed.inject(CartService);
    const later = TestBed.inject(SavedForLaterService);
    await vi.waitFor(() => {
      TestBed.tick();
      expect(cart.count()).toBe(2);
    });
    later.save(cart.items()[0]);
    await vi.waitFor(() => expect([cart.count(), later.items().length]).toEqual([0, 1]));
  });

  it('asks a visitor to sign in', async () => {
    const product = await loadProduct('blue-stone-ring');
    TestBed.inject(SavedForLaterService).save({
      product,
      variant: product.variants[0],
      quantity: 1,
    });
    await vi.waitFor(() => expect(TestBed.inject(Router).url).toContain('/sign-in'));
  });
});
