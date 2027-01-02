import { Order } from './order.model';
import { ReturnRequest } from './return-request.model';

/** An order of the shopper, with what can still be done. The API decides that. */
export interface CustomerOrder extends Order {
  canCancel: boolean;
  canChangeDelivery: boolean;
  canReturn: boolean;
  /** ISO date and time. Set after the delivery. */
  returnableUntil?: string;
  request?: ReturnRequest;
}
