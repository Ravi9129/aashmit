import { DOCUMENT } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { ApiAction } from '@shared/api/utils/api-action';
import { ApiQuery } from '@shared/api/utils/api-params';
import { TeamScope } from '@modules/orders/models/team-scope.model';
import { OrderExportService } from '../../services/order-export.service';

/** Downloads the given orders. */
@Component({
  selector: 'app-order-export-button',
  templateUrl: './order-export-button.html',
  styleUrl: './order-export-button.css',
})
export class OrderExportButton {
  private readonly orderExport = inject(OrderExportService);
  private readonly document = inject(DOCUMENT);

  readonly scope = input.required<TeamScope>();
  /** The same filter as the list shows. */
  readonly filter = input.required<ApiQuery>();
  readonly isEmpty = input(false);
  protected readonly action = new ApiAction();

  protected async download(): Promise<void> {
    await this.action.run(async () => {
      const text = await this.orderExport.toCsv(this.scope(), this.filter());
      const link = this.document.createElement('a');
      link.href = URL.createObjectURL(new Blob([text], { type: 'text/csv' }));
      link.download = `aasmit-orders-${new Date().toISOString().slice(0, 10)}.csv`;
      link.click();
      URL.revokeObjectURL(link.href);
    });
  }
}
