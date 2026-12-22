import { TestBed } from '@angular/core/testing';
import { MarketplaceSettingsService } from './marketplace-settings.service';

describe('MarketplaceSettingsService', () => {
  beforeEach(() => localStorage.clear());

  it('starts with only our own store and brand', () => {
    const { sellersAllowed, otherBrandsAllowed } = TestBed.inject(
      MarketplaceSettingsService,
    ).settings();
    expect([sellersAllowed, otherBrandsAllowed]).toEqual([false, false]);
  });

  it('uses the category commission, or the default', () => {
    const service = TestBed.inject(MarketplaceSettingsService);
    service.setCategoryCommission('rings', 0);
    expect(service.commissionPercent('rings')).toBe(0);
    expect(service.commissionPercent('hoodies')).toBe(10);
    service.setCategoryCommission('rings', null);
    expect(service.commissionPercent('rings')).toBe(10);
  });
});
