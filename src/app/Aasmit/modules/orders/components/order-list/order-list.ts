import { Component, computed, input, signal } from '@angular/core';
import { ORDER_STATUS_LABELS } from '../../data/order-status.data';
import { Order } from '../../models/order.model';
import { OrderTable } from '../order-table/order-table';

/** Order table with a search and a status filter. */

@Component({
  selector: 'app-order-list',
  imports: [OrderTable],
  templateUrl: './order-list.html',
  styleUrl: './order-list.css',
})
export class OrderList {
  readonly orders = input.required<readonly Order[]>();
  readonly basePath = input.required<string>();
  readonly showSeller = input(false);

  protected readonly search = signal('');
  protected readonly status = signal('');
  protected readonly statuses = Object.entries(ORDER_STATUS_LABELS).map(([value, { label }]) => ({
    value,
    label,
  }));
  protected readonly visibleOrders = computed(() =>
    this.orders().filter(
      (order) => (!this.status() || order.status === this.status()) && this.isFound(order),
    ),
  );

  private isFound({ id, address, shipment, lines }: Order): boolean {
    const words = this.search().trim().toLowerCase();
    if (!words) return true;
    const { fullName, phone, city, pinCode } = address;
    const names = lines.map(({ name }) => name);
    return [id, fullName, phone, city, pinCode, shipment?.trackingNumber, ...names]
      .join(' ')
      .toLowerCase()
      .includes(words);
  }
}
