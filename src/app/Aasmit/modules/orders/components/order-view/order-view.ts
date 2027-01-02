import { DatePipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { DELIVERY_TIMES } from '@modules/delivery/data/delivery-times.data';
import { FailedDeliveryList } from '@modules/failed-deliveries/components/failed-delivery-list/failed-delivery-list';
import { Order } from '../../models/order.model';
import { OrderService } from '../../services/order.service';
import { paymentText } from '../../utils/payment-text';
import { AddressCard } from '../address-card/address-card';
import { OrderLines } from '../order-lines/order-lines';
import { OrderStatus } from '../order-status/order-status';
import { OrderTimeline } from '../order-timeline/order-timeline';
import { PriceSummary } from '../price-summary/price-summary';

/** Everything about one order. Buttons for the current area go inside the tag. */

@Component({
  selector: 'app-order-view',
  imports: [
    AddressCard,
    DatePipe,
    FailedDeliveryList,
    OrderLines,
    OrderStatus,
    OrderTimeline,
    PriceSummary,
  ],
  templateUrl: './order-view.html',
  styleUrl: './order-view.css',
})
export class OrderView {
  private readonly orderService = inject(OrderService);
  readonly order = input.required<Order>();
  /** Empty when any time is fine. */
  protected readonly timeText = computed(() => {
    const time = this.order().deliveryTime;
    return time && time !== 'any' ? DELIVERY_TIMES[time] : '';
  });
  protected readonly totals = computed(() => this.orderService.totals(this.order()));
  protected readonly paymentText = computed(() => paymentText(this.order()));
  protected readonly placedOn = computed(() => this.orderService.placedOn(this.order()));
}
