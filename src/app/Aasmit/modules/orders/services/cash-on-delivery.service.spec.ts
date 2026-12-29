import { TestBed } from '@angular/core/testing';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { SellerAccountService } from '@seller/services/seller-account.service';
import { CashOnDeliveryService } from './cash-on-delivery.service';

describe('CashOnDeliveryService', () => {
  const [product] = SAMPLE_PRODUCTS;

  it('follows the seller for a product, and the master before that', () => {
    localStorage.clear();
    const service = TestBed.inject(CashOnDeliveryService);
    const settings = TestBed.inject(MarketplaceSettingsService);
    expect(service.problem([product], 500)).toBeNull();
    expect(service.problem([{ ...product, cashOnDelivery: false }], 500)).toContain(product.name);
    settings.update({ cashOnDeliveryMinimum: 600 });
    expect(service.problem([product], 500)).toContain('from ₹600');
    TestBed.inject(SellerAccountService).setCashOnDelivery(product.sellerId, false);
    expect(service.isAllowedFor(product)).toBe(false);
  });
});
