import { TeamOrderAnswer } from '@modules/orders/models/order-answer.model';
import { TeamOrder } from '@modules/orders/models/team-order.model';

/** Everything one courier delivers now. */
export interface RunSheet {
  courierId: number;
  courierName: string;
  toCollect: number;
  /** Sorted by PIN code, so near addresses are together. */
  stops: TeamOrder[];
}

export interface RunSheetAnswer extends Omit<RunSheet, 'stops'> {
  stops: TeamOrderAnswer[];
}
