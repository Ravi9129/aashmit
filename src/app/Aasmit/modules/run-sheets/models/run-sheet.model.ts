import { Order } from '@modules/orders/models/order.model';

export interface RunSheetStop {
  order: Order;
  /** Cash or UPI to collect at the door. 0 when it is paid. */
  toCollect: number;
}

/** Everything one courier delivers now. */
export interface RunSheet {
  courierName: string;
  /** Sorted by PIN code, so near addresses are together. */
  stops: RunSheetStop[];
  toCollect: number;
}
