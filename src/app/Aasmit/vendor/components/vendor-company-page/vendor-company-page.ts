import { Component, inject, signal } from '@angular/core';
import { ApiAction } from '@shared/api/utils/api-action';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { VendorDetails } from '../../models/vendor.model';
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

  protected readonly company = this.vendorService.company();
  protected readonly action = new ApiAction();
  protected readonly isSaved = signal(false);

  protected async save(details: VendorDetails): Promise<void> {
    this.isSaved.set(await this.action.run(() => this.vendorService.saveCompany(details)));
  }
}
