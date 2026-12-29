import { PurchaseOrder } from '../models/purchase-order.model';

/** Good pieces that arrived. Only these are paid and sold. */
export function receivedPieces({ quantity, receipt }: PurchaseOrder): number {
  return receipt ? receipt.goodPieces : quantity;
}
