import { DecimalPipe } from '@angular/common';
import { Component, inject, input, output } from '@angular/core';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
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
  readonly chosen = output<PaymentMethodId>();
  protected readonly settings = inject(MarketplaceSettingsService).settings;
}
