export type RefundState = 'needs-account' | 'due' | 'paid';

/** Where a shopper gets refunds of cash orders. */
export interface RefundAccount {
  /** Same as the customer id. */
  id: string;
  upiId: string;
}

/** A refund that was paid. */
export interface RefundPayment {
  /** Same as the order id: an order is refunded once. */
  id: string;
  amount: number;
  destination: string;
  reference: string;
  paidOn: string;
}

export interface Refund {
  orderId: string;
  customerId: string;
  customerName: string;
  reason: 'Order cancelled' | 'Product returned';
  amount: number;
  /** Empty while the shopper has not said where. */
  destination: string;
  state: RefundState;
  payment?: RefundPayment;
}
