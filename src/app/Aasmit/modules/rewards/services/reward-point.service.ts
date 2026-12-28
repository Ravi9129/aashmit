import { inject, Injectable } from '@angular/core';
import { Order } from '@modules/orders/models/order.model';
import { OrderService } from '@modules/orders/services/order.service';
import { ReturnRequestService } from '@modules/orders/services/return-request.service';

export interface RewardEntry {
  order: Order;
  earned: number;
  used: number;
  /** Points of a delivered order wait until it can no longer be returned. */
  isWaiting: boolean;
}

/** Points from orders. Everything is worked out from the orders, so it can never go out of step. */
@Injectable({ providedIn: 'root' })
export class RewardPointService {
  private readonly order = inject(OrderService);
  private readonly returnRequest = inject(ReturnRequestService);

  /** Newest first. Cancelled orders earn nothing and give used points back. */
  entries(customerId: string, now = new Date()): RewardEntry[] {
    return this.order
      .ordersByCustomer(customerId)
      .filter(({ status }) => status !== 'cancelled')
      .map((order) => ({
        order,
        earned: this.earned(order),
        used: order.pointsUsed ?? 0,
        isWaiting: this.isWaiting(order, now),
      }))
      .filter(({ earned, used }) => earned || used);
  }

  /** One point is worth one rupee. */
  balance(customerId: string, now = new Date()): number {
    const points = this.entries(customerId, now).reduce(
      (sum, { earned, used, isWaiting }) => sum + (isWaiting ? 0 : earned) - used,
      0,
    );
    return Math.max(points, 0);
  }

  private earned(order: Order): number {
    const request = this.returnRequest.requestByOrder(order.id);
    const isRefunded = request?.status === 'completed' && request.resolution === 'refund';
    const paid = order.lines.reduce((sum, line) => sum + this.order.paidFor(line), 0);
    const kept = paid - (isRefunded ? request.refundAmount : 0);
    return Math.floor((kept * (order.rewardPercent ?? 0)) / 100);
  }

  private isWaiting(order: Order, now: Date): boolean {
    const until = this.returnRequest.returnableUntil(order);
    const request = this.returnRequest.requestByOrder(order.id);
    const isReturnOpen = !!request && !['completed', 'rejected'].includes(request.status);
    return !until || now <= until || isReturnOpen;
  }
}
