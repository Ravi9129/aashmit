import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OrderStatus } from '@modules/orders/components/order-status/order-status';
import { Order } from '@modules/orders/models/order.model';
import { OrderService } from '@modules/orders/services/order.service';
import { ProductPicture } from '@modules/products/product-cards/components/product-picture/product-picture';
import { optionLabel } from '@shared/utils/product-variants';

/** One order in a list: products, status, date and total. */

@Component({
  selector: 'app-order-card',
  imports: [DatePipe, DecimalPipe, OrderStatus, ProductPicture, RouterLink],
  templateUrl: './order-card.html',
  styleUrl: './order-card.css',
})
export class OrderCard {
  private readonly orderService = inject(OrderService);
  readonly order = input.required<Order>();
  protected readonly total = computed(() => this.orderService.totals(this.order()).value);
  protected readonly placedOn = computed(() => this.orderService.placedOn(this.order()));
  protected readonly optionLabel = optionLabel;
}
