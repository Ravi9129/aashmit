import { Coupon } from '@master/models/coupon.model';
import { render } from '@shared/testing/render';
import { CouponCard } from './coupon-card';

describe('CouponCard', () => {
  it('explains the coupon', async () => {
    const coupon: Coupon = {
      id: 'SAVE10',
      kind: 'percent',
      value: 10,
      minimumOrder: 1500,
      maximumDiscount: 500,
      isActive: true,
    };
    const { element } = await render(CouponCard, { coupon });
    expect(element.textContent).toContain('10% off');
    expect(element.textContent).toContain('On ₹1,500 or more, up to ₹500.');
  });
});
