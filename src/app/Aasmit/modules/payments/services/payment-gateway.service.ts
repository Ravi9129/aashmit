import { inject, Injectable } from '@angular/core';
import { ApiClient } from '@shared/api/services/api-client.service';
import { PaymentConfig, PaymentKind, RazorpayAnswer } from '../models/payment.model';

const PATH = '/customer/payments';

/** Payments go through the API. The secret key never reaches the browser. */
@Injectable({ providedIn: 'root' })
export class PaymentGatewayService {
  private readonly api = inject(ApiClient);

  readonly config = this.api.load<PaymentConfig, PaymentConfig | null>(
    () => '/store/payment-config',
    null,
  );

  /** The API checks the signature and asks Razorpay whether the money has arrived. */
  async confirm(answer: RazorpayAnswer): Promise<boolean> {
    const { status } = await this.api.send(
      this.api.post<{ status: string }>(`${PATH}/confirm`, {
        razorpayOrderId: answer.razorpay_order_id,
        razorpayPaymentId: answer.razorpay_payment_id,
        razorpaySignature: answer.razorpay_signature,
      }),
    );
    return status === 'paid';
  }

  /** Works only while the API has no Razorpay keys. */
  async payTest(paymentId: number, kind: PaymentKind): Promise<void> {
    await this.api.send(this.api.post(`${PATH}/pay-test`, { paymentId, kind }));
  }
}
