import { TestBed } from '@angular/core/testing';
import { VendorService } from './vendor.service';

describe('VendorService', () => {
  it('saves changed details', () => {
    localStorage.clear();
    const service = TestBed.inject(VendorService);
    const vendor = service.vendors()[0];
    service.save({ ...vendor, contactName: 'New contact' });
    expect(service.vendorById(vendor.id)?.contactName).toBe('New contact');
    expect(service.vendors().length).toBe(1);
  });
});
