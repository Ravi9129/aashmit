import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CatalogService } from '@modules/products/catalog/services/catalog.service';
import { PRICE_RANGES } from '@modules/products/product-list/data/price-ranges.data';

const DISCOUNTS = [25, 40, 50];

/** Short ways to products of one price or discount. Groups without products are left out. */
@Component({
  selector: 'app-budget-links',
  imports: [RouterLink],
  templateUrl: './budget-links.html',
  styleUrl: './budget-links.css',
})
export class BudgetLinks {
  private readonly products = inject(CatalogService).products;

  protected readonly links = computed(() => [
    ...PRICE_RANGES.filter(({ range }) =>
      this.products().some(({ price }) => price >= range.from && price <= range.to),
    ).map(({ value, label }) => ({ label, query: { price: value } })),
    ...DISCOUNTS.filter((percent) =>
      this.products().some(
        ({ price, compareAtPrice }) =>
          !!compareAtPrice && (1 - price / compareAtPrice) * 100 >= percent,
      ),
    ).map((percent) => ({ label: `${percent}% off or more`, query: { discount: `${percent}` } })),
  ]);
}
