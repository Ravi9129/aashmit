import { describeCoupon } from './describe-coupon';

describe('describeCoupon', () => {
  it('names every rule', () => {
    const text = describeCoupon({
      id: 'A',
      kind: 'percent',
      value: 5,
      minimumOrder: 500,
      maximumDiscount: 100,
      oncePerCustomer: true,
      seller: { id: 's', name: 'Meera' },
      isActive: true,
    });
    expect(text).toContain('5% off, orders from ₹500, up to ₹100');
    expect(text).toContain('Meera');
    expect(text).toContain('once for each shopper');
  });
});
