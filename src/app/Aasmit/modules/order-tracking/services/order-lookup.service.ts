import { inject, Injectable } from '@angular/core';
import { ApiClient } from '@shared/api/services/api-client.service';
import { OrderAnswer } from '@modules/orders/models/order-answer.model';
import { TrackedOrder } from '../models/tracked-order.model';

type TrackedOrderAnswer = Pick<
  OrderAnswer,
  'orderNumber' | 'status' | 'expectedOn' | 'courierName' | 'trackingNumber' | 'events'
>;

/** Finds an order without signing in. Fails when the number and the phone do not fit. */
@Injectable({ providedIn: 'root' })
export class OrderLookupService {
  private readonly api = inject(ApiClient);

  async find(orderNumber: string, phone: string): Promise<TrackedOrder> {
    const answer = await this.api.send(
      this.api.post<TrackedOrderAnswer>('/store/track-order', {
        orderNumber: orderNumber.trim().toUpperCase(),
        phone: phone.replace(/\D/g, '').slice(-10),
      }),
    );
    const { courierName, trackingNumber } = answer;
    return {
      id: answer.orderNumber,
      status: answer.status,
      expectedBy: answer.expectedOn,
      events: answer.events.map(({ status, note, createdAt }) => ({ status, note, on: createdAt })),
      ...(courierName && { shipment: { courierName, trackingNumber: trackingNumber ?? '' } }),
    };
  }
}
