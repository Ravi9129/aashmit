import { Page } from '@shared/api/models/page.model';

/** A gift card as the master team sees it. The whole code is never sent. */
export interface TeamGiftCard {
  giftCardId: number;
  codeEnding: string;
  amount: number;
  buyerId: number;
  recipientName: string;
  boughtAt: string;
  redeemedAt: string | null;
  isBlocked: boolean;
}

export interface TeamGiftCards {
  unusedAmount: number;
  giftCards: Page<TeamGiftCard>;
}
