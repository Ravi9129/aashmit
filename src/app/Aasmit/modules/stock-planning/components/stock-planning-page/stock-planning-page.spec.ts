import { fakeApi } from '@shared/testing/fake-api';
import { render } from '@shared/testing/render';
import { StockPlanningPage } from './stock-planning-page';

describe('StockPlanningPage', () => {
  it('opens the order form with the suggested pieces', async () => {
    fakeApi().on('GET /master/stock-planning', {
      items: [
        {
          productId: 1,
          productName: 'Blue Stone Ring',
          productVariantId: 101,
          color: 'Silver',
          size: null,
          stock: 2,
          sold: 0,
          onTheWay: 0,
          daysLeft: null,
          suggested: 3,
        },
      ],
      total: 1,
    });
    const { element } = await render(StockPlanningPage);
    expect(element.textContent).toContain('No sales yet');
    expect(element.querySelector('td a')?.getAttribute('href')).toBe(
      '/master/vendors?product=1&option=101&pieces=3#order-stock',
    );
  });
});
