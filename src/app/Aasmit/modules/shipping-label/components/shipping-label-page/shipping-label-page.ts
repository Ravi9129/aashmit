import { DecimalPipe, DOCUMENT } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AddressCard } from '@modules/orders/components/address-card/address-card';
import { TeamScope } from '@modules/orders/models/team-scope.model';
import { TeamOrderService } from '@modules/orders/services/team-order.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { optionLabel } from '@shared/utils/product-variants';
import { ParcelBarcode } from '../parcel-barcode/parcel-barcode';

/** Label for the parcel. The inputs come from the route. */
@Component({
  selector: 'app-shipping-label-page',
  imports: [AddressCard, ConsolePage, DecimalPipe, EmptyState, ParcelBarcode, RouterLink],
  templateUrl: './shipping-label-page.html',
  styleUrl: './shipping-label-page.css',
})
export class ShippingLabelPage {
  private readonly document = inject(DOCUMENT);

  readonly orderId = input.required<string>();
  readonly scope = input.required<TeamScope>();
  readonly basePath = input.required<string>();

  protected readonly loaded = inject(TeamOrderService).order(this.scope, this.orderId);
  protected readonly optionLabel = optionLabel;
  protected readonly label = computed(() => {
    const loaded = this.loaded.value();
    return loaded?.order.status === 'cancelled' ? undefined : loaded;
  });

  protected print(): void {
    this.document.defaultView?.print();
  }
}
