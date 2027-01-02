export type RefundState = 'needs-account' | 'due' | 'sending' | 'paid';

/** A refund for the master team. */
export interface TeamRefund {
  refundId: number;
  customerName: string;
  orderNumber: string;
  reason: 'order-cancelled' | 'product-returned' | 'paid-too-late';
  amount: number;
  status: 'due' | 'sending' | 'paid';
  /** Goes back the way it was paid. The others are sent by hand to a UPI ID. */
  isOnline: boolean;
  /** The shopper has not said where. */
  needsAccount: boolean;
  destination: string;
  reference: string;
  /** What the payment company said when it did not work. */
  problem: string;
}

export interface RefundAmounts {
  due: number;
  needsAccount: number;
  sending: number;
  paid: number;
}
