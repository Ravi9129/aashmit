export type VendorBillStatus = 'sent' | 'approved' | 'rejected' | 'paid';

/** Invoice of a vendor for stock that Aasmit received. */
export interface VendorBill {
  id: string;
  vendorId: string;
  purchaseOrderId: string;
  /** Number printed on the invoice of the vendor. */
  invoiceNumber: string;
  /** Rupees without tax. Comes from the purchase order. */
  goods: number;
  tax: number;
  status: VendorBillStatus;
  statusReason?: string;
  sentOn: string;
  dueOn: string;
  /** Bank reference number, after it was paid. */
  reference?: string;
  paidOn?: string;
}

export type VendorBillDetails = Pick<VendorBill, 'purchaseOrderId' | 'invoiceNumber' | 'tax'>;
