import { TestBed } from '@angular/core/testing';
import { render } from '@shared/testing/render';
import { CouponService } from '../../services/coupon.service';
import { CouponsPage } from './coupons-page';

describe('CouponsPage', () => {
  it('switches a coupon off', async () => {
    localStorage.clear();
    const { element } = await render(CouponsPage);
    expect(element.textContent).toContain('10% off, orders from ₹1,499, up to ₹500');
    element.querySelector<HTMLInputElement>('[role=switch]')!.click();
    const available = TestBed.inject(CouponService).availableCoupons();
    expect(available.map(({ id }) => id)).toEqual(['SHINE150']);
  });
});
