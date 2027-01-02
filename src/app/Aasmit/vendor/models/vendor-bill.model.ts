import { TeamBankAccount } from '@shared/models/bank-account.model';

export type VendorBillStatus = 'sent' | 'approved' | 'rejected' | 'paid';

/** Invoice of a vendor for stock that Aasmit received. */
export interface VendorBill {
  vendorBillId: number;
  purchaseOrderNumber: string;
  /** Number printed on the invoice of the vendor. */
  invoiceNumber: string;
  /** Rupees without tax. Comes from the good pieces of the purchase order. */
  goods: number;
  tax: number;
  total: number;
  status: VendorBillStatus;
  statusReason: string;
  sentAt: string;
  dueOn: string;
  isLate: boolean;
  /** Bank reference number, after it was paid. */
  reference: string;
  /** Only for the master team. */
  vendorName?: string;
  bankAccount?: TeamBankAccount | null;
}

export interface VendorBillDetails {
  purchaseOrderId: number;
  invoiceNumber: string;
  tax: number;
}

export interface VendorBankAccount extends TeamBankAccount {
  vendorId: number;
  vendorName: string;
}

/** What waits for the vendor. */
export interface VendorSummary {
  toAnswer: number;
  toSend: number;
  late: number;
  toBill: number;
  /** Rupees. */
  waitingForCheck: number;
  approved: number;
  paid: number;
  paymentDays: number;
}
