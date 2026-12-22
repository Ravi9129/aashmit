import { render } from '@shared/testing/render';
import { PriceSummary } from './price-summary';

describe('PriceSummary', () => {
  it('shows free delivery and the coupon', async () => {
    const { element } = await render(PriceSummary, {
      totals: { subtotal: 1398, discount: 98, shipping: 0, total: 1300 },
      couponCode: 'TEST',
    });
    expect(element.textContent).toContain('Coupon TEST');
    expect(element.textContent).toContain('Free');
    expect(element.querySelector('.total')?.textContent).toContain('₹1,300');
  });
});
