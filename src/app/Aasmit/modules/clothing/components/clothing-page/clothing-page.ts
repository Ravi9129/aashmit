import { Component, inject, input } from '@angular/core';
import { ProductListing } from '@modules/products/components/product-listing/product-listing';
import { CatalogService } from '@modules/products/services/catalog.service';
import { ClothingService } from '../../services/clothing.service';

/** Inputs are filled by the router from the address. */
@Component({
  selector: 'app-clothing-page',
  imports: [ProductListing],
  templateUrl: './clothing-page.html',
  styleUrl: './clothing-page.css',
})
export class ClothingPage {
  protected readonly clothing = inject(ClothingService);
  protected readonly catalog = inject(CatalogService);

  readonly category = input<string>();
  readonly sort = input<string>();
}
