import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { render } from '@shared/testing/render';
import { ListedProductRow } from './listed-product-row';

describe('ListedProductRow', () => {
  it('shows the status and why it was not approved', async () => {
    localStorage.clear();
    const product = { ...SAMPLE_PRODUCTS[0], status: 'rejected', statusReason: 'Blurred photo' };
    const { element } = await render(ListedProductRow, { product });
    expect(element.textContent).toContain('Not approved');
    expect(element.textContent).toContain('Blurred photo');
  });
});
