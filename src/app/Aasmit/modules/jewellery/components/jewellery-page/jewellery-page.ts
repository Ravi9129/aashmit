import { Component, inject, input } from '@angular/core';
import { ProductListing } from '@modules/products/components/product-listing/product-listing';
import { CatalogService } from '@modules/products/services/catalog.service';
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
  protected readonly catalog = inject(CatalogService);

  readonly category = input<string>();
  readonly sort = input<string>();
}
