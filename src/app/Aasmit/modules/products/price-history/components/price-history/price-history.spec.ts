import { TestBed } from '@angular/core/testing';
import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { render } from '@shared/testing/render';
import { PriceHistoryService } from '../../services/price-history.service';
import { PriceHistoryList } from './price-history';

describe('PriceHistoryList', () => {
  it('appears after a price change and says when it is the lowest', async () => {
    localStorage.clear();
    const product = { ...SAMPLE_PRODUCTS[0], price: 900 };
    const { fixture, element } = await render(PriceHistoryList, { product });
    expect(element.querySelector('details')).toBeNull();
    TestBed.inject(PriceHistoryService).change(product.id, 1000, 900);
    await fixture.whenStable();
    expect(element.textContent).toContain('Lowest price so far');
    expect(element.querySelectorAll('li').length).toBe(2);
  });
});
