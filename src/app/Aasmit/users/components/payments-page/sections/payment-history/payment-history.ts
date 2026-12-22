import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Order } from '@modules/orders/models/order.model';
import { OrderService } from '@modules/orders/services/order.service';
import { paymentText } from '@modules/orders/utils/payment-text';
import { EmptyState } from '@shared/components/empty-state/empty-state';

@Component({
  selector: 'app-payment-history',
  imports: [DatePipe, DecimalPipe, EmptyState, RouterLink],
  templateUrl: './payment-history.html',
  styleUrl: './payment-history.css',
})
export class PaymentHistory {
  private readonly order = inject(OrderService);
  readonly orders = input.required<readonly Order[]>();
  protected readonly rows = computed(() =>
    this.orders().map((order) => ({
      order,
      placedOn: this.order.placedOn(order),
      total: this.order.totals(order).total,
      text: paymentText(order),
    })),
  );
}
