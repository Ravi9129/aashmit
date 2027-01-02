import { DecimalPipe } from '@angular/common';
import { Component, inject, input, output } from '@angular/core';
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
  /** Number of the product. */
  readonly productId = input.required<string>();
  readonly chosen = output<VendorPrice>();

  protected readonly prices = inject(VendorPriceService).ofProduct(this.productId);
}
