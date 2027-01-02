import { Component, DestroyRef, effect, inject, input, output, signal } from '@angular/core';
import { OnlinePayment } from '@modules/orders/models/order.model';
import { PaymentProblem, PaymentRequest } from '../../models/payment.model';
import { PaymentGatewayService } from '../../services/payment-gateway.service';
import { RazorpayService } from '../../services/razorpay.service';
import { TestPaymentDialog } from '../test-payment-dialog/test-payment-dialog';

/** Takes one payment: with Razorpay, or with the test window while no keys are set. */
@Component({
  selector: 'app-online-payment',
  imports: [TestPaymentDialog],
  templateUrl: './online-payment.html',
  styleUrl: './online-payment.css',
})
export class OnlinePaymentWindow {
  private readonly gateway = inject(PaymentGatewayService);
  private readonly razorpay = inject(RazorpayService);

  /** Setting it starts the payment. */
  readonly request = input.required<PaymentRequest | null>();
  readonly paid = output<OnlinePayment>();
  /** With the reason in words. */
  readonly failed = output<string>();

  protected readonly isTesting = signal(false);
  private isGone = false;

  constructor() {
    inject(DestroyRef).onDestroy(() => (this.isGone = true));
    effect(() => {
      const request = this.request();
      this.isTesting.set(false);
      if (request) void this.start(request);
    });
  }

  private async start(request: PaymentRequest): Promise<void> {
    try {
      const config = await this.gateway.loadConfig();
      if (!config.keyId) {
        this.isTesting.set(true);
        return;
      }
      const payment = await this.razorpay.pay(request, config);
      if (!this.isGone) this.paid.emit(payment);
    } catch (error) {
      if (this.isGone) return;
      this.failed.emit(
        error instanceof PaymentProblem
          ? error.message
          : 'Online payment is not available right now. Nothing was charged.',
      );
    }
  }
}
