import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, input, output } from '@angular/core';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { PaymentGatewayService } from '@modules/payments/services/payment-gateway.service';
import { PaymentMethodId } from '../../../../models/order.model';

/** Cash on delivery or online. An option that cannot be used says why. */
@Component({
  selector: 'app-payment-method',
  imports: [DecimalPipe],
  templateUrl: './payment-method.html',
  styleUrl: './payment-method.css',
})
export class PaymentMethod {
  readonly method = input.required<PaymentMethodId>();
  readonly cashProblem = input.required<string | null>();
  readonly onlineProblem = input<string | null>(null);
  /** Rupees saved by paying online. */
  readonly onlineDiscount = input(0);
  readonly chosen = output<PaymentMethodId>();
  protected readonly settings = inject(MarketplaceSettingsService).settings;
  private readonly config = inject(PaymentGatewayService).config.value;

  protected readonly onlineNote = computed(() => {
    const problem = this.onlineProblem();
    if (problem) return problem;
    const config = this.config();
    const provider = config?.keyId ? 'Safe payment with Razorpay' : '';
    const test = config?.isTest ? 'Test mode, no real money is taken' : '';
    return [provider, test].filter(Boolean).join('. ');
  });
}
