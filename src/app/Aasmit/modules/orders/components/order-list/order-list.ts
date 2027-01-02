import { Component, computed, inject, input, linkedSignal, signal } from '@angular/core';
import { OrderExportButton } from '@modules/order-export/components/order-export-button/order-export-button';
import { Pager } from '@shared/components/pager/pager';
import { ORDER_STATUS_LABELS } from '../../data/order-status.data';
import { TeamScope } from '../../models/team-scope.model';
import { TeamOrderService } from '../../services/team-order.service';
import { OrderTable } from '../order-table/order-table';

@Component({
  selector: 'app-order-list',
  imports: [OrderExportButton, OrderTable, Pager],
  templateUrl: './order-list.html',
  styleUrl: './order-list.css',
})
export class OrderList {
  private readonly teamOrder = inject(TeamOrderService);

  readonly scope = input.required<TeamScope>();
  readonly basePath = input.required<string>();
  /** From the address, for example when it was opened on the overview page. */
  readonly startStatus = input('');
  protected readonly words = signal('');
  protected readonly status = linkedSignal(this.startStatus);
  protected readonly pageSize = 24;
  protected readonly page = signal(1);
  protected readonly statuses = Object.entries(ORDER_STATUS_LABELS).map(([value, { label }]) => ({
    value,
    label,
  }));
  protected readonly filter = computed(() => ({
    words: this.words() || undefined,
    status: this.status() || undefined,
  }));
  protected readonly orders = this.teamOrder.orders(this.scope, () => ({
    ...this.filter(),
    page: this.page(),
    pageSize: this.pageSize,
  }));

  protected search(words: string): void {
    this.words.set(words.trim());
    this.page.set(1);
  }

  protected choose(status: string): void {
    this.status.set(status);
    this.page.set(1);
  }
}
