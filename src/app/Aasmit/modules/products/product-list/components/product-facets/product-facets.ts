import { Component, computed, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { Icon } from '@shared/components/icon/icon';
import { Facet } from '../../models/facet.model';
import { FacetMenu } from '../facet-menu/facet-menu';

/** Every filter menu, and the chosen values as chips that can be removed. They live in the address. */
@Component({
  selector: 'app-product-facets',
  imports: [FacetMenu, Icon],
  templateUrl: './product-facets.html',
  styleUrl: './product-facets.css',
})
export class ProductFacets {
  private readonly router = inject(Router);

  readonly facets = input.required<readonly Facet[]>();
  protected readonly chips = computed(() =>
    this.facets().flatMap(({ key, values, options }) =>
      values.map((value) => ({
        key,
        value,
        label: options.find((option) => option.value === value)?.label ?? value,
      })),
    ),
  );

  protected change(key: string, values: readonly string[]): void {
    this.navigate({ [key]: values.join(',') || null });
  }

  protected remove(key: string, value: string): void {
    const facet = this.facets().find((item) => item.key === key);
    this.change(key, facet?.values.filter((item) => item !== value) ?? []);
  }

  protected clear(): void {
    this.navigate(Object.fromEntries(this.facets().map(({ key }) => [key, null])));
  }

  private navigate(queryParams: Record<string, string | null>): void {
    void this.router.navigate([], { queryParams, queryParamsHandling: 'merge' });
  }
}
