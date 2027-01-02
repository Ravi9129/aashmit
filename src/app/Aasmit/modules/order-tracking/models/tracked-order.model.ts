import { Order } from '@modules/orders/models/order.model';

/** What everybody with the order number and the phone may see. */
export type TrackedOrder = Pick<Order, 'id' | 'status' | 'events' | 'expectedBy' | 'shipment'>;
