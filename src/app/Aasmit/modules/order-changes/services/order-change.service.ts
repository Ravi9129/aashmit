import { inject, Injectable } from '@angular/core';
import { DeliveryAreaService } from '@modules/delivery/services/delivery-area.service';
import { Order, PostalAddress } from '@modules/orders/models/order.model';
import { OrderService } from '@modules/orders/services/order.service';

/** What a shopper may still change after ordering. */
@Injectable({ providedIn: 'root' })
export class OrderChangeService {
  private readonly order = inject(OrderService);
  private readonly deliveryArea = inject(DeliveryAreaService);

  /** Until it is packed, because the label is printed then. */
  canChange({ status }: Order): boolean {
    return status === 'placed' || status === 'confirmed';
  }

  /** Returns why it did not work, or null. */
  change(orderId: string, address: PostalAddress, deliveryNote: string): string | null {
    const order = this.order.orderById(orderId);
    if (!order || !this.canChange(order)) return 'This order is already packed.';
    const { problem } = this.deliveryArea.check(address.pinCode);
    if (problem) return problem;
    this.order.changeDelivery(orderId, address, deliveryNote.trim());
    return null;
  }
}
