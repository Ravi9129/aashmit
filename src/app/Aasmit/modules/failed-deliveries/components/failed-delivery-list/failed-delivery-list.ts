import { DatePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { Order } from '@modules/orders/models/order.model';

/** Earlier tries to hand over the parcel. */
@Component({
  selector: 'app-failed-delivery-list',
  imports: [DatePipe],
  templateUrl: './failed-delivery-list.html',
  styleUrl: './failed-delivery-list.css',
})
export class FailedDeliveryList {
  readonly order = input.required<Order>();
}
