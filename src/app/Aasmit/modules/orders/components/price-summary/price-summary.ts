import { DecimalPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { OrderTotals } from '../../models/order.model';

/** Subtotal, discount, delivery and total. Used at checkout and on every order. */

@Component({
  selector: 'app-price-summary',
  imports: [DecimalPipe],
  templateUrl: './price-summary.html',
  styleUrl: './price-summary.css',
})
export class PriceSummary {
  readonly totals = input.required<OrderTotals>();
  readonly couponCode = input<string>();
}
