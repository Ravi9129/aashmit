import { TestBed } from '@angular/core/testing';
import { fakeApi } from '@shared/testing/fake-api';
import { MarketplaceSettingsService } from './marketplace-settings.service';

describe('MarketplaceSettingsService', () => {
  it('uses the rules of the API, and new ones at once after a change', async () => {
    fakeApi()
      .on('GET /store/settings', { shippingFee: 49 })
      .on('GET /store/partner-terms', { sellersAllowed: true });
    const service = TestBed.inject(MarketplaceSettingsService);
    expect(service.settings().sellersAllowed).toBe(false);
    await vi.waitFor(() => {
      TestBed.tick();
      expect(service.settings()).toMatchObject({ shippingFee: 49, sellersAllowed: true });
    });
    service.update({ shippingFee: 20 });
    expect(service.settings().shippingFee).toBe(20);
  });
});
