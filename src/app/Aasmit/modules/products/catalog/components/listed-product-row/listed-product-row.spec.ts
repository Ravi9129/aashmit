import { sampleTeamProduct } from '@modules/products/catalog/testing/sample-team-product';
import { render } from '@shared/testing/render';
import { ListedProductRow } from './listed-product-row';

describe('ListedProductRow', () => {
  it('shows the status and why it was not approved', async () => {
    localStorage.clear();
    const product = sampleTeamProduct({ status: 'rejected', statusReason: 'Blurred photo' });
    const { element } = await render(ListedProductRow, { product });
    expect(element.textContent).toContain('Not approved');
    expect(element.textContent).toContain('Blurred photo');
  });
});
