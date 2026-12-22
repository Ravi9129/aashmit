import { TestBed } from '@angular/core/testing';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { ListedProductService } from './listed-product.service';

describe('ListedProductService', () => {
  let service: ListedProductService;

  beforeEach(() => {
    localStorage.clear();
    service = TestBed.inject(ListedProductService);
  });

  it('sends an edited seller product back for review, but not our own', () => {
    service.save({ ...service.productById('meera-emerald-drops')!, price: 599 });
    service.save({ ...service.productById('blue-stone-ring')!, price: 599 });
    expect(service.productById('meera-emerald-drops')?.status).toBe('in-review');
    expect(service.productById('blue-stone-ring')?.status).toBe('live');

    TestBed.inject(MarketplaceSettingsService).update({ productApprovalRequired: false });
    service.save(service.productById('meera-emerald-drops')!);
    expect(service.productById('meera-emerald-drops')?.status).toBe('live');
  });

  it('never lets stock go below zero', () => {
    service.setStock('blue-stone-ring', 'silver-and-blue', 2);
    service.changeStock('blue-stone-ring', 'silver-and-blue', -5);
    expect(service.productById('blue-stone-ring')?.variants[0].stock).toBe(0);
  });
});
