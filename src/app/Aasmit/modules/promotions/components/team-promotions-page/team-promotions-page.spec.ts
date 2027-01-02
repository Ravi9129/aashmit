import { fakeApi } from '@shared/testing/fake-api';
import { clickText, render } from '@shared/testing/render';
import { sampleTeamProduct } from '@modules/products/catalog/testing/sample-team-product';
import { TeamPromotionsPage } from './team-promotions-page';

describe('TeamPromotionsPage', () => {
  it('lets the master team approve a promotion', async () => {
    const product = sampleTeamProduct({ promotionStatus: 'in-review' });
    fakeApi()
      .on('GET /master/promotions', { items: [product], total: 1 })
      .on('PUT /master/promotions/3/status', product);
    const { fixture, element } = await render(TeamPromotionsPage, { scope: 'all' });
    clickText(element, 'Approve');
    await fixture.whenStable();
    expect(fakeApi().bodies('PUT /master/promotions/3/status')).toEqual([{ status: 'active' }]);
  });
});
