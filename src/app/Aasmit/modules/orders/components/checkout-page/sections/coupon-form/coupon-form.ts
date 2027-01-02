import { DecimalPipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { CouponCheck } from '@master/services/coupon.service';

@Component({
  selector: 'app-coupon-form',
  imports: [DecimalPipe],
  templateUrl: './coupon-form.html',
  styleUrl: './coupon-form.css',
})
export class CouponForm {
  readonly check = input.required<CouponCheck | null>();
  /** Why another code was not taken. The applied coupon stays. */
  readonly rejected = input('');
  readonly applied = output<string>();
}
