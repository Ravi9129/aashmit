import { DOCUMENT } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { Order } from '@modules/orders/models/order.model';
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
  readonly orders = input.required<readonly Order[]>();

  protected download(): void {
    const file = new Blob([this.orderExport.toCsv(this.orders())], { type: 'text/csv' });
    const link = this.document.createElement('a');
    link.href = URL.createObjectURL(file);
    link.download = `aasmit-orders-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(link.href);
  }
}
