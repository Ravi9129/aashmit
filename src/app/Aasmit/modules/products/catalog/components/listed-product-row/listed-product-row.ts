import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { BrandService } from '@modules/brands/services/brand.service';
import { StatusBadge } from '@shared/components/status-badge/status-badge';
import { totalStock } from '@shared/utils/product-variants';
import { LISTING_STATUS_LABELS } from '../../data/listing-status.data';
import { ListedProduct } from '../../models/listed-product.model';
import { ProductPicture } from '@modules/products/product-cards/components/product-picture/product-picture';

/** Picture, name, brand, status and stock of a product in the seller and master areas. */

@Component({
  selector: 'app-listed-product-row',
  imports: [DecimalPipe, ProductPicture, StatusBadge],
  templateUrl: './listed-product-row.html',
  styleUrl: './listed-product-row.css',
})
export class ListedProductRow {
  private readonly brand = inject(BrandService);
  readonly product = input.required<ListedProduct>();
  protected readonly brandName = computed(
    () => this.brand.brandById(this.product().brandId)?.name ?? '',
  );
  protected readonly status = computed(() => LISTING_STATUS_LABELS[this.product().status]);
  protected readonly stock = computed(() => totalStock(this.product()));
}
