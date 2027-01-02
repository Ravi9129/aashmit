import { Component, inject } from '@angular/core';
import { ApiAction } from '@shared/api/utils/api-action';
import { CouponEditor } from '../coupon-editor/coupon-editor';
import { Coupon, CouponDraft } from '../../models/coupon.model';
import { CouponService } from '../../services/coupon.service';
import { describeCoupon } from '../../utils/describe-coupon';
import { DepartmentChoiceService } from '@modules/products/categories/services/department-choice.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { ToggleField } from '@shared/components/toggle-field/toggle-field';

@Component({
  selector: 'app-coupons-page',
  imports: [ConsolePage, CouponEditor, ToggleField],
  templateUrl: './coupons-page.html',
  styleUrl: './coupons-page.css',
})
export class CouponsPage {
  private readonly coupon = inject(CouponService);
  protected readonly coupons = this.coupon.list('master');
  protected readonly departments = inject(DepartmentChoiceService).list().value;
  protected readonly action = new ApiAction();
  protected readonly describe = describeCoupon;

  protected async add(draft: CouponDraft, editor: CouponEditor): Promise<void> {
    if (await this.action.run(() => this.coupon.add('master', draft))) editor.clear();
    this.coupons.reload();
  }

  protected async setActive(coupon: Coupon, isActive: boolean): Promise<void> {
    await this.action.run(() => this.coupon.setActive('master', coupon, isActive));
    this.coupons.reload();
  }
}
