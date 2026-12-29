/** Money in a code. Whoever adds the code first gets the amount in the wallet. */
export interface GiftCard {
  /** The code, without spaces. */
  id: string;
  amount: number;
  buyerId: string;
  recipientName: string;
  message: string;
  boughtOn: string;
  paymentReference: string;
  /** Customer who added it to the wallet. */
  redeemedBy?: string;
  redeemedOn?: string;
  /** Stopped by the master team, for example after a fraud report. */
  isBlocked?: boolean;
}

export type GiftCardDetails = Pick<GiftCard, 'amount' | 'recipientName' | 'message'>;
