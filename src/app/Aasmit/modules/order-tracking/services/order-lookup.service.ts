import { inject, Injectable } from '@angular/core';
import { Order } from '@modules/orders/models/order.model';
import { OrderService } from '@modules/orders/services/order.service';

/** Finds an order without signing in. Both the number and the phone must fit. */
@Injectable({ providedIn: 'root' })
export class OrderLookupService {
  private readonly order = inject(OrderService);

  find(orderId: string, phone: string): Order | undefined {
    const digits = phone.replace(/\D/g, '').slice(-10);
    const order = this.order.orderById(orderId.trim().toUpperCase());
    return digits.length === 10 && order?.address.phone.slice(-10) === digits ? order : undefined;
  }
}
