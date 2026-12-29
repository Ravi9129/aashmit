import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductPicture } from '@modules/products/product-cards/components/product-picture/product-picture';
import { CatalogService } from '@modules/products/catalog/services/catalog.service';
import { PageHeader } from '@shared/components/page-header/page-header';
import { BrandService } from '../../services/brand.service';

/** All brands that shoppers can buy now. */
@Component({
  selector: 'app-brand-list-page',
  imports: [PageHeader, ProductPicture, RouterLink],
  templateUrl: './brand-list-page.html',
  styleUrl: './brand-list-page.css',
})
export class BrandListPage {
  private readonly catalog = inject(CatalogService);
  private readonly brand = inject(BrandService);
  protected readonly brands = computed(() =>
    this.brand
      .brands()
      .map((brand) => ({ brand, products: this.catalog.productsByBrand(brand.id) }))
      .filter(({ products }) => products.length)
      .sort((a, b) => b.products.length - a.products.length),
  );
}
