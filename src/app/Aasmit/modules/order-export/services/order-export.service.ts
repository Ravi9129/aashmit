import { inject, Injectable } from '@angular/core';
import { ORDER_STATUS_LABELS } from '@modules/orders/data/order-status.data';
import { Order } from '@modules/orders/models/order.model';
import { OrderService } from '@modules/orders/services/order.service';
import { paymentText } from '@modules/orders/utils/payment-text';
import { SellerAccountService } from '@seller/services/seller-account.service';
import { toCsv } from '@shared/utils/csv';
import { optionLabel } from '@shared/utils/product-variants';

const COLUMNS = [
  'Order',
  'Date',
  'Status',
  'Store',
  'Product',
  'Option',
  'Quantity',
  'Price',
  'Discount',
  'Payment',
  'City',
  'PIN code',
];

/** Orders as a table for Excel or Google Sheets, one line for each product. */
@Injectable({ providedIn: 'root' })
export class OrderExportService {
  private readonly order = inject(OrderService);
  private readonly seller = inject(SellerAccountService);

  toCsv(orders: readonly Order[]): string {
    const rows = orders.flatMap((order) =>
      order.lines.map((line) => [
        order.id,
        this.order.placedOn(order).slice(0, 10),
        ORDER_STATUS_LABELS[order.status].label,
        this.seller.sellerById(order.sellerId)?.storeName ?? '',
        line.name,
        optionLabel(line),
        line.quantity,
        line.price,
        line.discount,
        paymentText(order),
        order.address.city,
        order.address.pinCode,
      ]),
    );
    return toCsv([COLUMNS, ...rows]);
  }
}
