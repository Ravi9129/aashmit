import { PurchaseOrder } from '../models/purchase-order.model';

/** Ten rings at ₹120 that the vendor still has to answer. */
export const samplePurchaseOrder = (changes: Partial<PurchaseOrder> = {}): PurchaseOrder => ({
  purchaseOrderId: 11,
  purchaseOrderNumber: 'PO-11',
  vendorId: 3,
  vendorName: 'Shree Textiles',
  productId: 1,
  productVariantId: 101,
  productName: 'Blue Stone Ring',
  color: 'Silver',
  size: null,
  quantity: 10,
  unitCost: 120,
  neededBy: '2027-01-15',
  status: 'sent',
  statusReason: '',
  goodPieces: null,
  damagedPieces: null,
  receiptNote: '',
  ...changes,
});
