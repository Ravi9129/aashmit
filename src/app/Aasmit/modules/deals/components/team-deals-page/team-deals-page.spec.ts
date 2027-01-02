import { fakeApi } from '@shared/testing/fake-api';
import { clickText, fill, render } from '@shared/testing/render';
import { sampleTeamProduct } from '@modules/products/catalog/testing/sample-team-product';
import { TeamDealsPage } from './team-deals-page';

describe('TeamDealsPage', () => {
  it('lets a seller start a deal', async () => {
    fakeApi()
      .on('GET /seller/products', { items: [sampleTeamProduct()], total: 1 })
      .on('PUT /seller/products/3/deal', sampleTeamProduct());
    const { fixture, element } = await render(TeamDealsPage, { scope: 'own' });
    fill(element, 'select', '3');
    fill(element, 'input[type=number]', '400');
    fill(element, 'input[type=datetime-local]', '2027-02-01T18:00');
    clickText(element, 'Start');
    await fixture.whenStable();
    expect(fakeApi().bodies('PUT /seller/products/3/deal')).toEqual([
      { price: 400, endsAt: new Date('2027-02-01T18:00').toISOString() },
    ]);
  });

  it('lets the master team stop a deal, but not start one', async () => {
    const deal = { price: 400, endsAt: '2027-02-01T12:30:00Z', isRunning: true };
    fakeApi()
      .on('GET /master/deals', { items: [sampleTeamProduct({ deal })], total: 1 })
      .on('DELETE /master/deals/3');
    const { fixture, element } = await render(TeamDealsPage, { scope: 'all' });
    expect(element.querySelector('app-deal-editor')).toBeNull();
    [...element.querySelectorAll<HTMLButtonElement>('td button')][0].click();
    await fixture.whenStable();
    expect(fakeApi().bodies('DELETE /master/deals/3').length).toBe(1);
  });
});
