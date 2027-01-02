import { ORDER_STATUS_LABELS } from '@modules/orders/data/order-status.data';
import { Order } from '@modules/orders/models/order.model';
import { paymentText } from '@modules/orders/utils/payment-text';
import { placedOn } from '@modules/orders/utils/placed-on';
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
export function toOrderCsv(orders: readonly Order[]): string {
  const rows = orders.flatMap((order) =>
    order.lines.map((line) => [
      order.id,
      placedOn(order).slice(0, 10),
      ORDER_STATUS_LABELS[order.status].label,
      order.storeName ?? '',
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
