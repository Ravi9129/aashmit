import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BrandService } from '@modules/brands/services/brand.service';
import { ProductPicture } from '@modules/products/product-cards/components/product-picture/product-picture';
import { ProductPrice } from '@modules/products/product-cards/components/product-price/product-price';
import { CatalogService } from '@modules/products/catalog/services/catalog.service';
import { ReviewService } from '@modules/reviews/services/review.service';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { PageHeader } from '@shared/components/page-header/page-header';
import { Product } from '@shared/models/product.model';
import { sizesOf, totalStock } from '@shared/utils/product-variants';
import { MAX_COMPARED, ProductCompareService } from '../../services/product-compare.service';

/** Price, rating, options and details of the chosen products side by side. */
@Component({
  selector: 'app-compare-page',
  imports: [EmptyState, PageHeader, ProductPicture, ProductPrice, RouterLink],
  templateUrl: './compare-page.html',
  styleUrl: './compare-page.css',
})
export class ComparePage {
  private readonly review = inject(ReviewService);
  private readonly brand = inject(BrandService);
  private readonly catalog = inject(CatalogService);
  protected readonly compare = inject(ProductCompareService);
  protected readonly products = this.compare.products;

  protected readonly rows = computed(() => {
    const products = this.products();
    const row = (label: string, value: (product: Product) => string) => ({
      label,
      values: products.map((product) => value(product) || 'Not given'),
    });
    const detailLabels = [
      ...new Set(products.flatMap(({ details }) => details.map(({ label }) => label))),
    ];
    return [
      row('Brand', ({ brandId }) => this.brand.brandById(brandId)?.name ?? ''),
      row('Rating', ({ id }) => {
        const { average, count } = this.review.summary(id);
        return count ? `${average} of 5 (${count})` : 'No reviews yet';
      }),
      row('Colours', ({ colors }) => colors.map(({ name }) => name).join(', ')),
      row('Sizes', (product) => sizesOf(product).join(', ') || 'One size'),
      row('Stock', (product) => (totalStock(product) ? 'In stock' : 'Sold out')),
      ...detailLabels.map((label) =>
        row(label, ({ details }) => details.find((item) => item.label === label)?.value ?? ''),
      ),
    ];
  });

  protected readonly choices = computed(() => {
    const [first] = this.products();
    return first && this.products().length < MAX_COMPARED
      ? this.catalog.relatedProducts(first, Infinity).filter(({ id }) => !this.compare.has(id))
      : [];
  });

  protected add(select: HTMLSelectElement): void {
    const product = this.catalog.productById(select.value);
    if (product) this.compare.add(product);
    select.value = '';
  }
}
