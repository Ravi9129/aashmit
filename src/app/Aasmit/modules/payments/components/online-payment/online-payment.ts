import { Component, DestroyRef, effect, inject, input, output, signal } from '@angular/core';
import { apiErrorMessage } from '@shared/api/utils/api-error';
import {
  PaymentFailure,
  PaymentKind,
  PaymentProblem,
  PaymentRequest,
} from '../../models/payment.model';
import { PaymentGatewayService } from '../../services/payment-gateway.service';
import { RazorpayService } from '../../services/razorpay.service';
import { TestPaymentDialog } from '../test-payment-dialog/test-payment-dialog';

/** Opens the payment as soon as it gets a request: Razorpay, or a test window without keys. */
@Component({
  selector: 'app-online-payment',
  imports: [TestPaymentDialog],
  templateUrl: './online-payment.html',
})
export class OnlinePaymentWindow {
  private readonly gateway = inject(PaymentGatewayService);
  private readonly razorpay = inject(RazorpayService);

  readonly request = input.required<PaymentRequest | null>();
  readonly paid = output<void>();
  readonly failed = output<PaymentFailure>();
  protected readonly isTesting = signal(false);
  private isGone = false;

  constructor() {
    inject(DestroyRef).onDestroy(() => (this.isGone = true));
    effect(() => {
      const request = this.request();
      this.isTesting.set(!!request && !request.payment.keyId);
      if (request?.payment.keyId) void this.finish(() => this.razorpay.pay(request));
    });
  }

  protected payTest(kind: PaymentKind): void {
    const request = this.request();
    if (request) void this.finish(() => this.gateway.payTest(request.payment.paymentId, kind));
  }

  protected stop(): void {
    this.failed.emit({
      reason: 'The payment did not go through. Nothing was charged.',
      mayBePaid: false,
    });
  }

  private async finish(pay: () => Promise<void>): Promise<void> {
    try {
      await pay();
      if (!this.isGone) this.paid.emit();
    } catch (error) {
      if (this.isGone) return;
      const isKnown = error instanceof PaymentProblem;
      this.failed.emit({
        reason: isKnown ? error.message : apiErrorMessage(error),
        mayBePaid: isKnown && error.mayBePaid,
      });
    }
  }
}
