import { Component, computed, inject, input } from '@angular/core';
import { Facet } from '../../models/facet.model';
import { ProductFacetService } from '../../services/product-facet.service';
import { FilterGroup } from '../filter-group/filter-group';

/** Every filter below each other: beside the products, or in a side panel on a phone. */
@Component({
  selector: 'app-filter-panel',
  imports: [FilterGroup],
  templateUrl: './filter-panel.html',
  styleUrl: './filter-panel.css',
})
export class FilterPanel {
  protected readonly productFacet = inject(ProductFacetService);
  readonly facets = input.required<readonly Facet[]>();
  /** The side panel has its own heading. */
  readonly showsHeading = input(true);
  protected readonly filled = computed(() => this.facets().filter(({ options }) => options.length));
  protected readonly isFiltered = computed(() => this.facets().some(({ values }) => values.length));
}
