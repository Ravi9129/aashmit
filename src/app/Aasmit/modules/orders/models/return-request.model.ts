export type ReturnStatusId = 'requested' | 'approved' | 'rejected' | 'picked-up' | 'completed';

export const RETURN_REASONS = [
  'Wrong size or fit',
  'Damaged or faulty',
  'Not as described',
  'Wrong product received',
  'Changed my mind',
] as const;

export interface ReturnLine {
  /** Number in the API. */
  id?: number;
  productId: string;
  variantId: string;
  name: string;
  color: string;
  size?: string;
  quantity: number;
  /** Colour and size to send instead. Only for an exchange. */
  exchange?: { variantId: string; option: string };
}

export interface ReturnRequest {
  id: string;
  orderId: string;
  customerId: string;
  sellerId: string;
  lines: ReturnLine[];
  reason: string;
  note: string;
  resolution: 'refund' | 'replacement' | 'exchange';
  /** What the shopper paid for these lines. */
  refundAmount: number;
  status: ReturnStatusId;
  /** ISO date and time of the last answer or step. */
  statusOn?: string;
  statusReason?: string;
  requestedOn: string;
}
