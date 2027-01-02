import { Order, OrderStatusId } from './order.model';

/** An order with what the team may do. The API decides that. */
export interface TeamOrder {
  order: Order;
  /** Undefined when this team has nothing to do. */
  nextStatus?: OrderStatusId;
  canCancel: boolean;
  /** To take at the door. 0 for orders that are paid. */
  toCollect: number;
  /** ISO date and time. */
  packBy: string;
  /** Where the courier takes the parcel. */
  pickupAddress: string;
  /** Packed too late, or still not packed. */
  isLate: boolean;
}

/** What comes with a step. Each step needs only some of it. */
export interface OrderStep {
  status: OrderStatusId;
  courierId?: number;
  trackingNumber?: string;
  /** Told by the shopper at the door. */
  deliveryCode?: string;
  collectedAs?: 'cash' | 'upi';
}
