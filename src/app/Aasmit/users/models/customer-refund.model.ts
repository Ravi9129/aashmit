/** One refund as the API sends it. */
export interface CustomerRefund {
  refundId: number;
  orderNumber: string | null;
  reason: 'order-cancelled' | 'product-returned' | 'paid-too-late';
  amount: number;
  status: 'due' | 'sending' | 'paid';
  /** Cash orders need the UPI ID of the shopper. */
  needsAccount: boolean;
  destination: string;
  reference: string | null;
  paidAt: string | null;
}
