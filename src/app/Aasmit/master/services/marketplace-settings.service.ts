import { computed, inject, Injectable } from '@angular/core';
import { LocalCollectionService } from '@shared/services/local-collection.service';
import { DEFAULT_MARKETPLACE_SETTINGS } from '../data/marketplace-settings.data';
import { MarketplaceSettings } from '../models/marketplace-settings.model';

@Injectable({ providedIn: 'root' })
export class MarketplaceSettingsService {
  private readonly records = inject(LocalCollectionService).open<MarketplaceSettings>(
    'marketplace-settings',
    [DEFAULT_MARKETPLACE_SETTINGS],
  );

  /** Defaults first, so a setting added later has a value in browsers with older saved data. */
  readonly settings = computed<MarketplaceSettings>(() => ({
    ...DEFAULT_MARKETPLACE_SETTINGS,
    ...this.records.all()[0],
  }));

  update(changes: Partial<MarketplaceSettings>): void {
    this.records.save({ ...this.settings(), ...changes });
  }

  commissionPercent(categorySlug: string): number {
    const { categoryCommissions, defaultCommissionPercent } = this.settings();
    return categoryCommissions[categorySlug] ?? defaultCommissionPercent;
  }

  /** `null` puts the category back on the default. */
  setCategoryCommission(categorySlug: string, percent: number | null): void {
    const { [categorySlug]: _removed, ...others } = this.settings().categoryCommissions;
    this.update({
      categoryCommissions: percent === null ? others : { ...others, [categorySlug]: percent },
    });
  }
}
