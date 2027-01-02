import { fakeApi } from '@shared/testing/fake-api';
import { SAMPLE_SETTINGS } from '@master/testing/sample-settings';
import { TestBed } from '@angular/core/testing';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { render } from '@shared/testing/render';
import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { ProductPromises } from './product-promises';

describe('ProductPromises', () => {
  it('follows the master settings', async () => {
    localStorage.clear();
    fakeApi().on('GET /store/settings', SAMPLE_SETTINGS);
    const { fixture, element } = await render(ProductPromises, {
      product: { ...SAMPLE_PRODUCTS[0], storeName: 'Aasmit' },
    });
    expect(element.textContent).toContain('Cash on delivery');
    expect(element.textContent).toContain('Sold by Aasmit');
    TestBed.inject(MarketplaceSettingsService).update({
      cashOnDelivery: false,
      returnWindowDays: 14,
    });
    await fixture.whenStable();
    expect(element.textContent).not.toContain('Cash on delivery');
    expect(element.textContent).toContain('within 14 days');
  });
});
