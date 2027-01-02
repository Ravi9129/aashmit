import { Component, inject, signal } from '@angular/core';
import { apiErrorMessage } from '@shared/api/utils/api-error';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { ToggleField } from '@shared/components/toggle-field/toggle-field';
import { MasterSettings } from '../../models/marketplace-settings.model';
import { MasterSettingsService } from '../../services/master-settings.service';
import { MarketplaceAmounts } from '../marketplace-amounts/marketplace-amounts';
import { StoreDetailsForm } from '../store-details-form/store-details-form';
import { StoreLimitsForm } from '../store-limits-form/store-limits-form';

/** The switches that decide who sells, which brands show and how shoppers pay. */

@Component({
  selector: 'app-marketplace-control-page',
  imports: [ConsolePage, MarketplaceAmounts, StoreDetailsForm, StoreLimitsForm, ToggleField],
  templateUrl: './marketplace-control-page.html',
  styleUrl: './marketplace-control-page.css',
})
export class MarketplaceControlPage {
  private readonly masterSettings = inject(MasterSettingsService);

  protected readonly settings = this.masterSettings.settings;
  protected readonly isSaved = signal(false);
  protected readonly problem = signal('');

  protected async change(changes: Partial<MasterSettings>): Promise<void> {
    this.isSaved.set(false);
    this.problem.set('');
    try {
      await this.masterSettings.change(changes);
      this.isSaved.set(true);
    } catch (error) {
      this.problem.set(apiErrorMessage(error));
      // The switch goes back to what is really saved.
      this.settings.reload();
    }
  }
}
