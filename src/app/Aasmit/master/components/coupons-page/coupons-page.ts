import { rupees } from '@shared/utils/rupees';
import { Component, inject } from '@angular/core';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { ToggleField } from '@shared/components/toggle-field/toggle-field';
import { Coupon } from '../../models/coupon.model';
import { CouponService } from '../../services/coupon.service';
import { CouponEditor } from '../coupon-editor/coupon-editor';

@Component({
  selector: 'app-coupons-page',
  imports: [ConsolePage, CouponEditor, ToggleField],
  templateUrl: './coupons-page.html',
  styleUrl: './coupons-page.css',
})
export class CouponsPage {
  private readonly coupon = inject(CouponService);
  protected readonly coupons = this.coupon.coupons;

  protected describe(coupon: Coupon): string {
    const { kind, value, minimumOrder, maximumDiscount, department, expiresOn } = coupon;
    return [
      kind === 'percent' ? `${value}% off` : `${rupees(value)} off`,
      minimumOrder && `orders from ${rupees(minimumOrder)}`,
      kind === 'percent' && maximumDiscount && `up to ${rupees(maximumDiscount)}`,
      department && `only ${department}`,
      expiresOn && `last day ${expiresOn}`,
    ]
      .filter(Boolean)
      .join(', ');
  }

  protected save(coupon: Coupon): void {
    this.coupon.save(coupon);
  }

  protected setActive(id: string, isActive: boolean): void {
    this.coupon.setActive(id, isActive);
  }
}
