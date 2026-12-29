import { TestBed } from '@angular/core/testing';
import { CouponService } from '@master/services/coupon.service';
import { clickText, fill, render } from '@shared/testing/render';
import { TEST_USERS } from '@users/core/data/test-users.data';
import { SessionService } from '@users/core/services/session.service';
import { SellerCouponsPage } from './seller-coupons-page';

describe('SellerCouponsPage', () => {
  it('saves a coupon for the own products, but never takes the code of someone else', async () => {
    localStorage.clear();
    TestBed.inject(SessionService).signIn(TEST_USERS[3]);
    const { fixture, element } = await render(SellerCouponsPage);
    fill(element, 'input', 'AASMIT10');
    clickText(element, 'Save coupon');
    await fixture.whenStable();
    expect(element.querySelector('[role=alert]')?.textContent).toContain('already used');
    fill(element, 'input', 'MEERA5');
    clickText(element, 'Save coupon');
    await fixture.whenStable();
    const saved = TestBed.inject(CouponService)
      .coupons()
      .find(({ id }) => id === 'MEERA5');
    expect(saved?.seller?.id).toBe('meera-crafts');
    expect(element.textContent).toContain('MEERA5');
  });
});
