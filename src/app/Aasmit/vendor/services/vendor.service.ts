import { inject, Injectable } from '@angular/core';
import { LocalCollectionService } from '@shared/services/local-collection.service';
import { SAMPLE_VENDORS } from '../data/vendors.data';
import { Vendor } from '../models/vendor.model';

@Injectable({ providedIn: 'root' })
export class VendorService {
  private readonly records = inject(LocalCollectionService).open<Vendor>('vendors', SAMPLE_VENDORS);

  readonly vendors = this.records.all;

  vendorById(id: string): Vendor | undefined {
    return this.records.find(id);
  }

  save(vendor: Vendor): void {
    this.records.save(vendor);
  }
}
