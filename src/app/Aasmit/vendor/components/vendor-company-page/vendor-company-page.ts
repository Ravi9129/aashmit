import { Component, computed, inject, signal } from '@angular/core';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { SessionService } from '@users/core/services/session.service';
import { Vendor } from '../../models/vendor.model';
import { VendorService } from '../../services/vendor.service';
import { VendorForm } from '../vendor-form/vendor-form';

@Component({
  selector: 'app-vendor-company-page',
  imports: [ConsolePage, VendorForm],
  templateUrl: './vendor-company-page.html',
  styleUrl: './vendor-company-page.css',
})
export class VendorCompanyPage {
  private readonly vendorService = inject(VendorService);
  private readonly vendorId = inject(SessionService).vendorId;
  protected readonly vendor = computed(() => this.vendorService.vendorById(this.vendorId()));
  protected readonly isSaved = signal(false);

  protected save(details: Omit<Vendor, 'id'>): void {
    this.vendorService.save({ ...details, id: this.vendorId() });
    this.isSaved.set(true);
  }
}
