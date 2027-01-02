import { fakeApi } from '@shared/testing/fake-api';
import { TestBed } from '@angular/core/testing';
import { clickText, render } from '@shared/testing/render';
import { CartService } from '@modules/products/bag/services/cart.service';
import { SAMPLE_PRODUCTS, sampleCard } from '@modules/products/catalog/testing/sample-catalog';
import { BoughtTogether } from './bought-together';

describe('BoughtTogether', () => {
  it('adds only the ticked products', async () => {
    localStorage.clear();
    const others = ['sweatshirts', 'jackets', 'shirts'].map((slug) =>
      SAMPLE_PRODUCTS.find(({ categorySlug }) => categorySlug === slug)!,
    );
    fakeApi().on('GET /store/products/zip-travel-hoodie/related', others.map(sampleCard));
    const { fixture, element } = await render(BoughtTogether, { product: SAMPLE_PRODUCTS[0] });
    await vi.waitFor(() => expect(element.querySelectorAll('[type=checkbox]').length).toBe(3));
    element.querySelector<HTMLInputElement>('[type="checkbox"]')!.click();
    await fixture.whenStable();
    clickText(element, 'Add 2 to bag');
    expect(TestBed.inject(CartService).count()).toBe(2);
  });
});
