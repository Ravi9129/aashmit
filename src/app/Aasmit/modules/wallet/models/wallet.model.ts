import { Page } from '@shared/api/models/page.model';

/** Why money or points moved. */
export type CreditReason =
  | 'gift-card'
  | 'invite'
  | 'purchase'
  | 'purchase-unpaid'
  | 'order-cancelled'
  | 'order-returned'
  | 'order-kept';

export interface WalletEntry {
  walletEntryId: number;
  /** Below zero when it was spent. */
  amount: number;
  reason: CreditReason;
  orderNumber: string | null;
  note: string;
  createdAt: string;
}

export interface Wallet {
  balance: number;
  entries: Page<WalletEntry>;
}
