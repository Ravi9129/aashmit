import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { ListedProductService } from '@modules/products/catalog/services/listed-product.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { OWN_SELLER_ID } from '@shared/data/own-store.data';
import { SessionService } from '@users/core/services/session.service';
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
  private readonly listed = inject(ListedProductService);
  private readonly vendorId = inject(SessionService).vendorId;

  protected readonly products = computed(() =>
    this.listed.productsBySeller(OWN_SELLER_ID).filter(({ status }) => status === 'live'),
  );
  protected readonly rows = computed(() =>
    this.vendorPrice.pricesOfVendor(this.vendorId()).map((price) => ({
      price,
      name: this.listed.productById(price.productId)?.name ?? price.productId,
    })),
  );

  protected save(details: VendorPriceDetails): void {
    this.vendorPrice.save(this.vendorId(), details);
  }

  protected remove(id: string): void {
    this.vendorPrice.remove(id);
  }
}
