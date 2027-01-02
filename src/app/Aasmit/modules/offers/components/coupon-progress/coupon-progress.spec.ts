import { TestBed } from '@angular/core/testing';
import { CouponService } from '@master/services/coupon.service';
import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { render } from '@shared/testing/render';
import { CouponProgress } from './coupon-progress';

describe('CouponProgress', () => {
  it('shows the coupon with the least missing', async () => {
    localStorage.clear();
    const coupons = TestBed.inject(CouponService);
    coupons.coupons().forEach(({ id }) => coupons.setActive(id, false));
    const coupon = { kind: 'amount' as const, value: 50, maximumDiscount: 0, isActive: true };
    coupons.save({ ...coupon, id: 'NEAR', minimumOrder: 1000 });
    coupons.save({ ...coupon, id: 'FAR', minimumOrder: 5000 });
    const product = { ...SAMPLE_PRODUCTS[0], price: 900 };
    const items = [{ product, variant: product.variants[0], quantity: 1 }];
    const { element } = await render(CouponProgress, { items });
    expect(element.textContent).toContain('Add ₹100 more to use code NEAR');
  });
});
