export type PurchaseOrderStatus = 'sent' | 'accepted' | 'declined' | 'dispatched' | 'received';

/** The master team asking a vendor for stock. */
export interface PurchaseOrder {
  id: string;
  vendorId: string;
  productId: string;
  variantId: string;
  quantity: number;
  /** Rupees for one piece. */
  unitCost: number;
  /** ISO date. */
  neededBy: string;
  status: PurchaseOrderStatus;
  statusReason?: string;
  createdOn: string;
}

/** What the master team fills in. */
export type PurchaseOrderDetails = Omit<
  PurchaseOrder,
  'id' | 'status' | 'statusReason' | 'createdOn'
>;
