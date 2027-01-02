import { fakeApi } from '@shared/testing/fake-api';
import { render } from '@shared/testing/render';
import { EarningsPage } from './earnings-page';

describe('EarningsPage', () => {
  it('takes discounts and stock off', async () => {
    fakeApi().on('GET /master/earnings', {
      orders: 3,
      ownSales: 1000,
      commission: 100,
      sellerFees: 10,
      charges: 50,
      discounts: 60,
      stockCost: 300,
    });
    const { element } = await render(EarningsPage);
    expect(element.querySelector('tfoot')?.textContent).toContain('₹800');
  });
});
