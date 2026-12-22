import { Order } from '@modules/orders/models/order.model';

export type PayoutStatus = 'requested' | 'paid' | 'rejected';

/** Money a seller asked for. The master team pays it by bank transfer. */
export interface Payout {
  id: string;
  sellerId: string;
  orderIds: string[];
  amount: number;
  status: PayoutStatus;
  statusReason?: string;
  requestedOn: string;
  /** Bank reference number, after it was paid. */
  reference?: string;
  paidOn?: string;
}

export type EarningState = 'on-hold' | 'ready' | 'requested' | 'paid';

/** What one delivered order earns the seller. */
export interface SellerEarning {
  order: Order;
  /** Without refunded pieces. */
  sales: number;
  commission: number;
  /** Fixed fee for each order. */
  orderFee: number;
  /** What the seller receives. */
  amount: number;
  state: EarningState;
  /** Why it is on hold. */
  waitingFor?: string;
}
