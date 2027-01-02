import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductPicture } from '@modules/products/product-cards/components/product-picture/product-picture';
import { ProductPrice } from '@modules/products/product-cards/components/product-price/product-price';
import { CatalogService } from '@modules/products/catalog/services/catalog.service';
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
      row('Brand', ({ brandName }) => brandName ?? ''),
      row('Rating', ({ rating, reviewCount }) =>
        reviewCount ? `${rating} of 5 (${reviewCount})` : 'No reviews yet',
      ),
      row('Colours', ({ colors }) => colors.map(({ name }) => name).join(', ')),
      row('Sizes', (product) => sizesOf(product).join(', ') || 'One size'),
      row('Stock', (product) => (totalStock(product) ? 'In stock' : 'Sold out')),
      ...detailLabels.map((label) =>
        row(label, ({ details }) => details.find((item) => item.label === label)?.value ?? ''),
      ),
    ];
  });

  private readonly others = this.catalog.related(() =>
    this.products().length < MAX_COMPARED ? this.products()[0]?.id : undefined,
  );
  protected readonly choices = computed(() =>
    this.others.value().filter(({ id }) => !this.compare.has(id)),
  );

  protected add(select: HTMLSelectElement): void {
    const product = this.choices().find(({ id }) => id === select.value);
    if (product) this.compare.add(product);
    select.value = '';
  }
}
