import { rupees } from '@shared/utils/rupees';
import { Component, computed, inject } from '@angular/core';
import { Icon, IconName } from '@shared/components/icon/icon';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';

@Component({
  selector: 'app-trust-strip',
  imports: [Icon],
  templateUrl: './trust-strip.html',
  styleUrl: './trust-strip.css',
})
export class TrustStrip {
  private readonly settings = inject(MarketplaceSettingsService).settings;

  protected readonly promises = computed<{ icon: IconName; label: string; detail: string }[]>(
    () => [
      ...(this.settings().cashOnDelivery
        ? [{ icon: 'cash' as const, label: 'Cash on delivery', detail: 'Pay when it reaches you' }]
        : []),
      {
        icon: 'truck',
        label: 'Free shipping',
        detail: `On orders above ${rupees(this.settings().freeShippingAbove)}`,
      },
      {
        icon: 'returns',
        label: 'Easy returns',
        detail: `Within ${this.settings().returnWindowDays} days of delivery`,
      },
    ],
  );
}
