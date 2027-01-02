import { DOCUMENT, inject, Injectable } from '@angular/core';
import { OnlinePayment } from '@modules/orders/models/order.model';
import { SITE_CONFIG } from '@shared/data/site.config';
import {
  ConfirmedPayment,
  PaymentConfig,
  PaymentProblem,
  PaymentRequest,
  RazorpayAnswer,
} from '../models/payment.model';
import { PaymentGatewayService } from './payment-gateway.service';

const SCRIPT_URL = 'https://checkout.razorpay.com/v1/checkout.js';
const CONFIRM_TRIES = 3;

type RazorpayWindow = Window & {
  Razorpay?: new (options: Record<string, unknown>) => { open(): void };
};

/** Opens the payment window of Razorpay. Card and bank details stay inside that window. */
@Injectable({ providedIn: 'root' })
export class RazorpayService {
  private readonly gateway = inject(PaymentGatewayService);
  private readonly document = inject(DOCUMENT);

  /** Rejects with a `PaymentProblem` when the shopper stops or the payment cannot be confirmed. */
  async pay(request: PaymentRequest, { keyId, isTest }: PaymentConfig): Promise<OnlinePayment> {
    const [orderId] = await Promise.all([
      this.gateway.createOrder(request.amount),
      this.loadScript(),
    ]);
    const answer = await this.openWindow(request, keyId!, orderId);
    const { kind, amount } = await this.confirm(answer);
    const reference = answer.razorpay_payment_id;
    if (amount !== Math.round(request.amount * 100)) throw this.unconfirmed(reference);
    return { kind, reference, isTest, paidOn: new Date().toISOString() };
  }

  private openWindow(
    { amount, description, customer }: PaymentRequest,
    key: string,
    orderId: string,
  ): Promise<RazorpayAnswer> {
    const { Razorpay } = this.document.defaultView as RazorpayWindow;
    const color = getComputedStyle(this.document.documentElement).getPropertyValue('--color-brand');
    return new Promise((resolve, reject) => {
      new Razorpay!({
        key,
        order_id: orderId,
        amount: Math.round(amount * 100),
        currency: 'INR',
        name: SITE_CONFIG.brandName,
        description,
        prefill: { name: customer?.name, contact: customer?.phone },
        theme: { color: color.trim() },
        handler: resolve,
        modal: {
          confirm_close: true,
          ondismiss: () =>
            reject(new PaymentProblem('You closed the payment before it was finished.')),
        },
      }).open();
    });
  }

  /** The shopper has paid by now, so a weak connection gets more than one try. */
  private async confirm(answer: RazorpayAnswer): Promise<ConfirmedPayment> {
    for (let attempt = 1; attempt <= CONFIRM_TRIES; attempt++) {
      try {
        return await this.gateway.confirm(answer);
      } catch {
        await new Promise((resolve) => setTimeout(resolve, attempt * 400));
      }
    }
    throw this.unconfirmed(answer.razorpay_payment_id);
  }

  private unconfirmed(paymentId: string): PaymentProblem {
    return new PaymentProblem(
      `We could not confirm the payment ${paymentId}. Do not pay again. Send us this number if money was taken.`,
    );
  }

  private loadScript(): Promise<void> {
    if ((this.document.defaultView as RazorpayWindow).Razorpay) return Promise.resolve();
    return new Promise((resolve, reject) => {
      const script = this.document.createElement('script');
      script.src = SCRIPT_URL;
      script.onload = () => resolve();
      script.onerror = () => {
        script.remove();
        reject(new PaymentProblem('The payment window did not open. Check your connection.'));
      };
      this.document.head.append(script);
    });
  }
}
