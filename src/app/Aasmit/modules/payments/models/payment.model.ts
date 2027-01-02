import { OnlinePayment } from '@modules/orders/models/order.model';

/** A payment that the API opened. The amount always comes from there. */
export interface PaymentStart {
  paymentId: number;
  gatewayOrderId: string;
  /** Null while no Razorpay keys are set. Then a test window opens. */
  keyId: string | null;
  isTest: boolean;
  amount: number;
  status: 'waiting' | 'paid';
}

export interface PaymentRequest {
  payment: PaymentStart;
  description: string;
  customer?: { name: string; phone: string };
}

export interface PaymentConfig {
  isAvailable: boolean;
  keyId: string | null;
  isTest: boolean;
}

/** What Razorpay hands over after a payment. */
export interface RazorpayAnswer {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

export type PaymentKind = OnlinePayment['kind'];

export interface PaymentFailure {
  reason: string;
  /** Money may have left the account, so nothing may be cancelled. */
  mayBePaid: boolean;
}

/** A message that the shopper may read. */
export class PaymentProblem extends Error {
  constructor(
    message: string,
    readonly mayBePaid = false,
  ) {
    super(message);
  }
}
