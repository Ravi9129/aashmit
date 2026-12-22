import { Component, computed, input } from '@angular/core';
import { StatusBadge } from '@shared/components/status-badge/status-badge';
import { BRAND_STATUS_LABELS } from '../../data/brand-status.data';
import { BRAND_RELATIONSHIPS, BrandRequest } from '../../models/brand.model';

/** One request to sell a brand. Buttons for the current area go inside the tag. */

@Component({
  selector: 'app-brand-request-row',
  imports: [StatusBadge],
  templateUrl: './brand-request-row.html',
  styleUrl: './brand-request-row.css',
})
export class BrandRequestRow {
  readonly request = input.required<BrandRequest>();
  readonly sellerName = input<string>();
  protected readonly status = computed(() => BRAND_STATUS_LABELS[this.request().status]);
  protected readonly relationship = computed(
    () => BRAND_RELATIONSHIPS.find(({ value }) => value === this.request().relationship)?.label,
  );
}
