import { Provider, signal } from '@angular/core';
import { PaymentGatewayService } from '../services/payment-gateway.service';

/** For tests: the server has no Razorpay keys, so the test window opens. */
export function provideTestPayments(): Provider {
  const config = { keyId: null, isTest: true };
  return {
    provide: PaymentGatewayService,
    useValue: { config: signal(config), loadConfig: async () => config },
  };
}
