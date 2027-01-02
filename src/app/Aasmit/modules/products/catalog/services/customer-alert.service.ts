import { inject, Injectable, signal } from '@angular/core';
import { ApiClient } from '@shared/api/services/api-client.service';
import { apiErrorMessage } from '@shared/api/utils/api-error';
import { Product } from '@shared/models/product.model';
import { SessionService } from '@users/core/services/session.service';
import { CustomerAlertsAnswer } from '../models/customer-alerts.model';

const PATH = '/customer/alerts';

/** Shoppers who want to hear when an option is back, or when a product costs less. */
@Injectable({ providedIn: 'root' })
export class CustomerAlertService {
  private readonly api = inject(ApiClient);
  private readonly customerId = inject(SessionService).customerId;

  readonly alerts = this.api.load<CustomerAlertsAnswer>(
    () => (this.customerId() ? PATH : undefined),
    { stockAlerts: [], priceAlerts: [] },
  );
  readonly problem = signal('');

  hasStockAlert(variantId: string): boolean {
    return this.alerts
      .value()
      .stockAlerts.some(({ variant }) => `${variant.productVariantId}` === variantId);
  }

  hasPriceAlert({ id }: Product): boolean {
    return this.alerts.value().priceAlerts.some(({ product }) => product.slug === id);
  }

  setStockAlert(variantId: string, isOn: boolean): Promise<void> {
    return this.set(`${PATH}/stock/${variantId}`, isOn);
  }

  setPriceAlert({ productId }: Product, isOn: boolean): Promise<void> {
    return this.set(`${PATH}/price/${productId}`, isOn);
  }

  private async set(path: string, isOn: boolean): Promise<void> {
    this.problem.set('');
    try {
      await this.api.send(isOn ? this.api.put(path) : this.api.delete(path));
    } catch (error) {
      this.problem.set(apiErrorMessage(error));
    }
    this.alerts.reload();
  }
}
