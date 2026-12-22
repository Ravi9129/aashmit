import { Component, inject } from '@angular/core';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { ToggleField } from '@shared/components/toggle-field/toggle-field';
import { MarketplaceSettings } from '../../models/marketplace-settings.model';
import { MarketplaceSettingsService } from '../../services/marketplace-settings.service';
import { MarketplaceAmounts } from '../marketplace-amounts/marketplace-amounts';

/** The switches that decide who sells, which brands show and how shoppers pay. */

@Component({
  selector: 'app-marketplace-control-page',
  imports: [ConsolePage, MarketplaceAmounts, ToggleField],
  templateUrl: './marketplace-control-page.html',
  styleUrl: './marketplace-control-page.css',
})
export class MarketplaceControlPage {
  private readonly marketplaceSettings = inject(MarketplaceSettingsService);
  protected readonly settings = this.marketplaceSettings.settings;

  protected change(changes: Partial<MarketplaceSettings>): void {
    this.marketplaceSettings.update(changes);
  }
}
