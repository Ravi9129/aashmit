import { fakeApi } from '@shared/testing/fake-api';
import { clickText, render } from '@shared/testing/render';
import { sampleTeamProduct } from '@modules/products/catalog/testing/sample-team-product';
import { MasterProductsPage } from './master-products-page';

describe('MasterProductsPage', () => {
  it('approves a product that waits', async () => {
    fakeApi()
      .on('GET /master/products', { items: [sampleTeamProduct({ status: 'in-review' })], total: 1 })
      .on('PUT /master/products/3/status', sampleTeamProduct());
    const { fixture, element } = await render(MasterProductsPage, { status: 'in-review' });
    expect(fakeApi().requests[0].query).toContain('status=in-review');
    clickText(element, 'Approve');
    await fixture.whenStable();
    expect(fakeApi().bodies('PUT /master/products/3/status')).toEqual([
      { status: 'live', reason: '' },
    ]);
  });
});
