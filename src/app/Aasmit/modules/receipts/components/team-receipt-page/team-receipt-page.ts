import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TeamScope } from '@modules/orders/models/team-scope.model';
import { TeamOrderService } from '@modules/orders/services/team-order.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { ReceiptDocument } from '../receipt-document/receipt-document';

/** Receipt of an order, for the seller and the master team. The inputs come from the route. */
@Component({
  selector: 'app-team-receipt-page',
  imports: [ConsolePage, EmptyState, ReceiptDocument, RouterLink],
  templateUrl: './team-receipt-page.html',
  styleUrl: './team-receipt-page.css',
})
export class TeamReceiptPage {
  readonly orderId = input.required<string>();
  readonly scope = input.required<TeamScope>();
  readonly basePath = input.required<string>();

  protected readonly loaded = inject(TeamOrderService).order(this.scope, this.orderId);
  protected readonly order = computed(() => {
    const order = this.loaded.value()?.order;
    return order?.status === 'cancelled' ? undefined : order;
  });
}
