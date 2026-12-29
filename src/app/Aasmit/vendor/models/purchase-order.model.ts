export type PurchaseOrderStatus = 'sent' | 'accepted' | 'declined' | 'dispatched' | 'received';

/** What the master team counted when the stock arrived. */
export interface StockReceipt {
  goodPieces: number;
  damagedPieces: number;
  note: string;
}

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
  /** ISO dates of the steps. Older orders have none. */
  dispatchedOn?: string;
  receivedOn?: string;
  receipt?: StockReceipt;
}

/** What the master team fills in. */
export type PurchaseOrderDetails = Omit<
  PurchaseOrder,
  'id' | 'status' | 'statusReason' | 'createdOn' | 'dispatchedOn' | 'receivedOn' | 'receipt'
>;
