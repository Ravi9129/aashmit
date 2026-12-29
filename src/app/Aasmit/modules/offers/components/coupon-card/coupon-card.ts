import { DatePipe } from '@angular/common';
import { Component, computed, input, signal } from '@angular/core';
import { Coupon } from '@master/models/coupon.model';
import { rupees } from '@shared/utils/rupees';

/** One coupon with its rules and a button that copies the code. */
@Component({
  selector: 'app-coupon-card',
  imports: [DatePipe],
  templateUrl: './coupon-card.html',
  styleUrl: './coupon-card.css',
})
export class CouponCard {
  readonly coupon = input.required<Coupon>();
  protected readonly isCopied = signal(false);
  protected readonly saving = computed(() => {
    const { kind, value } = this.coupon();
    return kind === 'percent' ? `${value}% off` : `${rupees(value)} off`;
  });
  protected readonly rules = computed(() => {
    const { department, maximumDiscount, minimumOrder } = this.coupon();
    const products = department ? `${department.replaceAll('-', ' ')} worth ` : '';
    const limit = maximumDiscount ? `, up to ${rupees(maximumDiscount)}` : '';
    return minimumOrder
      ? `On ${products}${rupees(minimumOrder)} or more${limit}.`
      : `On every order${limit}.`;
  });

  protected copy(): void {
    void navigator.clipboard?.writeText(this.coupon().id).then(() => this.isCopied.set(true));
  }
}
