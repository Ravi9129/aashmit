import { Component, input, output } from '@angular/core';
import { Icon } from '@shared/components/icon/icon';

/** Minus, number, plus. */

@Component({
  selector: 'app-quantity-picker',
  imports: [Icon],
  templateUrl: './quantity-picker.html',
  styleUrl: './quantity-picker.css',
})
export class QuantityPicker {
  readonly quantity = input.required<number>();
  readonly canAddMore = input.required<boolean>();
  /** What is counted, read out by screen readers. */
  readonly name = input.required<string>();
  readonly changed = output<number>();
}
