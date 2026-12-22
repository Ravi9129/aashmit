export type ReturnStatusId = 'requested' | 'approved' | 'rejected' | 'picked-up' | 'completed';

export const RETURN_REASONS = [
  'Wrong size or fit',
  'Damaged or faulty',
  'Not as described',
  'Wrong product received',
  'Changed my mind',
] as const;

export interface ReturnLine {
  productId: string;
  variantId: string;
  name: string;
  color: string;
  size?: string;
  quantity: number;
}

export interface ReturnRequest {
  id: string;
  orderId: string;
  customerId: string;
  sellerId: string;
  lines: ReturnLine[];
  reason: string;
  note: string;
  resolution: 'refund' | 'replacement';
  /** What the shopper paid for these lines. */
  refundAmount: number;
  status: ReturnStatusId;
  statusReason?: string;
  requestedOn: string;
}
