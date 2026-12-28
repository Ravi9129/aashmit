import { inject, Injectable } from '@angular/core';
import { SessionService } from '@users/core/services/session.service';
import { Order, OrderStatusId } from '../models/order.model';
import { ReturnRequest, ReturnStatusId } from '../models/return-request.model';
import { TeamScope } from '../models/team-scope.model';
import { OrderService } from './order.service';
import { ReturnRequestService } from './return-request.service';

const DELIVERY_ORDERS: readonly OrderStatusId[] = [
  'packed',
  'shipped',
  'out-for-delivery',
  'delivered',
];
const DELIVERY_RETURNS: readonly ReturnStatusId[] = ['approved', 'picked-up'];

/** Picks the orders and returns that the signed-in team member may see. */
@Injectable({ providedIn: 'root' })
export class TeamOrderService {
  private readonly order = inject(OrderService);
  private readonly returnRequest = inject(ReturnRequestService);
  private readonly sellerId = inject(SessionService).sellerId;

  orders(scope: TeamScope): Order[] {
    return this.order.orders().filter((order) =>
      scope === 'own'
        ? order.sellerId === this.sellerId()
        : scope === 'all' ||
          DELIVERY_ORDERS.includes(order.status) ||
          // Cancelled after the last try. The parcel still has to go back.
          !!order.failedDeliveries?.length,
    );
  }

  returns(scope: TeamScope): ReturnRequest[] {
    return this.returnRequest
      .requests()
      .filter((request) =>
        scope === 'own'
          ? request.sellerId === this.sellerId()
          : scope === 'all' || DELIVERY_RETURNS.includes(request.status),
      );
  }
}
