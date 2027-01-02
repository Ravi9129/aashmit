export type PurchaseOrderStatus = 'sent' | 'accepted' | 'declined' | 'dispatched' | 'received';

/** What the master team counted when the stock arrived. */
export interface StockReceipt {
  goodPieces: number;
  damagedPieces: number;
  note: string;
}

/** What the master team fills in. */
export interface PurchaseOrderDetails {
  vendorId: number;
  productVariantId: number;
  quantity: number;
  /** Rupees for one piece. */
  unitCost: number;
  /** ISO date. */
  neededBy: string;
}

/** The master team asking a vendor for stock. */
export interface PurchaseOrder extends PurchaseOrderDetails {
  purchaseOrderId: number;
  purchaseOrderNumber: string;
  vendorName: string;
  productId: number;
  productName: string;
  color: string;
  size: string | null;
  status: PurchaseOrderStatus;
  statusReason: string;
  /** Null until the stock was counted. */
  goodPieces: number | null;
  damagedPieces: number | null;
  receiptNote: string;
}

/** A product of our own store that can be ordered from vendors. */
export interface OwnProduct {
  productId: number;
  name: string;
  variants: { productVariantId: number; color: string; size: string | null; stock: number }[];
}
