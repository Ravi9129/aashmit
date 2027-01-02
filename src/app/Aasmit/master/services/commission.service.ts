import { inject, Injectable } from '@angular/core';
import { ApiClient } from '@shared/api/services/api-client.service';
import { MasterAccessService } from '@master/core/services/master-access.service';
import { CategoryCommission } from '../models/category-commission.model';
import { MarketplaceSettingsService } from './marketplace-settings.service';

const PATH = '/master/commission';

interface DefaultCommission {
  defaultCommissionPercent: number;
}

/** What Aasmit keeps from each sale. */
@Injectable({ providedIn: 'root' })
export class CommissionService {
  private readonly api = inject(ApiClient);
  private readonly access = inject(MasterAccessService);
  private readonly marketplaceSettings = inject(MarketplaceSettingsService);

  readonly standard = this.api.load<DefaultCommission, number | null>(
    () => this.ifAllowed(PATH),
    null,
    ({ defaultCommissionPercent }) => defaultCommissionPercent,
  );
  readonly categories = this.api.load<CategoryCommission[]>(
    () => this.ifAllowed(`${PATH}/categories`),
    [],
  );

  async setStandard(defaultCommissionPercent: number): Promise<void> {
    await this.api.send(this.api.put(PATH, { defaultCommissionPercent }));
    this.standard.set(defaultCommissionPercent);
    this.marketplaceSettings.update({ defaultCommissionPercent });
  }

  /** `null` puts the category back on the default. */
  async setCategory(categoryId: number, commissionPercent: number | null): Promise<void> {
    await this.api.send(this.api.put(`${PATH}/categories/${categoryId}`, { commissionPercent }));
    this.categories.reload();
  }

  private ifAllowed(path: string): string | undefined {
    return this.access.canOpen(PATH) ? path : undefined;
  }
}
