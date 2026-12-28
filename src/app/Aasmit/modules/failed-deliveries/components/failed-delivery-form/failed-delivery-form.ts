import { Component, computed, inject, input } from '@angular/core';
import { MAX_DELIVERY_TRIES, Order } from '@modules/orders/models/order.model';
import { OrderService } from '@modules/orders/services/order.service';
import { FAILED_DELIVERY_REASONS } from '../../data/failed-delivery-reasons.data';

/** The delivery team says why a parcel could not be handed over. */
@Component({
  selector: 'app-failed-delivery-form',
  templateUrl: './failed-delivery-form.html',
  styleUrl: './failed-delivery-form.css',
})
export class FailedDeliveryForm {
  private readonly orderService = inject(OrderService);
  readonly order = input.required<Order>();
  protected readonly reasons = FAILED_DELIVERY_REASONS;
  protected readonly triesLeft = computed(
    () => MAX_DELIVERY_TRIES - (this.order().failedDeliveries?.length ?? 0),
  );

  protected save(reason: string): void {
    if (reason) this.orderService.failDelivery(this.order().id, reason);
  }
}
