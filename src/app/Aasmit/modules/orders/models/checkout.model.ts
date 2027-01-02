import { DeliveryCheckAnswer } from '@modules/delivery/models/delivery-check.model';
import { PaymentStart } from '@modules/payments/models/payment.model';
import { AmountsAnswer } from './order-answer.model';

/** What an order would cost with the choices of the shopper. Only the API counts money. */
export interface CheckoutQuote {
  amounts: AmountsAnswer;
  walletBalance: number;
  pointBalance: number;
  /** Saved by paying online, whatever the shopper chose. */
  onlineSaving: number;
  isPaidByWallet: boolean;
  couponCode: string | null;
  couponProblem: string | null;
  delivery: DeliveryCheckAnswer | null;
  /** ISO date. */
  expectedOn: string | null;
  cashProblem: string | null;
  onlineProblem: string | null;
  /** Why the order cannot be placed now. */
  problem: string | null;
}

export interface PlacedCheckout {
  checkoutId: number;
  status: 'awaiting-payment' | 'placed' | 'expired';
  amount: number;
  payment: PaymentStart | null;
  orderNumbers: string[];
}
