import { DatePipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { FailedDeliveryList } from '@modules/failed-deliveries/components/failed-delivery-list/failed-delivery-list';
import { Order } from '../../models/order.model';
import { placedOn } from '../../utils/placed-on';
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
  readonly order = input.required<Order>();
  protected readonly totals = computed(() => this.order().totals);
  protected readonly paymentText = computed(() => paymentText(this.order()));
  protected readonly placedOn = computed(() => placedOn(this.order()));
}
