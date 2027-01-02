import { fakeApi } from '@shared/testing/fake-api';
import { render } from '@shared/testing/render';
import { SellerPerformancePage } from './seller-performance-page';

describe('SellerPerformancePage', () => {
  it('shows the numbers and the advice of the API', async () => {
    fakeApi().on('GET /seller/reports/performance', {
      orders: 10,
      latePercent: 30,
      cancelledPercent: 0,
      returnedPercent: 0,
      rating: 0,
      reviewCount: 0,
      advice: ['Pack sooner.'],
    });
    const { element } = await render(SellerPerformancePage);
    expect(element.textContent).toContain('30%');
    expect(element.textContent).toContain('Pack sooner.');
  });
});
