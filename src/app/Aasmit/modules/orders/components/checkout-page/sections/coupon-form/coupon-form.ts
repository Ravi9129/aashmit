import { DecimalPipe } from '@angular/common';
import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-coupon-form',
  imports: [DecimalPipe],
  templateUrl: './coupon-form.html',
  styleUrl: './coupon-form.css',
})
export class CouponForm {
  /** The coupon that is taken off now. */
  readonly code = input.required<string | null>();
  readonly saving = input(0);
  /** Why the last code was not taken. */
  readonly problem = input<string | null>(null);
  /** Empty to take the coupon away. */
  readonly applied = output<string>();

  protected remove(field: HTMLInputElement): void {
    field.value = '';
    this.applied.emit('');
  }
}
