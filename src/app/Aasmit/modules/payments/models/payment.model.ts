import { OnlinePayment } from '@modules/orders/models/order.model';

/** What the shopper is asked to pay. */
export interface PaymentRequest {
  /** In rupees. */
  amount: number;
  description: string;
  customer?: { name: string; phone: string };
}

/** Answer of /api/payments/config. */
export interface PaymentConfig {
  /** Public Razorpay key. `null` means no keys are set, so the built-in test window opens. */
  keyId: string | null;
  /** No real money is taken. */
  isTest: boolean;
}

/** What the Razorpay window gives back after a payment. */
export interface RazorpayAnswer {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

/** Answer of /api/payments/confirm. */
export interface ConfirmedPayment {
  kind: OnlinePayment['kind'];
  /** In paise, as Razorpay counts. */
  amount: number;
}

/** A reason the shopper can read. */
export class PaymentProblem extends Error {}
