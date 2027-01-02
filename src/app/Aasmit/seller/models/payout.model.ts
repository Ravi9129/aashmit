import { TeamBankAccount } from '@shared/models/bank-account.model';

export type PayoutStatus = 'requested' | 'paid' | 'rejected';
export type EarningState = 'on-hold' | 'ready' | 'requested' | 'paid';

/** What one delivered order earns the seller. */
export interface SellerEarning {
  orderNumber: string;
  deliveredAt: string;
  /** Without refunded pieces. */
  sales: number;
  commission: number;
  /** Fixed fee for each order. */
  orderFee: number;
  /** What the seller receives. */
  amount: number;
  state: EarningState;
  /** Why it is on hold. */
  waitingFor: string;
}

export interface EarningAmounts {
  onHold: number;
  ready: number;
  requested: number;
  paid: number;
}

/** Money a seller asked for. The master team pays it by bank transfer. */
export interface Payout {
  payoutId: number;
  amount: number;
  status: PayoutStatus;
  statusReason: string;
  /** Bank reference number, after it was paid. */
  reference: string;
  /** Last digits of the bank account. */
  numberEnding: string;
  requestedAt: string;
  paidAt: string | null;
  orders: Pick<SellerEarning, 'orderNumber' | 'amount'>[];
}

/** A payout with the account the master team pays to. */
export interface TeamPayout extends Payout {
  sellerId: number;
  storeName: string;
  holderName: string;
  accountNumber: string | null;
  ifsc: string;
}

export interface SellerBalance {
  sellerId: number;
  storeName: string;
  amounts: EarningAmounts;
  bankAccount: TeamBankAccount | null;
}
