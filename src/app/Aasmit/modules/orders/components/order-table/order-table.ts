import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SellerAccountService } from '@seller/services/seller-account.service';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { Order } from '../../models/order.model';
import { OrderService } from '../../services/order.service';
import { OrderStatus } from '../order-status/order-status';

/** Orders as rows, for the seller, logistic and master areas. */

@Component({
  selector: 'app-order-table',
  imports: [DatePipe, DecimalPipe, EmptyState, OrderStatus, RouterLink],
  templateUrl: './order-table.html',
  styleUrl: './order-table.css',
})
export class OrderTable {
  private readonly order = inject(OrderService);
  private readonly seller = inject(SellerAccountService);

  readonly orders = input.required<readonly Order[]>();
  /** Address of the order pages, for example `/seller/orders`. */
  readonly basePath = input.required<string>();
  readonly showSeller = input(false);

  protected readonly rows = computed(() =>
    this.orders().map((order) => ({
      order,
      placedOn: this.order.placedOn(order),
      total: this.order.totals(order).total,
      pieces: order.lines.reduce((sum, { quantity }) => sum + quantity, 0),
      sellerName: this.seller.sellerById(order.sellerId)?.storeName ?? order.sellerId,
    })),
  );
}
