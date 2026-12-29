import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, input, output } from '@angular/core';
import { VendorService } from '@vendor/services/vendor.service';
import { VendorPrice } from '../../models/vendor-price.model';
import { VendorPriceService } from '../../services/vendor-price.service';

/** Prices of all vendors for one product. The master team picks one for the order. */
@Component({
  selector: 'app-vendor-price-list',
  imports: [DecimalPipe],
  templateUrl: './vendor-price-list.html',
  styleUrl: './vendor-price-list.css',
})
export class VendorPriceList {
  private readonly vendorPrice = inject(VendorPriceService);
  private readonly vendor = inject(VendorService);

  readonly productId = input.required<string>();
  readonly chosen = output<VendorPrice>();

  protected readonly rows = computed(() =>
    this.vendorPrice.pricesOfProduct(this.productId()).map((price) => ({
      price,
      vendorName: this.vendor.vendorById(price.vendorId)?.name ?? price.vendorId,
    })),
  );
}
