import { computed, inject, Injectable, signal } from '@angular/core';
import { ApiClient } from '@shared/api/services/api-client.service';
import { DEFAULT_MARKETPLACE_SETTINGS } from '../data/marketplace-settings.data';
import {
  MarketplaceSettings,
  PartnerTerms,
  StoreSettings,
} from '../models/marketplace-settings.model';

/** Rules of the store as the API gives them to everyone. Only the API decides with them. */
@Injectable({ providedIn: 'root' })
export class MarketplaceSettingsService {
  private readonly api = inject(ApiClient);
  private readonly store = this.api.load<StoreSettings, Partial<MarketplaceSettings>>(
    () => '/store/settings',
    {},
  );
  private readonly terms = this.api.load<PartnerTerms, Partial<MarketplaceSettings>>(
    () => '/store/partner-terms',
    {},
  );
  private readonly changes = signal<Partial<MarketplaceSettings>>({});

  /** The defaults show only until the API has answered. */
  readonly settings = computed<MarketplaceSettings>(() => ({
    ...DEFAULT_MARKETPLACE_SETTINGS,
    ...this.store.value(),
    ...this.terms.value(),
    ...this.changes(),
  }));

  /** Shows new rules at once, after the master team saved them. This saves nothing. */
  update(changes: Partial<MarketplaceSettings>): void {
    this.changes.update((current) => ({ ...current, ...changes }));
  }
}
