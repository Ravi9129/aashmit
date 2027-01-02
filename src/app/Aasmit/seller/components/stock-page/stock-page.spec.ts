import { fakeApi } from '@shared/testing/fake-api';
import { fill, render } from '@shared/testing/render';
import { sampleTeamProduct } from '@modules/products/catalog/testing/sample-team-product';
import { StockPage } from './stock-page';

describe('StockPage', () => {
  it('saves new stock, and can show only what is low', async () => {
    fakeApi().on('GET /store/limits', { maximumQuantity: 10, lowStock: 3 });
    fakeApi()
      .on('GET /seller/products', { items: [sampleTeamProduct()], total: 1 })
      .on('PUT /seller/variants/31/stock');
    const { fixture, element } = await render(StockPage);
    expect(element.querySelectorAll('input[type=number]').length).toBe(2);
    fill(element, 'input[type=number]', '12');
    await fixture.whenStable();
    expect(fakeApi().bodies('PUT /seller/variants/31/stock')).toEqual([{ stock: 12 }]);
    element.querySelector<HTMLInputElement>('app-toggle-field input')!.click();
    await fixture.whenStable();
    expect(element.querySelectorAll('input[type=number]').length).toBe(1);
  });
});
