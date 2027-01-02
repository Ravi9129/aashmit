import { inject, Injectable } from '@angular/core';
import { ApiClient } from '@shared/api/services/api-client.service';
import { MasterAccessService } from '@master/core/services/master-access.service';
import { MasterSettings } from '../models/marketplace-settings.model';
import { MarketplaceSettingsService } from './marketplace-settings.service';

/** The rules of the store, for the master team. */
@Injectable({ providedIn: 'root' })
export class MasterSettingsService {
  private readonly api = inject(ApiClient);
  private readonly access = inject(MasterAccessService);
  private readonly marketplaceSettings = inject(MarketplaceSettingsService);

  readonly settings = this.api.load<MasterSettings, MasterSettings | null>(
    () => (this.access.canOpen('/master/control') ? '/master/settings' : undefined),
    null,
  );

  async change(changes: Partial<MasterSettings>): Promise<void> {
    // Read again first, so the work of a colleague is not written over.
    const current = await this.api.send(this.api.get<MasterSettings>('/master/settings'));
    const saved = await this.api.send(
      this.api.put<MasterSettings>('/master/settings', { ...current, ...changes }),
    );
    this.settings.set(saved);
    this.marketplaceSettings.update(saved);
  }
}
