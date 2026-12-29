import { Component, computed, inject, signal } from '@angular/core';
import { CouponEditor } from '@master/components/coupon-editor/coupon-editor';
import { Coupon } from '@master/models/coupon.model';
import { CouponService } from '@master/services/coupon.service';
import { describeCoupon } from '@master/utils/describe-coupon';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { ToggleField } from '@shared/components/toggle-field/toggle-field';
import { SessionService } from '@users/core/services/session.service';

/** Coupons a seller gives on the own products. The seller pays for them. */
@Component({
  selector: 'app-seller-coupons-page',
  imports: [ConsolePage, CouponEditor, ToggleField],
  templateUrl: './seller-coupons-page.html',
  styleUrl: './seller-coupons-page.css',
})
export class SellerCouponsPage {
  private readonly coupon = inject(CouponService);
  private readonly session = inject(SessionService);
  protected readonly sellerId = this.session.sellerId;
  protected readonly coupons = computed(() =>
    this.coupon.coupons().filter(({ seller }) => seller?.id === this.sellerId()),
  );
  protected readonly problem = signal('');
  protected readonly describe = describeCoupon;

  protected save(coupon: Coupon): void {
    const existing = this.coupon.coupons().find(({ id }) => id === coupon.id);
    const isTaken = !!existing && existing.seller?.id !== this.sellerId();
    this.problem.set(isTaken ? `The code ${coupon.id} is already used. Choose another one.` : '');
    if (isTaken) return;
    const name = this.session.sessionOf('seller')?.name ?? '';
    this.coupon.save({ ...coupon, seller: { id: this.sellerId(), name } });
  }

  protected setActive(id: string, isActive: boolean): void {
    this.coupon.setActive(id, isActive);
  }
}
