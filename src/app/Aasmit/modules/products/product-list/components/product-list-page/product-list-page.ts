import { Component, inject, input } from '@angular/core';
import { CatalogService } from '@modules/products/catalog/services/catalog.service';
import { ProductListing } from '../product-listing/product-listing';

/** Every product in the store, plus search. Inputs are filled by the router from the address. */
@Component({
  selector: 'app-product-list-page',
  imports: [ProductListing],
  templateUrl: './product-list-page.html',
  styleUrl: './product-list-page.css',
})
export class ProductListPage {
  protected readonly catalog = inject(CatalogService);

  readonly q = input<string>();
  readonly sort = input<string>();
}
