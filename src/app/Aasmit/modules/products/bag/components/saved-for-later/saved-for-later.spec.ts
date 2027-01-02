import { fakeApi } from '@shared/testing/fake-api';
import { clickText, render } from '@shared/testing/render';
import { TestBed } from '@angular/core/testing';
import {
  SAMPLE_PRODUCTS,
  sampleProductAnswer,
} from '@modules/products/catalog/testing/sample-catalog';
import { signInAs } from '@shared/testing/sign-in-as';
import { CartService } from '../../services/cart.service';
import { SavedForLater } from './saved-for-later';

describe('SavedForLater', () => {
  it('lists saved products and moves them to the bag', async () => {
    localStorage.clear();
    signInAs({ role: 'customer' });
    const { slug, colors } = sampleProductAnswer(
      SAMPLE_PRODUCTS.find(({ id }) => id === 'blue-stone-ring')!,
    );
    const { productVariantId } = colors[0].variants[0];
    const line = { variant: { slug, productVariantId }, quantity: 2 };
    fakeApi()
      .on('GET /customer/bag', { items: [], savedItems: [line] })
      .on(`POST /customer/bag/${productVariantId}/move-to-bag`, { items: [line], savedItems: [] });
    const { fixture, element } = await render(SavedForLater);
    await vi.waitFor(() => expect(element.textContent).toContain('Blue Stone Ring'));
    clickText(element, 'Move to bag');
    await fixture.whenStable();
    expect(TestBed.inject(CartService).count()).toBe(2);
    expect(element.querySelector('section')).toBeNull();
  });
});
