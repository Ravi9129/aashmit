import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { Icon } from '@shared/components/icon/icon';
import { Product } from '@shared/models/product.model';

/** Payment, delivery, returns and who sells it. The rules come from the master settings. */

@Component({
  selector: 'app-product-promises',
  imports: [DecimalPipe, Icon, RouterLink],
  templateUrl: './product-promises.html',
  styleUrl: './product-promises.css',
})
export class ProductPromises {
  readonly product = input.required<Product>();
  protected readonly settings = inject(MarketplaceSettingsService).settings;
  protected readonly hasCashOnDelivery = computed(
    () => this.settings().cashOnDelivery && this.product().cashOnDelivery !== false,
  );
  protected readonly sellerName = computed(() => this.product().storeName ?? '');
}
