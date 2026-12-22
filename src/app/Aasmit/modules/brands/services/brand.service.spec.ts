import { TestBed } from '@angular/core/testing';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { BrandService } from './brand.service';

describe('BrandService', () => {
  const details = { brandName: 'Blue Kite', relationship: 'owner', proof: 'TM 1' } as const;
  const names = (service: BrandService) => service.brandsForSeller('s1').map(({ name }) => name);
  let service: BrandService;

  beforeEach(() => {
    localStorage.clear();
    service = TestBed.inject(BrandService);
  });

  it('gives a seller the brand only after approval', () => {
    expect(service.request('s1', details)).toBeNull();
    expect(names(service)).toEqual([]);
    expect(service.request('s1', { ...details, brandName: 'blue  kite' })).toContain('already');
    service.approve(service.requestsBySeller('s1')[0].id);
    expect(names(service)).toEqual(['Blue Kite']);
  });

  it('approves by itself when the master team allows it, except our own brand', () => {
    TestBed.inject(MarketplaceSettingsService).update({ brandApprovalRequired: false });
    service.request('s1', details);
    service.request('s1', { ...details, brandName: 'AASMIT' });
    expect(names(service)).toEqual(['Blue Kite']);
  });
});
