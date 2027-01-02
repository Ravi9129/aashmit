import { Page } from '@shared/api/models/page.model';
import { CreditReason } from '@modules/wallet/models/wallet.model';

export interface PointEntry {
  pointEntryId: number;
  /** Below zero when they were used. */
  points: number;
  reason: CreditReason;
  orderNumber: string | null;
  note: string;
  createdAt: string;
}

export interface Points {
  balance: number;
  /** What new orders earn, with the membership. */
  percent: number;
  entries: Page<PointEntry>;
}
