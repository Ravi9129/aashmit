import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ApiAction } from '@shared/api/utils/api-action';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { VendorPriceDetails } from '../../models/vendor-price.model';
import { VendorPriceService } from '../../services/vendor-price.service';
import { VendorPriceForm } from '../vendor-price-form/vendor-price-form';

/** The price list of a vendor. */
@Component({
  selector: 'app-vendor-prices-page',
  imports: [ConsolePage, DatePipe, DecimalPipe, EmptyState, VendorPriceForm],
  templateUrl: './vendor-prices-page.html',
  styleUrl: './vendor-prices-page.css',
})
export class VendorPricesPage {
  private readonly vendorPrice = inject(VendorPriceService);

  protected readonly products = this.vendorPrice.products();
  protected readonly prices = this.vendorPrice.own();
  protected readonly action = new ApiAction();

  protected async save(details: VendorPriceDetails): Promise<void> {
    await this.action.run(() => this.vendorPrice.save(details));
    this.prices.reload();
  }

  protected async remove(productId: number): Promise<void> {
    await this.action.run(() => this.vendorPrice.remove(productId));
    this.prices.reload();
  }
}
