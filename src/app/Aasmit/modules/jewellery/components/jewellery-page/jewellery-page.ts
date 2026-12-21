import { Component, inject, input } from '@angular/core';
import { ProductListing } from '@modules/dashboard/components/product-listing/product-listing';
import { JewelleryService } from '../../services/jewellery.service';

/** Inputs are filled by the router from the address. */
@Component({
  selector: 'app-jewellery-page',
  imports: [ProductListing],
  templateUrl: './jewellery-page.html',
  styleUrl: './jewellery-page.css',
})
export class JewelleryPage {
  protected readonly jewellery = inject(JewelleryService);

  readonly category = input<string>();
  readonly sort = input<string>();
}
