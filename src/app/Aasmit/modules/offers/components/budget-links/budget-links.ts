import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductFacetService } from '@modules/products/product-list/services/product-facet.service';

/** Short ways to products of one price or discount. Groups without products are left out. */
@Component({
  selector: 'app-budget-links',
  imports: [RouterLink],
  templateUrl: './budget-links.html',
  styleUrl: './budget-links.css',
})
export class BudgetLinks {
  private readonly facets = inject(ProductFacetService).load(() => ({})).value;

  protected readonly links = computed(() => {
    const { prices = [], discounts = [] } = this.facets() ?? {};
    return [
      ...prices
        .filter(({ productCount }) => productCount)
        .map(({ value, label }) => ({ label, query: { price: value } })),
      ...discounts
        .filter(({ productCount }) => productCount)
        .map(({ value, label }) => ({ label, query: { discount: value } })),
    ];
  });
}
