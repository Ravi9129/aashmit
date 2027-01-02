import { Component, inject } from '@angular/core';
import { ApiAction } from '@shared/api/utils/api-action';
import { CouponEditor } from '@master/components/coupon-editor/coupon-editor';
import { Coupon, CouponDraft } from '@master/models/coupon.model';
import { CouponService } from '@master/services/coupon.service';
import { describeCoupon } from '@master/utils/describe-coupon';
import { DepartmentChoiceService } from '@modules/products/categories/services/department-choice.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { ToggleField } from '@shared/components/toggle-field/toggle-field';

/** Coupons a seller gives on the own products. The seller pays for them. */
@Component({
  selector: 'app-seller-coupons-page',
  imports: [ConsolePage, CouponEditor, ToggleField],
  templateUrl: './seller-coupons-page.html',
  styleUrl: './seller-coupons-page.css',
})
export class SellerCouponsPage {
  private readonly coupon = inject(CouponService);
  protected readonly coupons = this.coupon.list('seller');
  protected readonly departments = inject(DepartmentChoiceService).list().value;
  protected readonly action = new ApiAction();
  protected readonly describe = describeCoupon;

  protected async add(draft: CouponDraft, editor: CouponEditor): Promise<void> {
    if (await this.action.run(() => this.coupon.add('seller', draft))) editor.clear();
    this.coupons.reload();
  }

  protected async setActive(coupon: Coupon, isActive: boolean): Promise<void> {
    await this.action.run(() => this.coupon.setActive('seller', coupon, isActive));
    this.coupons.reload();
  }
}
