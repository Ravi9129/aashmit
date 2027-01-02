import { Component, computed, inject, input } from '@angular/core';
import { Icon } from '@shared/components/icon/icon';
import { Facet } from '../../models/facet.model';
import { ProductFacetService } from '../../services/product-facet.service';

/** What is filtered now. Each one can be removed. */
@Component({
  selector: 'app-chosen-filters',
  imports: [Icon],
  templateUrl: './chosen-filters.html',
  styleUrl: './chosen-filters.css',
})
export class ChosenFilters {
  private readonly productFacet = inject(ProductFacetService);
  readonly facets = input.required<readonly Facet[]>();
  protected readonly chips = computed(() =>
    this.facets().flatMap(({ key, label, values, options }) =>
      values.map((value) => ({
        key,
        value,
        label: `${label}: ${options.find((option) => option.value === value)?.label ?? value}`,
      })),
    ),
  );

  protected remove(key: string, value: string): void {
    const facet = this.facets().find((item) => item.key === key);
    this.productFacet.choose(key, facet?.values.filter((item) => item !== value) ?? []);
  }
}
