import { rupees } from '@shared/utils/rupees';
import { inject, Injectable } from '@angular/core';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { SellerAccountService } from '@seller/services/seller-account.service';
import { Product } from '@shared/models/product.model';

/**
 * Decides when cash on delivery is offered. Strongest first: the master switch, the master block
 * on a seller, then the choice of the seller for each product.
 */
@Injectable({ providedIn: 'root' })
export class CashOnDeliveryService {
  private readonly seller = inject(SellerAccountService);
  private readonly settings = inject(MarketplaceSettingsService).settings;

  isAllowedFor(product: Product): boolean {
    return (
      this.settings().cashOnDelivery &&
      product.cashOnDelivery !== false &&
      !this.seller.sellerById(product.sellerId)?.cashOnDeliveryBlocked
    );
  }

  /** Why a bag cannot be paid in cash, or null. The amount is without the cash fee. */
  problem(products: readonly Product[], amount: number): string | null {
    const { cashOnDelivery, cashOnDeliveryMinimum, cashOnDeliveryLimit } = this.settings();
    if (!cashOnDelivery) return 'Cash on delivery is switched off.';
    const blocked = products.filter((product) => !this.isAllowedFor(product));
    if (blocked.length) {
      return `No cash on delivery for ${blocked.map(({ name }) => name).join(', ')}.`;
    }
    if (amount < cashOnDeliveryMinimum) {
      return `Cash on delivery is available from ${rupees(cashOnDeliveryMinimum)}.`;
    }
    if (cashOnDeliveryLimit && amount > cashOnDeliveryLimit) {
      return `Cash on delivery is available up to ${rupees(cashOnDeliveryLimit)}.`;
    }
    return null;
  }
}
