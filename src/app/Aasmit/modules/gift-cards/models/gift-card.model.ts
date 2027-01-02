import { PaymentStart } from '@modules/payments/models/payment.model';

/** A card the shopper bought. */
export interface GiftCard {
  giftCardId: number;
  code: string;
  amount: number;
  recipientName: string;
  message: string;
  boughtAt: string;
  isRedeemed: boolean;
  /** Stopped by the master. */
  isBlocked: boolean;
}

export type GiftCardDetails = Pick<GiftCard, 'amount' | 'recipientName' | 'message'>;

export interface StartedGiftCard {
  giftCardId: number;
  payment: PaymentStart;
}
