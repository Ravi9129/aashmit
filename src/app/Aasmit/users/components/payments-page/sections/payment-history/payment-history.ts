import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Order } from '@modules/orders/models/order.model';
import { placedOn } from '@modules/orders/utils/placed-on';
import { paymentText } from '@modules/orders/utils/payment-text';
import { EmptyState } from '@shared/components/empty-state/empty-state';

@Component({
  selector: 'app-payment-history',
  imports: [DatePipe, DecimalPipe, EmptyState, RouterLink],
  templateUrl: './payment-history.html',
  styleUrl: './payment-history.css',
})
export class PaymentHistory {
  readonly orders = input.required<readonly Order[]>();
  protected readonly rows = computed(() =>
    this.orders().map((order) => ({
      order,
      placedOn: placedOn(order),
      total: order.totals.value,
      text: paymentText(order),
    })),
  );
}
