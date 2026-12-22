import { clickText, fill, render } from '@shared/testing/render';
import { Coupon } from '../../models/coupon.model';
import { CouponEditor } from './coupon-editor';

describe('CouponEditor', () => {
  it('refuses more than 100 percent', async () => {
    const { fixture, element } = await render(CouponEditor);
    const saved: Coupon[] = [];
    fixture.componentInstance.saved.subscribe((coupon) => saved.push(coupon));
    fill(element, 'input', 'diwali');
    fill(element, 'input[type=number]', '120');
    clickText(element, 'Save coupon');
    await fixture.whenStable();
    expect(element.textContent).toContain('at most 100');
    fill(element, 'input[type=number]', '20');
    clickText(element, 'Save coupon');
    expect(saved[0]).toEqual({
      id: 'DIWALI',
      kind: 'percent',
      value: 20,
      minimumOrder: 0,
      maximumDiscount: 0,
      isActive: true,
    });
  });
});
