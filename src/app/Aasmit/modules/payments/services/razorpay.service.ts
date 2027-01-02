import { DOCUMENT, inject, Injectable } from '@angular/core';
import { SITE_CONFIG } from '@shared/data/site.config';
import { PaymentProblem, PaymentRequest, RazorpayAnswer } from '../models/payment.model';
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
  async pay(request: PaymentRequest): Promise<void> {
    await this.loadScript();
    await this.confirm(await this.openWindow(request));
  }

  private openWindow({ payment, description, customer }: PaymentRequest): Promise<RazorpayAnswer> {
    const { Razorpay } = this.document.defaultView as RazorpayWindow;
    const color = getComputedStyle(this.document.documentElement).getPropertyValue('--color-brand');
    return new Promise((resolve, reject) => {
      new Razorpay!({
        key: payment.keyId,
        order_id: payment.gatewayOrderId,
        amount: Math.round(payment.amount * 100),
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
  private async confirm(answer: RazorpayAnswer): Promise<void> {
    for (let attempt = 1; attempt <= CONFIRM_TRIES; attempt++) {
      try {
        if (await this.gateway.confirm(answer)) return;
      } catch {
        // Tried again below.
      }
      await new Promise((resolve) => setTimeout(resolve, attempt * 400));
    }
    throw new PaymentProblem(
      `We could not confirm the payment ${answer.razorpay_payment_id}. Do not pay again. Look at your orders in a few minutes, or send us this number.`,
      true,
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
