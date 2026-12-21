import { Component, inject, input } from '@angular/core';
import { CatalogService } from '../../services/catalog.service';
import { ProductListing } from '../product-listing/product-listing';

/** Every product in the store, plus search. Inputs are filled by the router from the address. */
@Component({
  selector: 'app-product-dashboard',
  imports: [ProductListing],
  templateUrl: './product-dashboard.html',
  styleUrl: './product-dashboard.css',
})
export class ProductDashboard {
  protected readonly catalog = inject(CatalogService);

  readonly q = input<string>();
  readonly sort = input<string>();
}
