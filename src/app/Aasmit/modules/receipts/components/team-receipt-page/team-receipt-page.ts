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
  private readonly teamOrder = inject(TeamOrderService);

  readonly orderId = input.required<string>();
  readonly scope = input.required<TeamScope>();
  readonly basePath = input.required<string>();
  protected readonly order = computed(() =>
    this.teamOrder
      .orders(this.scope())
      .find(({ id, status }) => id === this.orderId() && status !== 'cancelled'),
  );
}
