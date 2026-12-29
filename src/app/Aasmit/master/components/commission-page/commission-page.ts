import { Component, inject } from '@angular/core';
import { CatalogService } from '@modules/products/catalog/services/catalog.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { MarketplaceSettingsService } from '../../services/marketplace-settings.service';

/** What the store keeps from each sale, by category. */

@Component({
  selector: 'app-commission-page',
  imports: [ConsolePage],
  templateUrl: './commission-page.html',
  styleUrl: './commission-page.css',
})
export class CommissionPage {
  private readonly marketplaceSettings = inject(MarketplaceSettingsService);
  protected readonly settings = this.marketplaceSettings.settings;
  protected readonly categories = inject(CatalogService).categories;

  protected setDefault(value: string): void {
    const percent = this.percent(value);
    if (percent !== null) this.marketplaceSettings.update({ defaultCommissionPercent: percent });
  }

  /** An empty field goes back to the default. */
  protected setCategory(slug: string, value: string): void {
    this.marketplaceSettings.setCategoryCommission(slug, this.percent(value));
  }

  private percent(value: string): number | null {
    return value === '' ? null : Math.min(Math.max(Number(value), 0), 100);
  }
}
