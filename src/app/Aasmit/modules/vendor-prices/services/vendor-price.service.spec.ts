import { TestBed } from '@angular/core/testing';
import { VendorPriceService } from './vendor-price.service';

describe('VendorPriceService', () => {
  it('keeps one price for each vendor and product, lowest first', () => {
    localStorage.clear();
    const service = TestBed.inject(VendorPriceService);
    const details = { productId: 'ring', unitCost: 90, minimumPieces: 10, readyInDays: 5 };
    service.save('a', details);
    service.save('b', { ...details, unitCost: 80 });
    service.save('a', { ...details, unitCost: 70 });
    expect(service.pricesOfProduct('ring').map(({ vendorId }) => vendorId)).toEqual(['a', 'b']);
    service.remove('a-ring');
    expect(service.pricesOfVendor('a')).toEqual([]);
  });
});
